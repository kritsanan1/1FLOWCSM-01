import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import PredictiveAnalytics from '../../analytics/PredictiveAnalytics';
import SentimentAnalysis from '../../analytics/SentimentAnalysis';
import CustomerJourneyMap from '../../customer/CustomerJourneyMap';
import CustomerDirectory from '../../customer/CustomerDirectory';
import AutomationWorkflows from '../../workflow/AutomationWorkflows';
import RevenueOptimization from '../../revenue/RevenueOptimization';
import NotificationCenter from '../../notifications/NotificationCenter';
import SecurityCompliance from '../../security/SecurityCompliance';
import PersonalizationEngine from '../../personalization/PersonalizationEngine';
import BenchmarkingDashboard from '../../benchmarking/BenchmarkingDashboard';
import { 
  ChartBarIcon, 
  UsersIcon, 
  TrendingUpIcon, 
  TrendingDownIcon,
  CalendarIcon,
  FunnelIcon,
  BellIcon,
  ChatBubbleLeftRightIcon,
  MapIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

const AnalyticsPage = () => {
  const { user } = useAuth();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadAnalyticsData();
  }, [selectedTimeRange]);

  const loadAnalyticsData = async () => {
    try {
      // Mock analytics data - replace with actual API calls
      const data = {
        overview: {
          totalCustomers: 247,
          activeCustomers: 198,
          churnedCustomers: 12,
          newCustomers: 23,
          averageHealthScore: 78,
          totalRevenue: 98750,
          monthlyRecurringRevenue: 42300,
          customerLifetimeValue: 4200,
          netPromoterScore: 68
        },
        trends: {
          customerGrowth: [
            { date: '2024-01-01', customers: 210, churn: 8, expansion: 15 },
            { date: '2024-01-02', customers: 218, churn: 5, expansion: 12 },
            { date: '2024-01-03', customers: 225, churn: 7, expansion: 18 },
            { date: '2024-01-04', customers: 235, churn: 3, expansion: 22 },
            { date: '2024-01-05', customers: 247, churn: 4, expansion: 20 }
          ],
          healthScores: [
            { range: '90-100', count: 42, percentage: 17 },
            { range: '80-89', count: 89, percentage: 36 },
            { range: '70-79', count: 78, percentage: 31 },
            { range: '60-69', count: 28, percentage: 11 },
            { range: '0-59', count: 10, percentage: 5 }
          ],
          revenueBySegment: [
            { segment: 'Enterprise', revenue: 45200, customers: 23 },
            { segment: 'Mid-Market', revenue: 32100, customers: 89 },
            { segment: 'SMB', revenue: 21450, customers: 135 }
          ]
        },
        predictions: {
          churnRisk: {
            high: 12,
            medium: 34,
            low: 201
          },
          expansion: {
            highProbability: 23,
            mediumProbability: 45,
            lowProbability: 78
          },
          renewals: {
            upcoming30Days: 34,
            upcoming60Days: 67,
            upcoming90Days: 89,
            atRisk: 8
          }
        },
        engagement: {
          socialMediaReach: 15420,
          socialMediaEngagement: 2340,
          emailOpenRates: 68.5,
          emailClickRates: 12.3,
          supportTicketsResolved: 156,
          averageResponseTime: '2.3 hours'
        },
        topCustomers: [
          { 
            name: 'Acme Corp', 
            healthScore: 92, 
            revenue: 15000, 
            trend: 'up', 
            lastActivity: '2 hours ago',
            riskLevel: 'low'
          },
          { 
            name: 'TechStart Inc', 
            healthScore: 87, 
            revenue: 12000, 
            trend: 'up', 
            lastActivity: '1 day ago',
            riskLevel: 'low'
          },
          { 
            name: 'Global Solutions', 
            healthScore: 84, 
            revenue: 8500, 
            trend: 'stable', 
            lastActivity: '3 hours ago',
            riskLevel: 'medium'
          },
          { 
            name: 'Innovation Labs', 
            healthScore: 79, 
            revenue: 6200, 
            trend: 'down', 
            lastActivity: '5 days ago',
            riskLevel: 'medium'
          },
          { 
            name: 'StartupXYZ', 
            healthScore: 65, 
            revenue: 3800, 
            trend: 'down', 
            lastActivity: '1 week ago',
            riskLevel: 'high'
          }
        ]
      };

      setAnalyticsData(data);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const timeRanges = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 3 months' },
    { value: '365', label: 'Last year' }
  ];

  const metricCategories = [
    { value: 'overview', label: 'Overview', icon: ChartBarIcon },
    { value: 'customers', label: 'Customers', icon: UsersIcon },
    { value: 'revenue', label: 'Revenue', icon: TrendingUpIcon },
    { value: 'engagement', label: 'Engagement', icon: BellIcon },
    { value: 'predictions', label: 'Predictions', icon: FunnelIcon },
    { value: 'sentiment', label: 'Sentiment', icon: ChatBubbleLeftRightIcon },
    { value: 'journey', label: 'Journey', icon: MapIcon },
    { value: 'automation', label: 'Automation', icon: BoltIcon },
    { value: 'directory', label: 'Directory', icon: UsersIcon },
    { value: 'optimization', label: 'Revenue Optimization', icon: TrendingUpIcon }
  ];

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUpIcon className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDownIcon className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-48"></div>
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-32"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-24"></div>
          ))}
        </div>
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-96"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Comprehensive insights into your customer success metrics
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">
            <CalendarIcon className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Metric Categories */}
      <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {['overview', 'customers', 'revenue', 'engagement', 'predictions', 'sentiment', 'journey', 'automation', 'directory', 'optimization'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedMetric(tab)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedMetric === tab
                    ? 'bg-primary-100 text-primary-900 dark:bg-primary-900 dark:text-primary-100'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                {metricCategories.find(cat => cat.value === tab)?.icon && React.createElement(metricCategories.find(cat => cat.value === tab).icon, { className: "w-4 h-4 mr-2" })}
                {metricCategories.find(cat => cat.value === tab)?.label}
              </button>
            ))}
          </nav>
        </div>

      {/* Tab Content */}
      <div className="pt-6">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {['overview', 'sentiment', 'workflows', 'journey', 'revenue', 'benchmarking', 'personalization', 'security'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Dynamic Content Based on Selected Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <UsersIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Customers</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {analyticsData.overview.totalCustomers}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center text-sm">
                  <TrendingUpIcon className="w-4 h-4 text-green-500 mr-1" />
                  <span className="text-green-600 dark:text-green-400">+{analyticsData.overview.newCustomers}</span>
                  <span className="text-gray-500 dark:text-gray-400 ml-1">this period</span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                    <ChartBarIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Health Score</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {analyticsData.overview.averageHealthScore}%
                    </p>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${analyticsData.overview.averageHealthScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <TrendingUpIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                      ${analyticsData.overview.totalRevenue.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  MRR: ${analyticsData.overview.monthlyRecurringRevenue.toLocaleString()}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                    <BellIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">NPS Score</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {analyticsData.overview.netPromoterScore}
                    </p>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Customer satisfaction index
                </div>
              </div>
            </div>

            {/* Main Analytics Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Customer Health Distribution */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Health Score Distribution
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {analyticsData.trends.healthScores.map((score, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-primary-500 rounded mr-3"></div>
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {score.range}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-3">
                            <div
                              className="bg-primary-500 h-2 rounded-full"
                              style={{ width: `${score.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            {score.count}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Risk Analysis */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Risk Analysis
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <span className="font-medium text-gray-900 dark:text-white">High Risk</span>
                      <span className="text-2xl font-bold text-red-600 dark:text-red-400">
                        {analyticsData.predictions.churnRisk.high}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <span className="font-medium text-gray-900 dark:text-white">Medium Risk</span>
                      <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                        {analyticsData.predictions.churnRisk.medium}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <span className="font-medium text-gray-900 dark:text-white">Low Risk</span>
                      <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {analyticsData.predictions.churnRisk.low}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Customers */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Top Customers
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {analyticsData.topCustomers.slice(0, 5).map((customer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900 dark:text-white">
                              {customer.name}
                            </span>
                            {getTrendIcon(customer.trend)}
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Health: {customer.healthScore}%
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(customer.riskLevel)}`}>
                              {customer.riskLevel}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {selectedMetric === 'sentiment' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Sentiment Analysis
              </h2>
            </div>
            <div className="p-6">
              <SentimentAnalysis
                customerId="analytics_overview"
                timeRange={parseInt(selectedTimeRange)}
              />
            </div>
          </div>
        )}

        {selectedMetric === 'journey' && (
          <CustomerJourneyMap customerId="sample_customer" />
        )}

        {selectedMetric === 'automation' && (
          <AutomationWorkflows userId={user?.id} />
        )}

        {selectedMetric === 'directory' && (
          <CustomerDirectory />
        )}

        {selectedMetric === 'optimization' && (
          <RevenueOptimization />
        )}

        {['customers', 'engagement', 'predictions'].includes(selectedMetric) && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {metricCategories.find(cat => cat.value === selectedMetric)?.label} Analytics
              </h2>
            </div>
            <div className="p-6">
              <PredictiveAnalytics
                customerId="analytics_overview"
                timeRange={parseInt(selectedTimeRange)}
              />
            </div>
          </div>
        )}

        {activeTab === 'sentiment' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Sentiment Analysis
              </h2>
            </div>
            <div className="p-6">
              <SentimentAnalysis
                customerId="analytics_overview"
                timeRange={parseInt(selectedTimeRange)}
              />
            </div>
          </div>
        )}

        {activeTab === 'journey' && (
          <CustomerJourneyMap customerId="sample_customer" />
        )}

        {activeTab === 'automation' && (
          <AutomationWorkflows userId={user?.id} />
        )}

        {activeTab === 'workflows' && (
          <AutomationWorkflows userId={user?.id} />
        )}

        {activeTab === 'revenue' && (
          <RevenueOptimization userId={user?.id} />
        )}

        {activeTab === 'benchmarking' && (
          <BenchmarkingDashboard userId={user?.id} industry="technology" />
        )}

        {activeTab === 'personalization' && (
          <PersonalizationEngine 
            userId={user?.id} 
            customerData={{
              industry: 'technology',
              size: 'mid-market',
              usage: 'high'
            }} 
          />
        )}

        {activeTab === 'security' && (
          <SecurityCompliance userId={user?.id} />
        )}
      </div>
    </div>
  );
};

export default AnalyticsPage;