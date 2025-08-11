
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import CustomerHealthScore from '../../ai/CustomerHealthScore';
import SmartOnboarding from '../../onboarding/SmartOnboarding';
import AchievementSystem from '../../gamification/AchievementSystem';
import PredictiveAnalytics from '../../analytics/PredictiveAnalytics';
import SentimentAnalysis from '../../analytics/SentimentAnalysis';
import MobileCSMAssistant from '../../mobile/MobileCSMAssistant';
import RevenueOptimization from '../../revenue/RevenueOptimization';
import { 
  ChartBarIcon, 
  UsersIcon, 
  TrendingUpIcon, 
  BellIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const OverviewPage = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    loadDashboardData();
    checkOnboardingStatus();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Mock dashboard data - replace with actual API calls
      const data = {
        kpis: {
          totalCustomers: 247,
          averageHealthScore: 78,
          churnRisk: 12,
          expansionOpportunities: 23,
          monthlyGrowth: 15.3,
          customerSatisfaction: 4.6
        },
        recentActivity: [
          {
            id: 1,
            type: 'health_score',
            customer: 'Acme Corp',
            message: 'Health score dropped to 65%',
            severity: 'warning',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
          },
          {
            id: 2,
            type: 'expansion',
            customer: 'TechStart Inc',
            message: 'High expansion probability detected',
            severity: 'success',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
          },
          {
            id: 3,
            type: 'social_media',
            customer: 'Global Solutions',
            message: 'Positive mention on LinkedIn',
            severity: 'info',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000)
          }
        ],
        upcomingTasks: [
          {
            id: 1,
            title: 'Quarterly Business Review - Acme Corp',
            dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            priority: 'high',
            type: 'meeting'
          },
          {
            id: 2,
            title: 'Feature training session - TechStart',
            dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
            priority: 'medium',
            type: 'training'
          },
          {
            id: 3,
            title: 'Contract renewal discussion',
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            priority: 'high',
            type: 'renewal'
          }
        ],
        topCustomers: [
          { name: 'Acme Corp', healthScore: 92, revenue: 15000, trend: 'up' },
          { name: 'TechStart Inc', healthScore: 87, revenue: 12000, trend: 'up' },
          { name: 'Global Solutions', healthScore: 84, revenue: 8500, trend: 'stable' },
          { name: 'Innovation Labs', healthScore: 79, revenue: 6200, trend: 'down' }
        ],
        userStats: {
          logins: 45,
          healthScoreViews: 156,
          socialPosts: 23,
          monthlyEngagementRate: 87,
          teamCollaborations: 8,
          consecutiveLogins: 12
        }
      };

      setDashboardData(data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkOnboardingStatus = () => {
    // Check if user needs onboarding
    const hasCompletedOnboarding = localStorage.getItem(`onboarding_completed_${user?.id}`);
    if (!hasCompletedOnboarding) {
      setShowOnboarding(true);
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem(`onboarding_completed_${user?.id}`, 'true');
    setShowOnboarding(false);
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />;
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      default:
        return <BellIcon className="w-5 h-5 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50 dark:bg-red-900/20';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low': return 'border-l-green-500 bg-green-50 dark:bg-green-900/20';
      default: return 'border-l-gray-500 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  const formatDaysUntil = (date) => {
    const now = new Date();
    const diff = date - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    return `${days} days`;
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-24"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-64"></div>
          <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-64"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Onboarding Modal/Section */}
      {showOnboarding && (
        <div className="mb-8">
          <SmartOnboarding
            userProfile={{
              industry: 'Technology',
              companySize: 'Medium',
              role: 'Customer Success Manager',
              goals: 'Improve customer retention'
            }}
            onComplete={handleOnboardingComplete}
          />
        </div>
      )}

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow text-white p-6">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.user_metadata?.full_name || user?.email?.split('@')[0]}! 👋
        </h1>
        <p className="text-primary-100">
          Here's what's happening with your customers today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <UsersIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Customers
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {dashboardData.kpis.totalCustomers}
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUpIcon className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">
              +{dashboardData.kpis.monthlyGrowth}%
            </span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">this month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Avg Health Score
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {dashboardData.kpis.averageHealthScore}%
              </p>
            </div>
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${dashboardData.kpis.averageHealthScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
              <ExclamationTriangleIcon className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Churn Risk
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {dashboardData.kpis.churnRisk}%
              </p>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {dashboardData.kpis.churnRisk < 15 ? '✓ Within target' : '⚠ Above threshold'}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <TrendingUpIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Expansion Opps
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {dashboardData.kpis.expansionOpportunities}
              </p>
            </div>
          </div>
          <div className="mt-2 text-sm text-green-600 dark:text-green-400">
            💰 Potential revenue growth
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Activity
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {dashboardData.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    {getSeverityIcon(activity.severity)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.customer}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                        {formatTimeAgo(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <ClockIcon className="w-5 h-5 mr-2" />
                Upcoming Tasks
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {dashboardData.upcomingTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`p-3 border-l-4 rounded-r-lg ${getPriorityColor(task.priority)}`}
                  >
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      {task.title}
                    </h4>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Due {formatDaysUntil(task.dueDate)}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        task.priority === 'high' 
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Health and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CustomerHealthScore
          customerId="sample_customer"
          customerData={{
            usage: { daily: 15 },
            supportTickets: 1,
            communicationFreq: 'weekly',
            featureAdoption: 75,
            loginFreq: 'daily'
          }}
        />
        
        <AchievementSystem
          userId={user?.id}
          userStats={dashboardData.userStats}
          onAchievementUnlocked={(achievement) => {
            console.log('Achievement unlocked:', achievement);
            // Show toast notification
          }}
        />
      </div>

      {/* Advanced Analytics Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Predictive Analytics */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              AI-Powered Insights
            </h2>
          </div>
          <div className="p-6">
            <PredictiveAnalytics
              customerId="sample_customer"
              timeRange={30}
            />
          </div>
        </div>

        {/* Sentiment Analysis Preview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Sentiment Overview
            </h2>
          </div>
          <div className="p-6">
            <SentimentAnalysis
              customerId="sample_customer"
              timeRange={7}
            />
          </div>
        </div>
      </div>

      {/* Mobile Assistant Preview */}
      <div className="lg:hidden">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Mobile Assistant
            </h2>
          </div>
          <div className="p-6">
            <MobileCSMAssistant userId={user?.id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
