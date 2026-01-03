import React, { useState } from 'react';
import AnalysisForm from '../components/analysis/AnalysisForm';
import AnalysisResults from '../components/analysis/AnalysisResults';
import { useData } from '../contexts/DataContext';

const AnalysisPage: React.FC = () => {
  const { analysisResult, resetData } = useData();
  const [showResults, setShowResults] = useState(!!analysisResult);
  
  const handleStartNewAnalysis = () => {
    resetData();
    setShowResults(false);
  };

  // Automatically show results when analysis is run
  React.useEffect(() => {
    if (analysisResult) {
      setShowResults(true);
    }
  }, [analysisResult]);

  return (
    <div className="pt-24 pb-16">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {showResults ? 'Analysis Results' : 'Startup Analysis'}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            {showResults 
              ? 'Review your analysis results and recommendations below.'
              : 'Complete the form below to analyze your startup across key business domains.'}
          </p>
        </div>
        
        {showResults && (
          <button
            onClick={handleStartNewAnalysis}
            className="px-4 py-2 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
          >
            Start New Analysis
          </button>
        )}
      </div>

      {showResults ? <AnalysisResults /> : <AnalysisForm />}
    </div>
  );
};

export default AnalysisPage;