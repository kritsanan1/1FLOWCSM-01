
import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon, 
  LockClosedIcon, 
  TrendingUpIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowUpIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import SmartUpgradePrompt from '../subscription/SmartUpgradePrompt';

const FeatureAccessWidget = () => {
  const { userProfile } = useAuth();
  const [usageData, setUsageData] = useState(null);
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);
  const [loading, setLoading] = useState(true);

  const currentTier = userProfile?.subscription_tier || 'free';

  const tierLimits = {
    free: {
      customers: 5,
      interactions: 100,
      reports: 3,
      integrations: 2,
      storage: 100 // MB
    },
    pro: {
      customers: 100,
      interactions: 5000,
      reports: 50,
      integrations: 10,
      storage: 1000 // MB
    },
    enterprise: {
      customers: -1, // unlimited
      interactions: -1,
      reports: -1,
      integrations: -1,
      storage: 10000 // MB
    }
  };

  const currentLimits = tierLimits[currentTier];

  useEffect(() => {
    loadUsageData();
  }, []);

  const loadUsageData = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setUsageData({
          customers: 3,
          interactions: currentTier === 'free' ? 85 : 1200,
          reports: currentTier === 'free' ? 2 : 15,
          integrations: currentTier === 'free' ? 1 : 5,
          storage: currentTier === 'free' ? 45 : 250,
          growth: {
            customers: 15,
            interactions: 25,
            reports: 40
          }
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading usage data:', error);
      setLoading(false);
    }
  };

  const getUsagePercentage = (used, limit) => {
    if (limit === -1) return 0; // unlimited
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'red';
    if (percentage >= 70) return 'yellow';
    return 'green';
  };

  const getUsageIcon = (percentage) => {
    if (percentage >= 90) return ExclamationTriangleIcon;
    if (percentage >= 70) return ChartBarIcon;
    return CheckCircleIcon;
  };

  const formatUsage = (used, limit) => {
    if (limit === -1) return `${used.toLocaleString()} / Unlimited`;
    return `${used.toLocaleString()} / ${limit.toLocaleString()}`;
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const usageItems = [
    {
      label: 'Customers',
      used: usageData.customers,
      limit: currentLimits.customers,
      icon: '👥',
      growth: usageData.growth.customers
    },
    {
      label: 'Monthly Interactions',
      used: usageData.interactions,
      limit: currentLimits.interactions,
      icon: '💬',
      growth: usageData.growth.interactions
    },
    {
      label: 'Reports Generated',
      used: usageData.reports,
      limit: currentLimits.reports,
      icon: '📊',
      growth: usageData.growth.reports
    },
    {
      label: 'Active Integrations',
      used: usageData.integrations,
      limit: currentLimits.integrations,
      icon: '🔗',
      growth: 0
    },
    {
      label: 'Storage Used (MB)',
      used: usageData.storage,
      limit: currentLimits.storage,
      icon: '💾',
      growth: 10
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Usage Widget */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Usage & Limits
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Current: {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)} Plan
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                currentTier === 'free' 
                  ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                  : currentTier === 'pro'
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                  : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
              }`}>
                {currentTier.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {usageItems.map((item, index) => {
            const percentage = getUsagePercentage(item.used, item.limit);
            const color = getUsageColor(percentage);
            const StatusIcon = getUsageIcon(percentage);

            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.label}
                    </span>
                    {item.growth > 0 && (
                      <div className="flex items-center text-xs text-green-600 dark:text-green-400">
                        <ArrowUpIcon className="w-3 h-3 mr-1" />
                        {item.growth}%
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {formatUsage(item.used, item.limit)}
                    </span>
                    <StatusIcon className={`w-4 h-4 ${
                      color === 'red' ? 'text-red-500' :
                      color === 'yellow' ? 'text-yellow-500' :
                      'text-green-500'
                    }`} />
                  </div>
                </div>
                
                {item.limit !== -1 && (
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        color === 'red' ? 'bg-red-500' :
                        color === 'yellow' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Upgrade CTA */}
        {currentTier === 'free' && (
          <div className="p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-start space-x-3">
              <SparklesIcon className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Ready to scale your customer success?
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Unlock advanced features and higher limits with a Pro subscription.
                </p>
                <button
                  onClick={() => setShowUpgradePrompt(true)}
                  className="mt-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                >
                  View upgrade options →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Suggestions */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800 p-6">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <SparklesIcon className="w-4 h-4 text-white" />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
              AI-Powered Insights
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Based on your usage patterns, here are some recommendations:
            </p>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                Your interaction rate is 25% above average - consider upgrading for better analytics
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                Enable automated workflows to handle 40% of repetitive tasks
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                Set up predictive alerts to prevent customer churn
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Upgrade Prompt Modal */}
      {showUpgradePrompt && (
        <SmartUpgradePrompt
          userId={userProfile?.id}
          currentUsage={usageData}
          onClose={() => setShowUpgradePrompt(false)}
        />
      )}
    </div>
  );
};

export default FeatureAccessWidget;
