/// <reference types="vite/client" />
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { MetricsData } from "../types";

// 在 Vite 中使用 import.meta.env 获取环境变量
let apiKey: string | undefined;
try {
  apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
} catch (e) {
  console.error("Error reading environment variables:", e);
}

if (!apiKey || apiKey === "your_api_key_here") {
  console.warn("GEMINI_API_KEY 未配置！请在 .env 文件中设置 VITE_GEMINI_API_KEY");
}

// 延迟初始化 AI 实例，避免模块加载时的错误
let aiInstance: GoogleGenerativeAI | null = null;

function getAI(): GoogleGenerativeAI {
  if (!apiKey || apiKey === "your_api_key_here") {
    throw new Error("API Key 未配置或未设置。请在项目根目录创建 .env 文件，并设置 VITE_GEMINI_API_KEY=你的实际API密钥");
  }

  if (!aiInstance) {
    try {
      // 检查 GoogleGenerativeAI 是否正确导入
      if (!GoogleGenerativeAI) {
        throw new Error("GoogleGenerativeAI 类未正确导入，请检查 @google/generative-ai 包是否正确安装");
      }

      aiInstance = new GoogleGenerativeAI(apiKey);
      
      // 验证实例是否有效
      if (!aiInstance) {
        throw new Error("GoogleGenerativeAI 实例创建失败：实例为 null 或 undefined");
      }
      
      const hasMethod = typeof (aiInstance as any).getGenerativeModel === 'function';
      
      if (!hasMethod) {
        throw new Error("GoogleGenerativeAI 实例缺少 getGenerativeModel 方法");
      }
    } catch (error) {
      console.error("初始化 GoogleGenerativeAI 时出错:", error);
      const errorMsg = error instanceof Error ? error.message : String(error);
      throw new Error(`GoogleGenerativeAI 初始化失败: ${errorMsg}。请确保：
1. @google/generative-ai 包已正确安装（运行 npm install @google/generative-ai）
2. .env 文件中设置了有效的 VITE_GEMINI_API_KEY
3. 已重启开发服务器以加载环境变量`);
    }
  }

  return aiInstance;
}

const responseSchema = {
  type: SchemaType.OBJECT as const,
  properties: {
    myExperienceScore: { type: SchemaType.STRING as const, description: "我的体验分" },
    productExperience: { type: SchemaType.STRING as const, description: "商品体验" },
    qualityRefundRate: { type: SchemaType.STRING as const, description: "品质退款率" },
    productPositiveRate: { type: SchemaType.STRING as const, description: "商品好评率" },
    logisticsExperience: { type: SchemaType.STRING as const, description: "物流体验" },
    pickupRate24h: { type: SchemaType.STRING as const, description: "24小时及时揽收率" },
    routeComplianceRate: { type: SchemaType.STRING as const, description: "线路配送达标率" },
    logisticsNegativeRate: { type: SchemaType.STRING as const, description: "物流负向反馈率" },
    serviceExperience: { type: SchemaType.STRING as const, description: "服务体验" },
    avgResponseTime: { type: SchemaType.STRING as const, description: "平均回复时长" },
    nonResponseRate: { type: SchemaType.STRING as const, description: "不回复率" },
    afterSalesFirstOpTime: { type: SchemaType.STRING as const, description: "售后首次操作时长" },
    refundSelfFinishTime: { type: SchemaType.STRING as const, description: "退款自主完结时长" },
    returnRefundSelfFinishTime: { type: SchemaType.STRING as const, description: "退货退款自主完结时长" },
    merchantDisputeRate: { type: SchemaType.STRING as const, description: "商责纠纷率" },
    afterSalesSatisfaction: { type: SchemaType.STRING as const, description: "售后满意度" },
  },
  required: [
    "myExperienceScore",
    "productExperience",
    "qualityRefundRate",
    "productPositiveRate",
    "logisticsExperience",
    "pickupRate24h",
    "routeComplianceRate",
    "logisticsNegativeRate",
    "serviceExperience",
    "avgResponseTime",
    "nonResponseRate",
    "afterSalesFirstOpTime",
    "refundSelfFinishTime",
    "returnRefundSelfFinishTime",
    "merchantDisputeRate",
    "afterSalesSatisfaction",
  ],
};

// 创建带超时的 Promise
function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`请求超时（${timeoutMs / 1000}秒）`)), timeoutMs)
    ),
  ]);
}

export const extractMetricsFromText = async (text: string): Promise<MetricsData> => {
  if (!apiKey || apiKey === "your_api_key_here") {
    throw new Error("GEMINI_API_KEY 未配置！请在项目根目录创建 .env 文件并设置 VITE_GEMINI_API_KEY=你的API密钥");
  }

  if (!text || text.trim().length === 0) {
    throw new Error("请输入要提取的文本内容");
  }

  try {
    // 获取 AI 实例（延迟初始化）
    const ai = getAI();

    // 尝试多个模型名称，从新到旧
    const modelNames = [
      "gemini-2.0-flash-001",
      "gemini-1.5-flash",
      "gemini-1.5-pro",
      "gemini-pro",
    ];

    let lastError: Error | null = null;

    for (const modelName of modelNames) {
      try {
        // 使用指定的模型
        const model = ai.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: responseSchema as any,
          },
        });

        const prompt = `请从以下文本中提取微信小店的相关数据指标。如果某个指标在文本中找不到，请使用"未找到"或"无"作为值。

文本内容：
${text}

请按照指定的JSON格式返回数据。`;

        // 添加超时处理（60秒）
        const generatePromise = model.generateContent(prompt).then(result => {
          const response = result.response;
          const responseText = response.text();
          
          if (!responseText) {
            throw new Error("AI 未返回任何数据");
          }
          
          try {
            const parsedData = JSON.parse(responseText) as MetricsData;
            return parsedData;
          } catch (parseError) {
            throw new Error(`JSON 解析失败: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
          }
        });

        const parsedData = await withTimeout(generatePromise, 60000);
        return parsedData;
      } catch (error) {
        // 记录错误但继续尝试下一个模型
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.warn(`模型 ${modelName} 失败:`, errorMessage);
        lastError = error instanceof Error ? error : new Error(errorMessage);
        continue;
      }
    }

    // 所有模型都失败了
    if (lastError) {
      const errorMsg = lastError.message;
      if (errorMsg.includes("API_KEY_INVALID") || errorMsg.includes("API key")) {
        throw new Error("API Key 无效或已过期，请检查 .env 文件中的 VITE_GEMINI_API_KEY 配置");
      }
      if (errorMsg.includes("超时")) {
        throw new Error("请求超时，请检查网络连接或稍后重试");
      }
      throw new Error(`数据提取失败: ${errorMsg}`);
    }
    throw new Error("所有模型都不可用，请检查网络连接和 API 配置");
  } catch (error) {
    console.error("Extraction error:", error);
    if (error instanceof Error) {
      throw error; // 直接抛出，保持原始错误信息
    }
    throw new Error(`数据提取失败: ${String(error)}`);
  }
};
