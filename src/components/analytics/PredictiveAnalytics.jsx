
import React, { useState, useEffect } from 'react';
import { ChartBarIcon, TrendingUpIcon, TrendingDownIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';

const PredictiveAnalytics = ({ customerId, timeRange = 30 }) => {
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('churn');

  useEffect(() => {
    loadPredictions();
  }, [customerId, timeRange]);

  const loadPredictions = async () => {
    try {
      // Simulate API call - replace with actual predictive analytics service
      const mockPredictions = {
        churn: {
          probability: 23,
          trend: 'increasing',
          factors: [
            { name: 'Decreased Login Frequency', impact: 35, trend: 'negative' },
            { name: 'Support Ticket Volume', impact: 28, trend: 'negative' },
            { name: 'Feature Usage Drop', impact: 22, trend: 'negative' },
            { name: 'Payment Delays', impact: 15, trend: 'negative' }
          ],
          confidence: 87,
          timeframe: '90 days',
          recommendations: [
            'Schedule immediate check-in call',
            'Offer training session on underused features',
            'Review pricing and contract terms',
            'Assign dedicated success manager'
          ]
        },
        expansion: {
          probability: 65,
          trend: 'stable',
          factors: [
            { name: 'High Feature Adoption', impact: 40, trend: 'positive' },
            { name: 'Growing Team Size', impact: 35, trend: 'positive' },
            { name: 'API Usage Growth', impact: 25, trend: 'positive' }
          ],
          confidence: 92,
          timeframe: '60 days',
          recommendations: [
            'Present enterprise features demo',
            'Discuss advanced integration options',
            'Propose volume pricing tiers',
            'Schedule expansion planning meeting'
          ]
        },
        renewalProbability: {
          probability: 78,
          trend: 'stable',
          factors: [
            { name: 'Contract Value Realization', impact: 45, trend: 'positive' },
            { name: 'Stakeholder Satisfaction', impact: 30, trend: 'positive' },
            { name: 'Competitive Pressure', impact: 25, trend: 'negative' }
          ],
          confidence: 85,
          timeframe: '120 days',
          recommendations: [
            'Begin renewal conversations early',
            'Gather success stories and ROI data',
            'Address any competitive concerns',
            'Negotiate multi-year agreement'
          ]
        },
        optimalOutreach: {
          bestTimes: [
            { day: 'Tuesday', time: '10:00 AM', confidence: 94 },
            { day: 'Thursday', time: '2:00 PM', confidence: 89 },
            { day: 'Wednesday', time: '11:30 AM', confidence: 87 }
          ],
          preferredChannels: [
            { channel: 'Email', effectiveness: 92 },
            { channel: 'Video Call', effectiveness: 88 },
            { channel: 'Phone', effectiveness: 73 },
            { channel: 'Slack', effectiveness: 65 }
          ],
          nextBestAction: {
            action: 'Send personalized email with usage insights',
            timing: 'Tuesday at 10:00 AM',
            confidence: 91
          }
        }
      };

      setPredictions(mockPredictions);
    } catch (error) {
      console.error('Failed to load predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProbabilityColor = (probability, type = 'churn') => {
    if (type === 'churn') {
      if (probability < 30) return 'text-green-600 dark:text-green-400';
      if (probability < 60) return 'text-yellow-600 dark:text-yellow-400';
      return 'text-red-600 dark:text-red-400';
    } else {
      if (probability > 70) return 'text-green-600 dark:text-green-400';
      if (probability > 40) return 'text-yellow-600 dark:text-yellow-400';
      return 'text-red-600 dark:text-red-400';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUpIcon className="w-4 h-4" />;
      case 'decreasing':
        return <TrendingDownIcon className="w-4 h-4" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const renderMetricCard = (key, data, title, type = 'probability') => (
    <div
      className={`cursor-pointer transition-all duration-200 ${
        selectedMetric === key
          ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/20'
          : 'hover:bg-gray-50 dark:hover:bg-gray-750'
      } bg-white dark:bg-gray-800 rounded-lg shadow p-4`}
      onClick={() => setSelectedMetric(key)}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-gray-900 dark:text-white">{title}</h3>
        {getTrendIcon(data.trend)}
      </div>
      
      {type === 'probability' ? (
        <div className={`text-2xl font-bold ${getProbabilityColor(data.probability, key)}`}>
          {data.probability}%
        </div>
      ) : (
        <div className="space-y-1">
          {data.bestTimes.slice(0, 1).map((time, index) => (
            <div key={index} className="text-sm text-gray-600 dark:text-gray-400">
              {time.day} at {time.time}
            </div>
          ))}
        </div>
      )}
      
      <div className="flex items-center mt-1">
        <div className="text-xs text-gray-500 dark:text-gray-400">
          {type === 'probability' ? `${data.confidence}% confidence` : `${data.nextBestAction.confidence}% confidence`}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-24"></div>
          ))}
        </div>
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-96"></div>
      </div>
    );
  }

  const selectedData = predictions[selectedMetric];

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {renderMetricCard('churn', predictions.churn, 'Churn Risk', 'churn')}
        {renderMetricCard('expansion', predictions.expansion, 'Expansion Opportunity', 'expansion')}
        {renderMetricCard('renewalProbability', predictions.renewalProbability, 'Renewal Probability', 'renewal')}
        {renderMetricCard('optimalOutreach', predictions.optimalOutreach, 'Optimal Outreach', 'outreach')}
      </div>

      {/* Detailed Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
              <ChartBarIcon className="w-6 h-6 mr-2 text-primary-600" />
              {selectedMetric === 'churn' && 'Churn Risk Analysis'}
              {selectedMetric === 'expansion' && 'Expansion Opportunity Analysis'}
              {selectedMetric === 'renewalProbability' && 'Renewal Probability Analysis'}
              {selectedMetric === 'optimalOutreach' && 'Optimal Outreach Analysis'}
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {selectedData.timeframe && `Prediction timeframe: ${selectedData.timeframe}`}
            </div>
          </div>
        </div>

        <div className="p-6">
          {selectedMetric !== 'optimalOutreach' ? (
            <>
              {/* Probability Display */}
              <div className="mb-8 text-center">
                <div className={`text-6xl font-bold ${getProbabilityColor(selectedData.probability, selectedMetric)} mb-2`}>
                  {selectedData.probability}%
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Confidence: {selectedData.confidence}%
                </div>
              </div>

              {/* Contributing Factors */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Contributing Factors
                </h3>
                <div className="space-y-3">
                  {selectedData.factors.map((factor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {factor.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {factor.impact}% impact on prediction
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className={`w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-3`}>
                          <div
                            className={`h-2 rounded-full ${
                              factor.trend === 'positive' ? 'bg-green-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${factor.impact}%` }}
                          ></div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          factor.trend === 'positive' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        }`}>
                          {factor.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Optimal Outreach Times */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Best Outreach Times
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedData.bestTimes.map((time, index) => (
                    <div key={index} className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {time.day}
                      </div>
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">
                        {time.time}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {time.confidence}% effectiveness
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preferred Channels */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Preferred Communication Channels
                </h3>
                <div className="space-y-3">
                  {selectedData.preferredChannels.map((channel, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {channel.channel}
                      </div>
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-3">
                          <div
                            className="bg-primary-500 h-2 rounded-full"
                            style={{ width: `${channel.effectiveness}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          {channel.effectiveness}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Best Action */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Next Best Action
                </h3>
                <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
                  <div className="flex items-start">
                    <InformationCircleIcon className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white mb-1">
                        {selectedData.nextBestAction.action}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Recommended timing: {selectedData.nextBestAction.timing}
                      </div>
                      <div className="text-xs text-primary-600 dark:text-primary-400 mt-2">
                        {selectedData.nextBestAction.confidence}% success probability
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Recommendations */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              AI Recommendations
            </h3>
            <div className="space-y-3">
              {(selectedData.recommendations || []).map((recommendation, index) => (
                <div key={index} className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">
                    <span className="text-white text-xs font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-900 dark:text-white">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;
