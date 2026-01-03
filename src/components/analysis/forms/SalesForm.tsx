import React, { useState } from 'react';
import { useData } from '../../../contexts/DataContext';
import { SalesData } from '../../../types';

interface SalesFormProps {
  onComplete: (isComplete: boolean) => void;
}

const SalesForm: React.FC<SalesFormProps> = ({ onComplete }) => {
  const { startupData, updateSalesData } = useData();
  const [formData, setFormData] = useState<SalesData>(startupData.sales);
  const [errors, setErrors] = useState<Partial<Record<keyof SalesData | string, string>>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    
    if (name.includes('salesChannels.')) {
      const channel = name.split('.')[1];
      setFormData({
        ...formData,
        salesChannels: {
          ...formData.salesChannels,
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
    
    if (formData.conversionRate < 0 || formData.conversionRate > 100) {
      newErrors.conversionRate = 'Conversion rate must be between 0 and 100';
    }
    if (formData.leadVolume < 0) newErrors.leadVolume = 'Lead volume cannot be negative';
    if (formData.salesCycle < 0) newErrors.salesCycle = 'Sales cycle cannot be negative';
    if (formData.customerLifetimeValue < 0) {
      newErrors.customerLifetimeValue = 'Customer lifetime value cannot be negative';
    }
    
    // Validate sales channels
    Object.entries(formData.salesChannels).forEach(([channel, value]) => {
      if (value < 0 || value > 100) {
        newErrors[`salesChannels.${channel}`] = 'Channel percentage must be between 0 and 100';
      }
    });
    
    // Check if sales channels sum to 100%
    const channelsSum = Object.values(formData.salesChannels).reduce((sum, value) => sum + value, 0);
    if (channelsSum !== 100) {
      newErrors.salesChannelsSum = 'Sales channels percentages must sum to 100%';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      updateSalesData(formData);
      onComplete(true);
    }
  };

  return (
    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Sales Conversion Rate (%)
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
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Monthly Lead Volume
          </label>
          <input
            type="number"
            name="leadVolume"
            value={formData.leadVolume}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.leadVolume && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.leadVolume}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Average Sales Cycle (Days)
          </label>
          <input
            type="number"
            name="salesCycle"
            value={formData.salesCycle}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.salesCycle && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.salesCycle}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Customer Lifetime Value (USD)
          </label>
          <input
            type="number"
            name="customerLifetimeValue"
            value={formData.customerLifetimeValue}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.customerLifetimeValue && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.customerLifetimeValue}</p>
          )}
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
          Sales Channels Distribution (%)
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Allocate percentages across your sales channels (must sum to 100%)
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Direct Sales (%)
            </label>
            <input
              type="number"
              name="salesChannels.direct"
              value={formData.salesChannels.direct}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['salesChannels.direct'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['salesChannels.direct']}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Partner Sales (%)
            </label>
            <input
              type="number"
              name="salesChannels.partners"
              value={formData.salesChannels.partners}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['salesChannels.partners'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['salesChannels.partners']}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Online Sales (%)
            </label>
            <input
              type="number"
              name="salesChannels.online"
              value={formData.salesChannels.online}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors['salesChannels.online'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['salesChannels.online']}</p>
            )}
          </div>
        </div>
        
        {errors.salesChannelsSum && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.salesChannelsSum}</p>
        )}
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

export default SalesForm;