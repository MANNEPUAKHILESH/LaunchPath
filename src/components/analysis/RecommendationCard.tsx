import React, { useState } from 'react';
import { Recommendation } from '../../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  const [expanded, setExpanded] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getDomainColor = (domain: string) => {
    switch (domain) {
      case 'finance':
        return 'text-blue-600 dark:text-blue-400';
      case 'marketing':
        return 'text-green-600 dark:text-green-400';
      case 'sales':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'competition':
        return 'text-purple-600 dark:text-purple-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm overflow-hidden transition-all duration-300">
      <div 
        className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-750"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center">
            <span className={`text-sm font-medium ${getDomainColor(recommendation.domain)} uppercase mr-2`}>
              {recommendation.domain}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(recommendation.priority)}`}>
              {recommendation.priority.charAt(0).toUpperCase() + recommendation.priority.slice(1)} Priority
            </span>
          </div>
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {recommendation.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          {recommendation.description}
        </p>
      </div>
      
      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-3">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">
            Action Items:
          </h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
            {recommendation.actionItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RecommendationCard;