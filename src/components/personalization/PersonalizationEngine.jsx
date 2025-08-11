
import React, { useState, useEffect } from 'react';
import { 
  SparklesIcon,
  ClockIcon,
  EnvelopeIcon,
  UserCircleIcon,
  AdjustmentsHorizontalIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const PersonalizationEngine = ({ userId, customerData }) => {
  const [personalizationData, setPersonalizationData] = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [communicationTiming, setCommunicationTiming] = useState({});
  const [contentPreferences, setContentPreferences] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPersonalizationData();
  }, [userId, customerData]);

  const loadPersonalizationData = async () => {
    try {
      // Mock personalization data - replace with actual AI service calls
      const mockRecommendations = [
        {
          id: 1,
          type: 'content',
          title: 'Feature Tutorial Recommendation',
          description: 'Based on usage patterns, recommend advanced analytics tutorial',
          confidence: 0.87,
          reasoning: 'Customer frequently views basic reports but hasn\'t explored advanced features'
        },
        {
          id: 2,
          type: 'timing',
          title: 'Optimal Outreach Time',
          description: 'Best time to contact: Tuesday 2-4 PM EST',
          confidence: 0.92,
          reasoning: 'Highest response rate during this time window based on historical data'
        },
        {
          id: 3,
          type: 'upsell',
          title: 'Premium Feature Suggestion',
          description: 'Customer likely to adopt automated reporting feature',
          confidence: 0.79,
          reasoning: 'Similar customers with this usage pattern upgraded within 30 days'
        }
      ];

      const mockCommunicationTiming = {
        optimalDays: ['Tuesday', 'Wednesday', 'Thursday'],
        optimalHours: ['10:00', '14:00', '16:00'],
        responseRate: {
          email: 0.34,
          phone: 0.67,
          inApp: 0.45
        },
        preferredChannel: 'phone',
        timezone: 'EST'
      };

      const mockContentPreferences = {
        preferredTopics: ['product updates', 'best practices', 'case studies'],
        contentLength: 'medium',
        visualPreference: 'charts_and_graphs',
        frequency: 'weekly',
        format: ['email', 'video']
      };

      const mockPersonalizationData = {
        engagementScore: 78,
        personalityType: 'analytical',
        communicationStyle: 'direct',
        decisionMakingStyle: 'data_driven',
        riskTolerance: 'low'
      };

      setRecommendations(mockRecommendations);
      setCommunicationTiming(mockCommunicationTiming);
      setContentPreferences(mockContentPreferences);
      setPersonalizationData(mockPersonalizationData);
    } catch (error) {
      console.error('Failed to load personalization data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generatePersonalizedContent = async (contentType) => {
    try {
      // Mock AI content generation
      alert(`Generating personalized ${contentType} content...`);
    } catch (error) {
      console.error('Failed to generate content:', error);
    }
  };

  const scheduleOptimalOutreach = () => {
    const nextOptimalTime = getNextOptimalTime();
    alert(`Outreach scheduled for ${nextOptimalTime}`);
  };

  const getNextOptimalTime = () => {
    const now = new Date();
    const optimal = communicationTiming.optimalHours[0];
    const optimalDay = communicationTiming.optimalDays[0];
    return `${optimalDay} at ${optimal}`;
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
    if (confidence >= 0.6) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
    return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
  };

  if (loading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-32"></div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-16"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <SparklesIcon className="w-6 h-6 mr-2 text-primary-600" />
          Personalization Engine
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          AI-driven personalization for optimal customer engagement
        </p>
      </div>

      {/* Customer Profile Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Customer Profile Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <UserCircleIcon className="w-8 h-8 mx-auto mb-2 text-primary-600" />
            <p className="font-medium text-gray-900 dark:text-white">Personality</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
              {personalizationData.personalityType}
            </p>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <EnvelopeIcon className="w-8 h-8 mx-auto mb-2 text-primary-600" />
            <p className="font-medium text-gray-900 dark:text-white">Communication</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
              {personalizationData.communicationStyle}
            </p>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <ChartBarIcon className="w-8 h-8 mx-auto mb-2 text-primary-600" />
            <p className="font-medium text-gray-900 dark:text-white">Engagement</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {personalizationData.engagementScore}%
            </p>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Personalization Recommendations
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {rec.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {rec.description}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(rec.confidence)}`}>
                    {Math.round(rec.confidence * 100)}% confidence
                  </span>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded p-3 mb-3">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <strong>AI Reasoning:</strong> {rec.reasoning}
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => generatePersonalizedContent(rec.type)}
                    className="flex-1 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 text-sm"
                  >
                    Apply Recommendation
                  </button>
                  <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-700 text-sm">
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Communication Optimization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <ClockIcon className="w-5 h-5 mr-2 text-primary-600" />
            Optimal Communication Timing
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Best Days</p>
              <div className="flex flex-wrap gap-2">
                {communicationTiming.optimalDays?.map((day) => (
                  <span key={day} className="px-3 py-1 bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 rounded-full text-sm">
                    {day}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Best Times</p>
              <div className="flex flex-wrap gap-2">
                {communicationTiming.optimalHours?.map((hour) => (
                  <span key={hour} className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm">
                    {hour}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Preferred Channel</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {communicationTiming.preferredChannel} (Response rate: {Math.round(communicationTiming.responseRate?.[communicationTiming.preferredChannel] * 100)}%)
              </p>
            </div>
            <button
              onClick={scheduleOptimalOutreach}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
            >
              Schedule Optimal Outreach
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <AdjustmentsHorizontalIcon className="w-5 h-5 mr-2 text-primary-600" />
            Content Preferences
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Preferred Topics</p>
              <div className="flex flex-wrap gap-2">
                {contentPreferences.preferredTopics?.map((topic) => (
                  <span key={topic} className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Content Style</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Length: {contentPreferences.contentLength}, Visual: {contentPreferences.visualPreference}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Communication Frequency</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {contentPreferences.frequency}
              </p>
            </div>
            <button
              onClick={() => generatePersonalizedContent('newsletter')}
              className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Generate Personalized Content
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizationEngine;
