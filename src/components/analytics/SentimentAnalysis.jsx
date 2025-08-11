
import React, { useState, useEffect } from 'react';
import { aiService } from '../../services/aiService';
import { socialMediaService } from '../../services/socialMediaService';
import { 
  ChatBubbleLeftRightIcon,
  FaceSmileIcon,
  FaceFrownIcon,
  ExclamationTriangleIcon,
  TrendingUpIcon,
  TrendingDownIcon
} from '@heroicons/react/24/outline';

const SentimentAnalysis = ({ customerId, timeRange = 30 }) => {
  const [sentimentData, setSentimentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  useEffect(() => {
    loadSentimentData();
  }, [customerId, timeRange, selectedPlatform]);

  const loadSentimentData = async () => {
    setLoading(true);
    try {
      // Mock sentiment data - replace with actual API calls
      const data = {
        overall: {
          positive: 68,
          neutral: 22,
          negative: 10,
          trend: 'up',
          trendValue: 5.3
        },
        platforms: {
          twitter: { positive: 72, neutral: 18, negative: 10, mentions: 145 },
          linkedin: { positive: 85, neutral: 12, negative: 3, mentions: 67 },
          facebook: { positive: 58, neutral: 32, negative: 10, mentions: 89 },
          instagram: { positive: 75, neutral: 20, negative: 5, mentions: 124 }
        },
        recentMentions: [
          {
            id: 1,
            platform: 'twitter',
            text: 'Amazing customer support from @company! Resolved my issue in minutes.',
            sentiment: 'positive',
            score: 0.9,
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            author: '@happycustomer'
          },
          {
            id: 2,
            platform: 'linkedin',
            text: 'Great experience with the onboarding process. Very smooth!',
            sentiment: 'positive',
            score: 0.8,
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
            author: 'John Smith'
          },
          {
            id: 3,
            platform: 'facebook',
            text: 'Having some issues with the new feature. Hope it gets fixed soon.',
            sentiment: 'negative',
            score: -0.6,
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
            author: 'Sarah Johnson'
          }
        ],
        keywords: [
          { word: 'support', sentiment: 'positive', count: 45 },
          { word: 'onboarding', sentiment: 'positive', count: 32 },
          { word: 'bug', sentiment: 'negative', count: 12 },
          { word: 'feature', sentiment: 'neutral', count: 28 },
          { word: 'excellent', sentiment: 'positive', count: 38 }
        ],
        alerts: [
          {
            id: 1,
            type: 'negative_spike',
            message: 'Negative sentiment spike detected on Twitter',
            severity: 'high',
            timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000)
          }
        ]
      };

      setSentimentData(data);
    } catch (error) {
      console.error('Failed to load sentiment data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return <FaceSmileIcon className="w-5 h-5 text-green-500" />;
      case 'negative':
        return <FaceFrownIcon className="w-5 h-5 text-red-500" />;
      default:
        return <ChatBubbleLeftRightIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'negative': return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700';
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

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-24"></div>
          ))}
        </div>
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-64"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sentiment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-300">Positive</p>
              <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                {sentimentData.overall.positive}%
              </p>
            </div>
            <FaceSmileIcon className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Neutral</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {sentimentData.overall.neutral}%
              </p>
            </div>
            <ChatBubbleLeftRightIcon className="w-8 h-8 text-gray-500" />
          </div>
        </div>

        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700 dark:text-red-300">Negative</p>
              <p className="text-2xl font-bold text-red-900 dark:text-red-100">
                {sentimentData.overall.negative}%
              </p>
            </div>
            <FaceFrownIcon className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Trend Indicator */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Sentiment Trend
          </h3>
          <div className="flex items-center space-x-2">
            {sentimentData.overall.trend === 'up' ? (
              <TrendingUpIcon className="w-5 h-5 text-green-500" />
            ) : (
              <TrendingDownIcon className="w-5 h-5 text-red-500" />
            )}
            <span className={`text-sm font-medium ${
              sentimentData.overall.trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {sentimentData.overall.trend === 'up' ? '+' : '-'}{sentimentData.overall.trendValue}%
            </span>
          </div>
        </div>
      </div>

      {/* Platform Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Platform Analysis
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(sentimentData.platforms).map(([platform, data]) => (
              <div key={platform} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900 dark:text-white capitalize">
                    {platform}
                  </h4>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {data.mentions} mentions
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Positive</span>
                    <span>{data.positive}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${data.positive}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Mentions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Mentions
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {sentimentData.recentMentions.map((mention) => (
              <div key={mention.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                {getSentimentIcon(mention.sentiment)}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {mention.author}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${getSentimentColor(mention.sentiment)}`}>
                        {mention.sentiment}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {mention.platform}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {mention.text}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    {formatTimeAgo(mention.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      {sentimentData.alerts.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <ExclamationTriangleIcon className="w-5 h-5 mr-2 text-yellow-500" />
              Sentiment Alerts
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {sentimentData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500 mr-3" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {alert.message}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatTimeAgo(alert.timestamp)}
                    </p>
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

export default SentimentAnalysis;
