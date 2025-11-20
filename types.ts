export interface MetricsData {
  myExperienceScore: string;
  productExperience: string;
  qualityRefundRate: string;
  productPositiveRate: string;
  logisticsExperience: string;
  pickupRate24h: string;
  routeComplianceRate: string;
  logisticsNegativeRate: string;
  serviceExperience: string;
  avgResponseTime: string;
  nonResponseRate: string;
  afterSalesFirstOpTime: string;
  refundSelfFinishTime: string;
  returnRefundSelfFinishTime: string;
  merchantDisputeRate: string;
  afterSalesSatisfaction: string;
}

export type MetricKey = keyof MetricsData;

export interface MetricConfig {
  key: MetricKey;
  label: string;
}