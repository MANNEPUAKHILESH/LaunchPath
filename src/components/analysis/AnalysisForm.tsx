import React, { useState } from 'react';
import { 
  DollarSign, 
  Target, 
  TrendingUp, 
  Users, 
  ChevronRight, 
  ChevronDown,
  Info
} from 'lucide-react';
import { StartupData } from '../../types';
import { useData } from '../../contexts/DataContext';
import FinanceForm from './forms/FinanceForm';
import MarketingForm from './forms/MarketingForm';
import SalesForm from './forms/SalesForm';
import CompetitionForm from './forms/CompetitionForm';

const AnalysisForm: React.FC = () => {
  const { startupData, runAnalysis } = useData();
  const [activeSection, setActiveSection] = useState<string>('general');
  const [formCompleted, setFormCompleted] = useState<Record<string, boolean>>({
    general: false,
    finance: false,
    marketing: false,
    sales: false,
    competition: false
  });

  const [generalData, setGeneralData] = useState<Partial<StartupData>>({
    startupStage: startupData.startupStage,
    industry: startupData.industry,
    foundingYear: startupData.foundingYear,
    teamSize: startupData.teamSize
  });

  const handleStartupStageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setGeneralData({
      ...generalData,
      startupStage: e.target.value as StartupData['startupStage']
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setGeneralData({
      ...generalData,
      [name]: name === 'foundingYear' || name === 'teamSize' ? Number(value) : value
    });
  };

  const handleSectionToggle = (section: string) => {
    setActiveSection(activeSection === section ? '' : section);
  };

  const handleGeneralSubmit = () => {
    setFormCompleted({
      ...formCompleted,
      general: true
    });
    setActiveSection('finance');
  };

  const handleSectionComplete = (section: string, isComplete: boolean) => {
    setFormCompleted({
      ...formCompleted,
      [section]: isComplete
    });
    
    // Automatically move to next section
    if (isComplete) {
      if (section === 'finance') setActiveSection('marketing');
      if (section === 'marketing') setActiveSection('sales');
      if (section === 'sales') setActiveSection('competition');
    }
  };

  const handleAnalysisSubmit = () => {
    runAnalysis();
  };

  const allSectionsCompleted = 
    formCompleted.general && 
    formCompleted.finance && 
    formCompleted.marketing && 
    formCompleted.sales && 
    formCompleted.competition;

  return (
    <div className="space-y-6">
      {/* General Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <button
          className={`w-full px-6 py-4 flex justify-between items-center ${
            activeSection === 'general' ? 'bg-blue-50 dark:bg-blue-900/20' : ''
          }`}
          onClick={() => handleSectionToggle('general')}
        >
          <div className="flex items-center">
            <Info size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
            <span className="text-lg font-medium">General Information</span>
          </div>
          {formCompleted.general ? (
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs px-2.5 py-0.5 rounded-full">
              Completed
            </span>
          ) : (
            activeSection === 'general' ? <ChevronDown size={20} /> : <ChevronRight size={20} />
          )}
        </button>
        
        {activeSection === 'general' && (
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Startup Stage
                </label>
                <select
                  value={generalData.startupStage}
                  onChange={handleStartupStageChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="idea">Idea Stage</option>
                  <option value="early">Early Stage</option>
                  <option value="growth">Growth Stage</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Industry
                </label>
                <input
                  type="text"
                  name="industry"
                  value={generalData.industry}
                  onChange={handleInputChange}
                  placeholder="e.g., SaaS, Fintech, E-commerce"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Founding Year
                </label>
                <input
                  type="number"
                  name="foundingYear"
                  value={generalData.foundingYear}
                  onChange={handleInputChange}
                  min="2000"
                  max={new Date().getFullYear()}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Team Size
                </label>
                <input
                  type="number"
                  name="teamSize"
                  value={generalData.teamSize}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleGeneralSubmit}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
              >
                Save & Continue
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Finance Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <button
          className={`w-full px-6 py-4 flex justify-between items-center ${
            activeSection === 'finance' ? 'bg-blue-50 dark:bg-blue-900/20' : ''
          }`}
          onClick={() => handleSectionToggle('finance')}
        >
          <div className="flex items-center">
            <DollarSign size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
            <span className="text-lg font-medium">Finance</span>
          </div>
          {formCompleted.finance ? (
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs px-2.5 py-0.5 rounded-full">
              Completed
            </span>
          ) : (
            activeSection === 'finance' ? <ChevronDown size={20} /> : <ChevronRight size={20} />
          )}
        </button>
        
        {activeSection === 'finance' && (
          <FinanceForm onComplete={(isComplete) => handleSectionComplete('finance', isComplete)} />
        )}
      </div>

      {/* Marketing Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <button
          className={`w-full px-6 py-4 flex justify-between items-center ${
            activeSection === 'marketing' ? 'bg-blue-50 dark:bg-blue-900/20' : ''
          }`}
          onClick={() => handleSectionToggle('marketing')}
        >
          <div className="flex items-center">
            <Target size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
            <span className="text-lg font-medium">Marketing</span>
          </div>
          {formCompleted.marketing ? (
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs px-2.5 py-0.5 rounded-full">
              Completed
            </span>
          ) : (
            activeSection === 'marketing' ? <ChevronDown size={20} /> : <ChevronRight size={20} />
          )}
        </button>
        
        {activeSection === 'marketing' && (
          <MarketingForm onComplete={(isComplete) => handleSectionComplete('marketing', isComplete)} />
        )}
      </div>

      {/* Sales Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <button
          className={`w-full px-6 py-4 flex justify-between items-center ${
            activeSection === 'sales' ? 'bg-blue-50 dark:bg-blue-900/20' : ''
          }`}
          onClick={() => handleSectionToggle('sales')}
        >
          <div className="flex items-center">
            <TrendingUp size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
            <span className="text-lg font-medium">Sales</span>
          </div>
          {formCompleted.sales ? (
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs px-2.5 py-0.5 rounded-full">
              Completed
            </span>
          ) : (
            activeSection === 'sales' ? <ChevronDown size={20} /> : <ChevronRight size={20} />
          )}
        </button>
        
        {activeSection === 'sales' && (
          <SalesForm onComplete={(isComplete) => handleSectionComplete('sales', isComplete)} />
        )}
      </div>

      {/* Competition Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <button
          className={`w-full px-6 py-4 flex justify-between items-center ${
            activeSection === 'competition' ? 'bg-blue-50 dark:bg-blue-900/20' : ''
          }`}
          onClick={() => handleSectionToggle('competition')}
        >
          <div className="flex items-center">
            <Users size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
            <span className="text-lg font-medium">Competition</span>
          </div>
          {formCompleted.competition ? (
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs px-2.5 py-0.5 rounded-full">
              Completed
            </span>
          ) : (
            activeSection === 'competition' ? <ChevronDown size={20} /> : <ChevronRight size={20} />
          )}
        </button>
        
        {activeSection === 'competition' && (
          <CompetitionForm onComplete={(isComplete) => handleSectionComplete('competition', isComplete)} />
        )}
      </div>

      {/* Submit Analysis Button */}
      <div className="text-center pt-4">
        <button
          onClick={handleAnalysisSubmit}
          disabled={!allSectionsCompleted}
          className={`px-6 py-3 text-lg font-semibold rounded-md transition-all ${
            allSectionsCompleted 
              ? 'bg-blue-600 hover:bg-blue-700 text-white' 
              : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
          }`}
        >
          Generate Analysis & Recommendations
        </button>
        
        {!allSectionsCompleted && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Complete all sections above to generate your analysis
          </p>
        )}
      </div>
    </div>
  );
};

export default AnalysisForm;