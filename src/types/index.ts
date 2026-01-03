// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

// Startup data types
export interface FinanceData {
  revenue: number;
  funding: number;
  burnRate: number;
  isprofitable: boolean;
  runwayMonths: number;
  grossMargin: number;
}

export interface MarketingData {
  budget: number;
  channelEffectiveness: {
    social: number;
    seo: number;
    email: number;
    paid: number;
  };
  engagementRate: number;
  customerAcquisitionCost: number;
  conversionRate: number;
}

export interface SalesData {
  conversionRate: number;
  leadVolume: number;
  salesChannels: {
    direct: number;
    partners: number;
    online: number;
  };
  salesCycle: number;
  customerLifetimeValue: number;
}

export interface CompetitionData {
  marketShare: number;
  competitorCount: number;
  usps: string[];
  marketGrowthRate: number;
  barriers: string[];
}

export interface StartupData {
  finance: FinanceData;
  marketing: MarketingData;
  sales: SalesData;
  competition: CompetitionData;
  startupStage: 'idea' | 'early' | 'growth';
  industry: string;
  foundingYear: number;
  teamSize: number;
}

// Analysis result types
export interface DomainScore {
  score: number;
  strengths: string[];
  weaknesses: string[];
  redFlags: string[];
}

export interface AnalysisResult {
  id?: string;
  name?: string;
  date?: string;
  overallScore: number;
  financeScore: DomainScore;
  marketingScore: DomainScore;
  salesScore: DomainScore;
  competitionScore: DomainScore;
  summary: string;
}

// Recommendation types
export interface Recommendation {
  id: string;
  domain: 'finance' | 'marketing' | 'sales' | 'competition' | 'general';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actionItems: string[];
}

// Default startup data for initial state
export const DEFAULT_STARTUP_DATA: StartupData = {
  finance: {
    revenue: 0,
    funding: 0,
    burnRate: 0,
    isprofitable: false,
    runwayMonths: 0,
    grossMargin: 0
  },
  marketing: {
    budget: 0,
    channelEffectiveness: {
      social: 0,
      seo: 0,
      email: 0,
      paid: 0
    },
    engagementRate: 0,
    customerAcquisitionCost: 0,
    conversionRate: 0
  },
  sales: {
    conversionRate: 0,
    leadVolume: 0,
    salesChannels: {
      direct: 0,
      partners: 0,
      online: 0
    },
    salesCycle: 0,
    customerLifetimeValue: 0
  },
  competition: {
    marketShare: 0,
    competitorCount: 0,
    usps: [],
    marketGrowthRate: 0,
    barriers: []
  },
  startupStage: 'early',
  industry: '',
  foundingYear: new Date().getFullYear(),
  teamSize: 1
};