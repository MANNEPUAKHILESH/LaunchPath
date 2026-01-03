import React, { createContext, useContext, useState } from 'react';
import {
  StartupData,
  AnalysisResult,
  Recommendation,
  DEFAULT_STARTUP_DATA
} from '../types';
import { analyzeStartupData, generateRecommendations } from '../utils/analysisUtils';

interface DataContextType {
  startupData: StartupData;
  analysisResult: AnalysisResult | null;
  recommendations: Recommendation[];
  updateFinanceData: (data: Partial<StartupData['finance']>) => void;
  updateMarketingData: (data: Partial<StartupData['marketing']>) => void;
  updateSalesData: (data: Partial<StartupData['sales']>) => void;
  updateCompetitionData: (data: Partial<StartupData['competition']>) => void;
  runAnalysis: () => void;
  resetData: () => void;
  savedAnalyses: AnalysisResult[];
  saveCurrentAnalysis: (name: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [startupData, setStartupData] = useState<StartupData>(DEFAULT_STARTUP_DATA);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [savedAnalyses, setSavedAnalyses] = useState<AnalysisResult[]>([]);

  const updateFinanceData = (data: Partial<StartupData['finance']>) => {
    setStartupData((prev) => ({
      ...prev,
      finance: {
        ...prev.finance,
        ...data
      }
    }));
  };

  const updateMarketingData = (data: Partial<StartupData['marketing']>) => {
    setStartupData((prev) => ({
      ...prev,
      marketing: {
        ...prev.marketing,
        ...data
      }
    }));
  };

  const updateSalesData = (data: Partial<StartupData['sales']>) => {
    setStartupData((prev) => ({
      ...prev,
      sales: {
        ...prev.sales,
        ...data
      }
    }));
  };

  const updateCompetitionData = (data: Partial<StartupData['competition']>) => {
    setStartupData((prev) => ({
      ...prev,
      competition: {
        ...prev.competition,
        ...data
      }
    }));
  };

  const runAnalysis = () => {
    const result = analyzeStartupData(startupData);
    setAnalysisResult(result);

    const recs = generateRecommendations(result);
    setRecommendations(recs);
  };

  const resetData = () => {
    setStartupData(DEFAULT_STARTUP_DATA);
    setAnalysisResult(null);
    setRecommendations([]);
  };

  const saveCurrentAnalysis = (name: string) => {
    if (!analysisResult) return;

    const analysisToSave = {
      ...analysisResult,
      name,
      date: new Date().toISOString(),
    };

    setSavedAnalyses((prev) => [...prev, analysisToSave]);
  };

  return (
    <DataContext.Provider
      value={{
        startupData,
        analysisResult,
        recommendations,
        updateFinanceData,
        updateMarketingData,
        updateSalesData,
        updateCompetitionData,
        runAnalysis,
        resetData,
        savedAnalyses,
        saveCurrentAnalysis,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};