
import React, { useState, useEffect } from 'react';
import { 
  MapIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  TrendingUpIcon,
  UserIcon,
  ChatBubbleLeftRightIcon,
  CogIcon
} from '@heroicons/react/24/outline';

const CustomerJourneyMap = ({ customerId }) => {
  const [journeyData, setJourneyData] = useState(null);
  const [selectedStage, setSelectedStage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJourneyData();
  }, [customerId]);

  const loadJourneyData = async () => {
    try {
      // Mock journey data - replace with actual API calls
      const data = {
        customer: {
          name: 'Acme Corporation',
          joinDate: new Date('2024-01-15'),
          currentStage: 'growth',
          healthScore: 85,
          totalValue: 45000
        },
        stages: [
          {
            id: 'onboarding',
            name: 'Onboarding',
            status: 'completed',
            startDate: new Date('2024-01-15'),
            endDate: new Date('2024-01-30'),
            duration: 15,
            completionRate: 100,
            keyMilestones: [
              { name: 'Account Setup', completed: true, date: '2024-01-16' },
              { name: 'Initial Training', completed: true, date: '2024-01-22' },
              { name: 'First Feature Use', completed: true, date: '2024-01-25' },
              { name: 'Team Invited', completed: true, date: '2024-01-28' }
            ],
            touchpoints: [
              { type: 'email', count: 8, sentiment: 'positive' },
              { type: 'call', count: 3, sentiment: 'positive' },
              { type: 'support', count: 2, sentiment: 'neutral' }
            ],
            bottlenecks: []
          },
          {
            id: 'adoption',
            name: 'Feature Adoption',
            status: 'completed',
            startDate: new Date('2024-01-30'),
            endDate: new Date('2024-03-15'),
            duration: 45,
            completionRate: 90,
            keyMilestones: [
              { name: 'Basic Features Mastered', completed: true, date: '2024-02-10' },
              { name: 'Advanced Features Used', completed: true, date: '2024-02-25' },
              { name: 'Integration Setup', completed: true, date: '2024-03-05' },
              { name: 'Workflow Optimized', completed: false, date: null }
            ],
            touchpoints: [
              { type: 'email', count: 12, sentiment: 'positive' },
              { type: 'call', count: 5, sentiment: 'positive' },
              { type: 'support', count: 6, sentiment: 'positive' }
            ],
            bottlenecks: ['Integration complexity', 'Training gap']
          },
          {
            id: 'growth',
            name: 'Growth & Expansion',
            status: 'active',
            startDate: new Date('2024-03-15'),
            endDate: null,
            duration: null,
            completionRate: 60,
            keyMilestones: [
              { name: 'Usage Increase', completed: true, date: '2024-03-20' },
              { name: 'Additional Users', completed: true, date: '2024-04-01' },
              { name: 'Upgrade Consideration', completed: false, date: null },
              { name: 'Premium Features Trial', completed: false, date: null }
            ],
            touchpoints: [
              { type: 'email', count: 15, sentiment: 'positive' },
              { type: 'call', count: 4, sentiment: 'positive' },
              { type: 'support', count: 3, sentiment: 'positive' }
            ],
            bottlenecks: ['Budget approval', 'Decision maker availability']
          },
          {
            id: 'renewal',
            name: 'Renewal & Retention',
            status: 'upcoming',
            startDate: new Date('2024-12-15'),
            endDate: null,
            duration: null,
            completionRate: 0,
            keyMilestones: [
              { name: 'Renewal Discussion', completed: false, date: null },
              { name: 'Value Demonstration', completed: false, date: null },
              { name: 'Contract Negotiation', completed: false, date: null },
              { name: 'Renewal Signed', completed: false, date: null }
            ],
            touchpoints: [],
            bottlenecks: []
          }
        ],
        insights: [
          {
            type: 'success',
            message: 'Customer progressing well through adoption phase',
            recommendation: 'Schedule expansion discussion'
          },
          {
            type: 'warning',
            message: 'Some advanced features underutilized',
            recommendation: 'Provide additional training on advanced workflows'
          },
          {
            type: 'opportunity',
            message: 'High engagement indicates expansion readiness',
            recommendation: 'Present premium tier benefits'
          }
        ]
      };

      setJourneyData(data);
    } catch (error) {
      console.error('Failed to load journey data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStageColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'active': return 'bg-blue-500';
      case 'upcoming': return 'bg-gray-400';
      default: return 'bg-gray-300';
    }
  };

  const getStageIcon = (status) => {
    switch (status) {
      case 'completed': return CheckCircleIcon;
      case 'active': return ClockIcon;
      case 'upcoming': return ExclamationTriangleIcon;
      default: return ClockIcon;
    }
  };

  const getInsightIcon = (type) => {
    switch (type) {
      case 'success': return CheckCircleIcon;
      case 'warning': return ExclamationTriangleIcon;
      case 'opportunity': return TrendingUpIcon;
      default: return ClockIcon;
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'warning': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'opportunity': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-32"></div>
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-64"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Customer Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
              <MapIcon className="w-6 h-6 mr-2 text-primary-600" />
              Customer Journey: {journeyData.customer.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Member since {journeyData.customer.joinDate.toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {journeyData.customer.healthScore}%
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Health Score</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="flex items-center">
              <UserIcon className="w-5 h-5 text-blue-500 mr-2" />
              <span className="font-medium">Current Stage</span>
            </div>
            <div className="mt-1 text-lg font-semibold capitalize">
              {journeyData.customer.currentStage.replace('_', ' ')}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="flex items-center">
              <TrendingUpIcon className="w-5 h-5 text-green-500 mr-2" />
              <span className="font-medium">Total Value</span>
            </div>
            <div className="mt-1 text-lg font-semibold">
              ${journeyData.customer.totalValue.toLocaleString()}
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="flex items-center">
              <ClockIcon className="w-5 h-5 text-purple-500 mr-2" />
              <span className="font-medium">Journey Length</span>
            </div>
            <div className="mt-1 text-lg font-semibold">
              {Math.floor((new Date() - journeyData.customer.joinDate) / (1000 * 60 * 60 * 24))} days
            </div>
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Journey Timeline
        </h3>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
          
          <div className="space-y-8">
            {journeyData.stages.map((stage, index) => {
              const StageIcon = getStageIcon(stage.status);
              
              return (
                <div key={stage.id} className="relative flex items-start">
                  {/* Timeline dot */}
                  <div className={`relative z-10 w-8 h-8 rounded-full ${getStageColor(stage.status)} flex items-center justify-center`}>
                    <StageIcon className="w-4 h-4 text-white" />
                  </div>
                  
                  {/* Stage content */}
                  <div className="ml-6 flex-1">
                    <div 
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      onClick={() => setSelectedStage(selectedStage === stage.id ? null : stage.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {stage.name}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            stage.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                            stage.status === 'active' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                            'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                          }`}>
                            {stage.status}
                          </span>
                          {stage.duration && (
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {stage.duration} days
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Progress: {stage.completionRate}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Touchpoints: {stage.touchpoints.reduce((sum, tp) => sum + tp.count, 0)}
                          </div>
                        </div>
                        <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div
                            className="bg-primary-500 h-2 rounded-full"
                            style={{ width: `${stage.completionRate}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Expanded stage details */}
                    {selectedStage === stage.id && (
                      <div className="mt-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Milestones */}
                          <div>
                            <h5 className="font-medium text-gray-900 dark:text-white mb-3">
                              Key Milestones
                            </h5>
                            <div className="space-y-2">
                              {stage.keyMilestones.map((milestone, idx) => (
                                <div key={idx} className="flex items-center space-x-2">
                                  <CheckCircleIcon className={`w-4 h-4 ${
                                    milestone.completed ? 'text-green-500' : 'text-gray-400'
                                  }`} />
                                  <span className={`text-sm ${
                                    milestone.completed ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
                                  }`}>
                                    {milestone.name}
                                  </span>
                                  {milestone.date && (
                                    <span className="text-xs text-gray-400 dark:text-gray-500">
                                      {milestone.date}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Touchpoints */}
                          <div>
                            <h5 className="font-medium text-gray-900 dark:text-white mb-3">
                              Communication Touchpoints
                            </h5>
                            <div className="space-y-2">
                              {stage.touchpoints.map((touchpoint, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <ChatBubbleLeftRightIcon className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm capitalize">{touchpoint.type}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-sm font-medium">{touchpoint.count}</span>
                                    <span className={`text-xs px-2 py-1 rounded-full ${
                                      touchpoint.sentiment === 'positive' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                      touchpoint.sentiment === 'neutral' ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200' :
                                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    }`}>
                                      {touchpoint.sentiment}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        {/* Bottlenecks */}
                        {stage.bottlenecks.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                            <h5 className="font-medium text-gray-900 dark:text-white mb-2 flex items-center">
                              <ExclamationTriangleIcon className="w-4 h-4 text-yellow-500 mr-2" />
                              Identified Bottlenecks
                            </h5>
                            <div className="space-y-1">
                              {stage.bottlenecks.map((bottleneck, idx) => (
                                <div key={idx} className="text-sm text-yellow-700 dark:text-yellow-300">
                                  • {bottleneck}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          AI-Generated Insights
        </h3>
        <div className="space-y-3">
          {journeyData.insights.map((insight, index) => {
            const InsightIcon = getInsightIcon(insight.type);
            
            return (
              <div key={index} className={`p-4 rounded-lg ${getInsightColor(insight.type)}`}>
                <div className="flex items-start space-x-3">
                  <InsightIcon className="w-5 h-5 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium mb-1">{insight.message}</p>
                    <p className="text-sm opacity-80">
                      Recommendation: {insight.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CustomerJourneyMap;
