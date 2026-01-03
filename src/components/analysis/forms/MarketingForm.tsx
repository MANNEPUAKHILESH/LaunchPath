import React, { useState } from 'react';
import { useData } from '../../../contexts/DataContext';
import { MarketingData } from '../../../types';

interface MarketingFormProps {
  onComplete: (isComplete: boolean) => void;
}

const MarketingForm: React.FC<MarketingFormProps> = ({ onComplete }) => {
  const { startupData, updateMarketingData } = useData();
  const [formData, setFormData] = useState<MarketingData>(startupData.marketing);
  const [errors, setErrors] = useState<Partial<Record<keyof MarketingData | string, string>>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    
    if (name.includes('channelEffectiveness.')) {
      const channel = name.split('.')[1];
      setFormData({
        ...formData,
        channelEffectiveness: {
          ...formData.channelEffectiveness,
          [channel]: type === 'number' ? Number(value) : value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'number' ? Number(value) : value
      });
    }
  };

  const validateForm = () => {
    const newErrors: Partial<Record<string, string>> = {};
    
    if (formData.budget < 0) newErrors.budget = 'Budget cannot be negative';
    if (formData.engagementRate < 0 || formData.engagementRate > 100) {
      newErrors.engagementRate = 'Engagement rate must be between 0 and 100';
    }
    if (formData.customerAcquisitionCost < 0) {
      newErrors.customerAcquisitionCost = 'Customer acquisition cost cannot be negative';
    }
    if (formData.conversionRate < 0 || formData.conversionRate > 100) {
      newErrors.conversionRate = 'Conversion rate must be between 0 and 100';
    }
    
    // Validate channel effectiveness
    Object.entries(formData.channelEffectiveness).forEach(([channel, value]) => {
      if (value < 0 || value > 100) {
        newErrors[`channelEffectiveness.${channel}`] = 'Effectiveness must be between 0 and 100';
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      updateMarketingData(formData);
      onComplete(true);
    }
  };

  return (
    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Monthly Marketing Budget (USD)
          </label>
          <input
            type="number"
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.budget && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.budget}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Customer Acquisition Cost (USD)
          </label>
          <input
            type="number"
            name="customerAcquisitionCost"
            value={formData.customerAcquisitionCost}
            onChange={handleInputChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.customerAcquisitionCost && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.customerAcquisitionCost}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Engagement Rate (%)
          </label>
          <input
            type="number"
            name="engagementRate"
            value={formData.engagementRate}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.engagementRate && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.engagementRate}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Conversion Rate (%)
          </label>
          <input
            type="number"
            name="conversionRate"
            value={formData.conversionRate}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.conversionRate && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.conversionRate}</p>
          )}
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
          Channel Effectiveness (0-100%)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Social Media
            </label>
            <input
              type="number"
              name="channelEffectiveness.social"
              value={formData.channelEffectiveness.social}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['channelEffectiveness.social'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['channelEffectiveness.social']}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              SEO
            </label>
            <input
              type="number"
              name="channelEffectiveness.seo"
              value={formData.channelEffectiveness.seo}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['channelEffectiveness.seo'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['channelEffectiveness.seo']}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Marketing
            </label>
            <input
              type="number"
              name="channelEffectiveness.email"
              value={formData.channelEffectiveness.email}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['channelEffectiveness.email'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['channelEffectiveness.email']}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Paid Advertising
            </label>
            <input
              type="number"
              name="channelEffectiveness.paid"
              value={formData.channelEffectiveness.paid}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['channelEffectiveness.paid'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['channelEffectiveness.paid']}</p>
            )}
          </div>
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

export default MarketingForm;