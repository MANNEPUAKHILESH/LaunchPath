import React, { useState } from 'react';
import { useData } from '../../../contexts/DataContext';
import { CompetitionData } from '../../../types';
import { X } from 'lucide-react';

interface CompetitionFormProps {
  onComplete: (isComplete: boolean) => void;
}

const CompetitionForm: React.FC<CompetitionFormProps> = ({ onComplete }) => {
  const { startupData, updateCompetitionData } = useData();
  const [formData, setFormData] = useState<CompetitionData>(startupData.competition);
  const [errors, setErrors] = useState<Partial<Record<keyof CompetitionData, string>>>({});
  
  const [newUsp, setNewUsp] = useState('');
  const [newBarrier, setNewBarrier] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'number' ? Number(value) : value
    });
  };

  const addUsp = () => {
    if (newUsp.trim()) {
      setFormData({
        ...formData,
        usps: [...formData.usps, newUsp.trim()]
      });
      setNewUsp('');
    }
  };

  const removeUsp = (index: number) => {
    setFormData({
      ...formData,
      usps: formData.usps.filter((_, i) => i !== index)
    });
  };

  const addBarrier = () => {
    if (newBarrier.trim()) {
      setFormData({
        ...formData,
        barriers: [...formData.barriers, newBarrier.trim()]
      });
      setNewBarrier('');
    }
  };

  const removeBarrier = (index: number) => {
    setFormData({
      ...formData,
      barriers: formData.barriers.filter((_, i) => i !== index)
    });
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof CompetitionData, string>> = {};
    
    if (formData.marketShare < 0 || formData.marketShare > 100) {
      newErrors.marketShare = 'Market share must be between 0 and 100';
    }
    if (formData.competitorCount < 0) {
      newErrors.competitorCount = 'Competitor count cannot be negative';
    }
    if (formData.marketGrowthRate < -100) {
      newErrors.marketGrowthRate = 'Market growth rate cannot be less than -100%';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      updateCompetitionData(formData);
      onComplete(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent, field: 'usp' | 'barrier') => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (field === 'usp') {
        addUsp();
      } else {
        addBarrier();
      }
    }
  };

  return (
    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Market Share (%)
          </label>
          <input
            type="number"
            name="marketShare"
            value={formData.marketShare}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.marketShare && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.marketShare}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Number of Direct Competitors
          </label>
          <input
            type="number"
            name="competitorCount"
            value={formData.competitorCount}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.competitorCount && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.competitorCount}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Market Growth Rate (%)
          </label>
          <input
            type="number"
            name="marketGrowthRate"
            value={formData.marketGrowthRate}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.marketGrowthRate && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.marketGrowthRate}</p>
          )}
        </div>
      </div>
      
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Unique Selling Propositions (USPs)
          </label>
          <div className="flex">
            <input
              type="text"
              value={newUsp}
              onChange={(e) => setNewUsp(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, 'usp')}
              placeholder="Enter a USP and press Enter"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addUsp}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-md transition-colors"
            >
              Add
            </button>
          </div>
          <div className="mt-2 space-y-2">
            {formData.usps.map((usp, index) => (
              <div 
                key={index} 
                className="flex items-center bg-blue-50 dark:bg-blue-900/20 p-2 rounded-md"
              >
                <span className="flex-1 text-sm text-gray-800 dark:text-gray-200">{usp}</span>
                <button
                  type="button"
                  onClick={() => removeUsp(index)}
                  className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            {formData.usps.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                No USPs added yet
              </p>
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Barriers to Entry
          </label>
          <div className="flex">
            <input
              type="text"
              value={newBarrier}
              onChange={(e) => setNewBarrier(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, 'barrier')}
              placeholder="Enter a barrier and press Enter"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addBarrier}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-md transition-colors"
            >
              Add
            </button>
          </div>
          <div className="mt-2 space-y-2">
            {formData.barriers.map((barrier, index) => (
              <div 
                key={index} 
                className="flex items-center bg-blue-50 dark:bg-blue-900/20 p-2 rounded-md"
              >
                <span className="flex-1 text-sm text-gray-800 dark:text-gray-200">{barrier}</span>
                <button
                  type="button"
                  onClick={() => removeBarrier(index)}
                  className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            {formData.barriers.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                No barriers added yet
              </p>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
        >
          Save & Complete
        </button>
      </div>
    </div>
  );
};

export default CompetitionForm;