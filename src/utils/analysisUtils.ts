import {
  StartupData,
  AnalysisResult,
  DomainScore,
  Recommendation
} from '../types';

const createCompetitionRecommendation = (
  issue: string,
  id: number,
  priority: 'high' | 'medium' | 'low' = 'medium'
): Recommendation => {
  let title: string;
  let description: string;
  let actionItems: string[];

  if (issue.includes('market growth')) {
    title = 'Adapt to Market Growth Challenges';
    description = 'Your startup operates in a slow-growth or shrinking market, creating headwinds.';
    actionItems = [
      'Explore adjacent markets with better growth prospects',
      'Identify opportunities to take market share from competitors',
      'Develop strategies to increase customer usage and spending',
      'Consider pivoting to related high-growth areas'
    ];
  } else if (issue.includes('barriers to entry')) {
    title = 'Create Competitive Moats';
    description = 'Your business model has few barriers to entry, making it vulnerable to new competitors.';
    actionItems = [
      'Develop proprietary technology or methods',
      'Build network effects into your product/service',
      'Secure exclusive partnerships or distribution channels',
      'Create switching costs through integration and customer data'
    ];
  } else {
    title = 'Competitive Strategy Refinement';
    description = `Competitive issue detected: ${issue}`;
    actionItems = [
      'Conduct a thorough market and competitive analysis',
      'Clarify your competitive positioning',
      'Develop strategies to address specific competitor threats',
      'Monitor competitor activities systematically'
    ];
  }

  return {
    id: id.toString(),
    domain: 'competition',
    title,
    description,
    priority,
    actionItems
  };
};

const createGeneralRecommendation = (overallScore: number): Recommendation => {
  let title: string;
  let description: string;
  let actionItems: string[] = [];
  let priority: 'high' | 'medium' | 'low' = 'medium';

  if (overallScore >= 80) {
    title = 'Scale for Continued Success';
    description = 'Your startup is performing well across key domains. Focus on scaling operations while maintaining quality.';
    actionItems = [
      'Develop systems and processes to support growth',
      'Consider strategic hires in key positions',
      'Explore new markets or customer segments',
      'Secure additional funding if needed for expansion'
    ];
    priority = 'medium';
  } else if (overallScore >= 60) {
    title = 'Build on Strengths, Address Weaknesses';
    description = 'Your startup shows promise but has areas that need improvement to reach full potential.';
    actionItems = [
      'Focus on your 2-3 most critical weaknesses',
      'Leverage your strengths to generate short-term wins',
      'Develop a 90-day improvement plan with clear milestones',
      'Consider bringing in advisors with expertise in weak areas'
    ];
    priority = 'medium';
  } else {
    title = 'Fundamental Business Review';
    description = 'Your startup faces significant challenges across multiple domains that require immediate attention.';
    actionItems = [
      'Focus first on addressing critical red flags',
      'Consider pivoting aspects of your business model',
      'Review your product-market fit',
      'Conserve cash while implementing improvements'
    ];
    priority = 'high';
  }

  return {
    id: `general-${priority}-1`,
    domain: 'general',
    title,
    description,
    priority,
    actionItems
  };
};

