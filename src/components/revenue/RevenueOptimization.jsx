
import React, { useState, useEffect } from 'react';
import { 
  CurrencyDollarIcon,
  TrendingUpIcon,
  ChartBarIcon,
  LightBulbIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const RevenueOptimization = () => {
  const [revenueData, setRevenueData] = useState(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState('monthly');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRevenueData();
  }, [selectedTimeframe]);

  const loadRevenueData = async () => {
    try {
      // Mock revenue data - replace with actual API calls
      const data = {
        overview: {
          totalRevenue: 98750,
          monthlyRecurringRevenue: 42300,
          averageRevenuePer User: 185,
          churnRate: 3.2,
          expansionRate: 18.5,
          netRevenueRetention: 115,
          customerLifetimeValue: 4200,
          paybackPeriod: 8.5
        },
        trends: {
          revenueGrowth: [
            { month: 'Jan', revenue: 35000, growth: 12 },
            { month: 'Feb', revenue: 38200, growth: 9.1 },
            { month: 'Mar', revenue: 41000, growth: 7.3 },
            { month: 'Apr', revenue: 42300, growth: 3.2 },
            { month: 'May', revenue: 45100, growth: 6.6 }
          ],
          segmentRevenue: [
            { segment: 'Enterprise', revenue: 245000, customers: 23, avgDeal: 10652 },
            { segment: 'Mid-Market', revenue: 186000, customers: 89, avgDeal: 2090 },
            { segment: 'SMB', revenue: 98000, customers: 156, avgDeal: 628 }
          ]
        },
        upsellOpportunities: [
          {
            customerId: 1,
            customerName: 'Acme Corp',
            currentPlan: 'Professional',
            suggestedPlan: 'Enterprise',
            potentialRevenue: 5000,
            confidence: 87,
            reason: 'High feature usage, team growth',
            timeline: '30 days'
          },
          {
            customerId: 2,
            customerName: 'TechStart Inc',
            currentPlan: 'Basic',
            suggestedPlan: 'Professional',
            potentialRevenue: 2400,
            confidence: 92,
            reason: 'Approaching usage limits',
            timeline: '15 days'
          },
          {
            customerId: 3,
            customerName: 'Global Solutions',
            currentPlan: 'Professional',
            suggestedPlan: 'Enterprise',
            potentialRevenue: 3600,
            confidence: 74,
            reason: 'Multiple team requests for advanced features',
            timeline: '60 days'
          }
        ],
        pricingRecommendations: [
          {
            id: 1,
            type: 'price_optimization',
            title: 'Increase Professional Plan Price',
            description: 'Market analysis suggests 15% price increase is feasible',
            impact: '+$18,500 monthly',
            confidence: 'High',
            effort: 'Low'
          },
          {
            id: 2,
            type: 'new_tier',
            title: 'Introduce Premium Tier',
            description: 'Gap between Professional and Enterprise plans',
            impact: '+$25,000 monthly',
            confidence: 'Medium',
            effort: 'High'
          },
          {
            id: 3,
            type: 'feature_bundling',
            title: 'Bundle Analytics Add-on',
            description: 'Include analytics in higher tiers to increase value',
            impact: '+$12,300 monthly',
            confidence: 'High',
            effort: 'Medium'
          }
        ],
        churnRisks: [
          {
            customerId: 4,
            customerName: 'Innovation Labs',
            currentRevenue: 6200,
            churnProbability: 85,
            reason: 'Low engagement, support tickets',
            preventionActions: ['Schedule success call', 'Provide training', 'Offer discount']
          },
          {
            customerId: 5,
            customerName: 'StartupXYZ',
            currentRevenue: 3800,
            churnProbability: 78,
            reason: 'Payment delays, reduced usage',
            preventionActions: ['Payment plan', 'Feature consultation', 'Success metrics review']
          }
        ]
      };

      setRevenueData(data);
    } catch (error) {
      console.error('Failed to load revenue data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
    return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
  };

  const getEffortColor = (effort) => {
    switch (effort) {
      case 'Low': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
      case 'High': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-24"></div>
          ))}
        </div>
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-64"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <CurrencyDollarIcon className="w-6 h-6 mr-2 text-primary-600" />
            Revenue Optimization
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            AI-powered insights to maximize revenue growth
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <CurrencyDollarIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {formatCurrency(revenueData.overview.totalRevenue)}
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpIcon className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">+12.5%</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">from last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <TrendingUpIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Monthly Recurring Revenue</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {formatCurrency(revenueData.overview.monthlyRecurringRevenue)}
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpIcon className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">+6.6%</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">growth rate</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Net Revenue Retention</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {revenueData.overview.netRevenueRetention}%
              </p>
            </div>
          </div>
          <div className="mt-2 text-sm text-green-600 dark:text-green-400">
            ✓ Above industry benchmark
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <ExclamationTriangleIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Churn Rate</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {revenueData.overview.churnRate}%
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowDownIcon className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">-0.8%</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">improvement</span>
          </div>
        </div>
      </div>

      {/* Upsell Opportunities */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <TrendingUpIcon className="w-5 h-5 mr-2 text-green-500" />
            Upsell Opportunities
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {revenueData.upsellOpportunities.map((opportunity) => (
              <div key={opportunity.customerId} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {opportunity.customerName}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {opportunity.currentPlan} → {opportunity.suggestedPlan}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                      +{formatCurrency(opportunity.potentialRevenue)}
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConfidenceColor(opportunity.confidence)}`}>
                      {opportunity.confidence}% confidence
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Reason:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{opportunity.reason}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Timeline:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{opportunity.timeline}</span>
                  </div>
                </div>
                <div className="mt-3 flex space-x-2">
                  <button className="px-3 py-1 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700">
                    Contact Customer
                  </button>
                  <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-md hover:bg-gray-50 dark:hover:bg-gray-700">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Recommendations */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <LightBulbIcon className="w-5 h-5 mr-2 text-yellow-500" />
            AI Pricing Recommendations
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {revenueData.pricingRecommendations.map((recommendation) => (
              <div key={recommendation.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  {recommendation.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {recommendation.description}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Impact:</span>
                    <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                      {recommendation.impact}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Confidence:</span>
                    <span className="text-sm">{recommendation.confidence}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Effort:</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getEffortColor(recommendation.effort)}`}>
                      {recommendation.effort}
                    </span>
                  </div>
                </div>
                <button className="w-full mt-4 px-3 py-2 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700">
                  Implement
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Churn Risk Alert */}
      {revenueData.churnRisks.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border-l-4 border-red-500">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <ExclamationTriangleIcon className="w-5 h-5 mr-2 text-red-500" />
              Revenue at Risk
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {revenueData.churnRisks.map((risk) => (
                <div key={risk.customerId} className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {risk.customerName}
                    </h3>
                    <div className="text-right">
                      <div className="text-red-600 dark:text-red-400 font-semibold">
                        {formatCurrency(risk.currentRevenue)} at risk
                      </div>
                      <div className="text-sm text-red-500">
                        {risk.churnProbability}% churn probability
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {risk.reason}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {risk.preventionActions.map((action, index) => (
                      <button
                        key={index}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RevenueOptimization;
