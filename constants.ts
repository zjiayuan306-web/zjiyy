import { MetricConfig } from './types';

export const METRIC_CONFIGS: MetricConfig[] = [
  { key: 'myExperienceScore', label: '我的体验分' },
  { key: 'productExperience', label: '商品体验' },
  { key: 'qualityRefundRate', label: '品质退款率' },
  { key: 'productPositiveRate', label: '商品好评率' },
  { key: 'logisticsExperience', label: '物流体验' },
  { key: 'pickupRate24h', label: '24小时及时揽收率' },
  { key: 'routeComplianceRate', label: '线路配送达标率' },
  { key: 'logisticsNegativeRate', label: '物流负向反馈率' },
  { key: 'serviceExperience', label: '服务体验' },
  { key: 'avgResponseTime', label: '平均回复时长' },
  { key: 'nonResponseRate', label: '不回复率' },
  { key: 'afterSalesFirstOpTime', label: '售后首次操作时长' },
  { key: 'refundSelfFinishTime', label: '退款自主完结时长' },
  { key: 'returnRefundSelfFinishTime', label: '退货退款自主完结时长' },
  { key: 'merchantDisputeRate', label: '商责纠纷率' },
  { key: 'afterSalesSatisfaction', label: '售后满意度' },
];