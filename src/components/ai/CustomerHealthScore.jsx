
import React, { useState, useEffect } from 'react';
import { HeartIcon, ExclamationTriangleIcon, CheckCircleIcon, TrendingUpIcon } from '@heroicons/react/24/outline';
import aiService from '../../services/aiService';

const CustomerHealthScore = ({ customerId, customerData, onInsightClick }) => {
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadHealthScore();
  }, [customerId, customerData]);

  const loadHealthScore = async () => {
    try {
      const health = await aiService.generateCustomerHealthScore(customerData);
      setHealthData(health);
    } catch (error) {
      console.error('Failed to load health score:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshHealthScore = async () => {
    setRefreshing(true);
    await loadHealthScore();
    setRefreshing(false);
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 animate-pulse">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-4"></div>
        <div className="h-20 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  if (!healthData) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <ExclamationTriangleIcon className="w-8 h-8 mx-auto mb-2" />
          <p>Unable to calculate health score</p>
          <button 
            onClick={loadHealthScore}
            className="mt-2 text-primary-600 hover:text-primary-500 text-sm"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
            <HeartIcon className="w-5 h-5 mr-2 text-red-500" />
            Customer Health Score
          </h3>
          <button
            onClick={refreshHealthScore}
            disabled={refreshing}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* Health Score Circle */}
        <div className="flex items-center justify-center mb-6">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="currentColor"
                strokeWidth="10"
                fill="none"
                className="text-gray-200 dark:text-gray-700"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="currentColor"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                className={getScoreColor(healthData.healthScore)}
                strokeDasharray={`${(healthData.healthScore / 100) * 314.16} 314.16`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className={`text-3xl font-bold ${getScoreColor(healthData.healthScore)}`}>
                  {healthData.healthScore}
                </span>
                <div className="text-xs text-gray-500 dark:text-gray-400">/ 100</div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Level Badge */}
        <div className="flex justify-center mb-6">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(healthData.riskLevel)}`}>
            {healthData.riskLevel === 'low' && <CheckCircleIcon className="w-4 h-4 mr-1" />}
            {healthData.riskLevel === 'medium' && <ExclamationTriangleIcon className="w-4 h-4 mr-1" />}
            {healthData.riskLevel === 'high' && <ExclamationTriangleIcon className="w-4 h-4 mr-1" />}
            {healthData.riskLevel.toUpperCase()} RISK
          </span>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {healthData.churnRisk}%
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Churn Risk</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {healthData.expansionOpportunity}%
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Expansion Opportunity</div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">AI Insights</h4>
            <div className="space-y-2">
              {healthData.insights.map((insight, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Recommended Actions</h4>
            <div className="space-y-2">
              {healthData.recommendations.map((rec, index) => (
                <button
                  key={index}
                  onClick={() => onInsightClick && onInsightClick(rec)}
                  className="flex items-start w-full text-left hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded"
                >
                  <TrendingUpIcon className="w-4 h-4 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                  <p className="text-sm text-gray-600 dark:text-gray-300">{rec}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerHealthScore;
