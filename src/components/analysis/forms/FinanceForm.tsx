import React, { useState } from 'react';
import { useData } from '../../../contexts/DataContext';
import { FinanceData } from '../../../types';

interface FinanceFormProps {
  onComplete: (isComplete: boolean) => void;
}

const FinanceForm: React.FC<FinanceFormProps> = ({ onComplete }) => {
  const { startupData, updateFinanceData } = useData();
  const [formData, setFormData] = useState<FinanceData>(startupData.finance);
  const [errors, setErrors] = useState<Partial<Record<keyof FinanceData, string>>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'number' ? Number(value) : value
      });
    }
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FinanceData, string>> = {};
    
    if (formData.revenue < 0) newErrors.revenue = 'Revenue cannot be negative';
    if (formData.funding < 0) newErrors.funding = 'Funding cannot be negative';
    if (formData.burnRate < 0) newErrors.burnRate = 'Burn rate cannot be negative';
    if (formData.runwayMonths < 0) newErrors.runwayMonths = 'Runway cannot be negative';
    if (formData.grossMargin < 0 || formData.grossMargin > 100) newErrors.grossMargin = 'Gross margin must be between 0 and 100';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      updateFinanceData(formData);
      onComplete(true);
    }
  };

  return (
    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Monthly Revenue (USD)
          </label>
          <input
            type="number"
            name="revenue"
            value={formData.revenue}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.revenue && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.revenue}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Total Funding Raised (USD)
          </label>
          <input
            type="number"
            name="funding"
            value={formData.funding}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.funding && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.funding}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Monthly Burn Rate (USD)
          </label>
          <input
            type="number"
            name="burnRate"
            value={formData.burnRate}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.burnRate && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.burnRate}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Runway (Months)
          </label>
          <input
            type="number"
            name="runwayMonths"
            value={formData.runwayMonths}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.runwayMonths && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.runwayMonths}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Gross Margin (%)
          </label>
          <input
            type="number"
            name="grossMargin"
            value={formData.grossMargin}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.grossMargin && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.grossMargin}</p>
          )}
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="isProfit"
            name="isProfortable"
            checked={formData.isProfortable}
            onChange={handleInputChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="isProfit" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
            Currently Profitable
          </label>
        </div>
      </div>
      
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
};

export default FinanceForm;