export const analyzeStartupData = (data: StartupData): AnalysisResult => {
  const scores: Record<string, DomainScore> = {
    finance: calculateFinanceScore(data.finance),
    marketing: calculateMarketingScore(data.marketing),
    sales: calculateSalesScore(data.sales),
    competition: calculateCompetitionScore(data.competition)
  };

  const overallScore = calculateOverallScore(scores);

  // Generate personalized summary
  const sortedDomains = Object.entries(scores)
    .sort(([, a], [, b]) => b.score - a.score);

  const bestDomain = sortedDomains[0];
  const worstDomain = sortedDomains[sortedDomains.length - 1];

  let summary = `Your startup has an overall score of ${overallScore}. `;

  if (overallScore >= 80) {
    summary += `You are performing exceptionally well, particularly in ${bestDomain[0]}. Focus on scaling.`;
  } else if (overallScore >= 60) {
    summary += `You have a solid foundation, driven by strong ${bestDomain[0]} performance. However, ${worstDomain[0]} requires attention to reach your full potential.`;
  } else {
    summary += `There are significant challenges, especially in ${worstDomain[0]}. Immediate corrective action is needed to improve viability.`;
  }

  return {
    overallScore,
    financeScore: scores.finance,
    marketingScore: scores.marketing,
    salesScore: scores.sales,
    competitionScore: scores.competition,
    summary,
    date: new Date().toISOString()
  };
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const calculateFinanceScore = (financeData: StartupData['finance']): DomainScore => {
  let score = 50;
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const redFlags: string[] = [];

  if (financeData.isprofitable) {
    score += 20;
    strengths.push('Business is currently profitable');
  } else {
    weaknesses.push('Not yet profitable');
    // If high burn rate relative to revenue and not funded well
    if (financeData.burnRate > financeData.revenue * 2 && financeData.funding < financeData.burnRate * 6) {
      redFlags.push('High burn rate with limited runway');
    }
  }

  if (financeData.runwayMonths > 12) {
    score += 15;
    strengths.push(`Strong runway of ${financeData.runwayMonths} months`);
  } else if (financeData.runwayMonths < 3) {
    score -= 20;
    redFlags.push('Critical: Less than 3 months of runway');
  } else if (financeData.runwayMonths < 6) {
    score -= 10;
    weaknesses.push('Short runway (< 6 months)');
  }

  if (financeData.grossMargin > 60) {
    score += 15;
    strengths.push(`Excellent gross margin of ${financeData.grossMargin}%`);
  } else if (financeData.grossMargin > 40) {
    score += 10;
    strengths.push(`Healthy gross margin of ${financeData.grossMargin}%`);
  } else if (financeData.grossMargin < 20) {
    score -= 10;
    weaknesses.push('Low gross margins');
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    strengths,
    weaknesses,
    redFlags
  };
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const calculateMarketingScore = (marketingData: StartupData['marketing']): DomainScore => {
  let score = 50;
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const redFlags: string[] = [];

  if (marketingData.conversionRate > 5) {
    score += 15;
    strengths.push('Excellent conversion rate');
  } else if (marketingData.conversionRate > 2) {
    score += 5;
    strengths.push('Healthy conversion rate');
  } else {
    weaknesses.push('Low conversion rate (< 2%)');
  }

  if (marketingData.engagementRate > 5) {
    score += 10;
    strengths.push('High user engagement');
  } else if (marketingData.engagementRate < 1) {
    weaknesses.push('Low user engagement');
  }

  // Simplified CAC check - in reality depends on LTV
  if (marketingData.customerAcquisitionCost < 50) {
    score += 10;
    strengths.push('Efficient customer acquisition');
  } else if (marketingData.customerAcquisitionCost > 200) {
    weaknesses.push('High customer acquisition cost');
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    strengths,
    weaknesses,
    redFlags
  };
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const calculateSalesScore = (salesData: StartupData['sales']): DomainScore => {
  let score = 50;
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const redFlags: string[] = [];

  if (salesData.leadVolume > 100) {
    score += 15;
    strengths.push('Strong lead volume');
  } else if (salesData.leadVolume < 10) {
    weaknesses.push('Low lead volume');
  }

  if (salesData.salesCycle < 30) {
    score += 15;
    strengths.push('Short sales cycle (< 30 days)');
  } else if (salesData.salesCycle > 90) {
    score -= 10;
    weaknesses.push('Long sales cycle (> 90 days)');
  }

  if (salesData.conversionRate > 10) {
    score += 10;
    strengths.push('High sales conversion rate');
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    strengths,
    weaknesses,
    redFlags
  };
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const calculateCompetitionScore = (competitionData: StartupData['competition']): DomainScore => {
  let score = 50;
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const redFlags: string[] = [];

  if (competitionData.marketShare > 20) {
    score += 20;
    strengths.push('Strong market leader position');
  } else if (competitionData.marketShare > 10) {
    score += 10;
    strengths.push('Significant market share');
  } else if (competitionData.marketShare < 1) {
    weaknesses.push('Low market share');
  }

  if (competitionData.usps.length >= 3) {
    score += 15;
    strengths.push('Strong product differentiation');
  } else if (competitionData.usps.length === 0) {
    score -= 10;
    redFlags.push('Lack of clear USPs');
  }

  if (competitionData.barriers.length >= 2) {
    score += 10;
    strengths.push('Defensible market position');
  } else {
    weaknesses.push('Low barriers to entry');
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    strengths,
    weaknesses,
    redFlags
  };
};

const calculateOverallScore = (scores: Record<string, DomainScore>): number => {
  const totalScore = Object.values(scores).reduce((sum, domain) => sum + domain.score, 0);
  return Math.round(totalScore / Object.keys(scores).length);
};

export const generateRecommendations = (analysis: AnalysisResult): Recommendation[] => {
  const recommendations: Recommendation[] = [];

  // Add general recommendation based on overall score
  recommendations.push(createGeneralRecommendation(analysis.overallScore));

  // Add domain-specific recommendations

  const domains: { name: string; score: DomainScore }[] = [
    { name: 'finance', score: analysis.financeScore },
    { name: 'marketing', score: analysis.marketingScore },
    { name: 'sales', score: analysis.salesScore },
    { name: 'competition', score: analysis.competitionScore }
  ];

  domains.forEach(({ name, score }, index) => {
    // Combine weaknesses and redFlags for recommendations
    const issues = [...score.weaknesses, ...score.redFlags];

    issues.forEach((issue, issueIndex) => {
      if (name === 'competition') {
        recommendations.push(createCompetitionRecommendation(issue, index * 100 + issueIndex));
      }
      // Add other domain-specific recommendation creators as needed
    });
  });

  return recommendations;
};

export { createCompetitionRecommendation, createGeneralRecommendation };