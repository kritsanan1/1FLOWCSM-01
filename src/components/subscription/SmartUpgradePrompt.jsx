
import React, { useState, useEffect } from 'react';
import { 
  SparklesIcon, 
  TrendingUpIcon, 
  XMarkIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import analyticsService from '../../services/analyticsService';
import subscriptionService from '../../services/subscriptionService';

const SmartUpgradePrompt = ({ onDismiss, onUpgrade }) => {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (user && !dismissed) {
      loadRecommendations();
    }
  }, [user, dismissed]);

  const loadRecommendations = async () => {
    try {
      const [recs, userInsights] = await Promise.all([
        analyticsService.generateUpgradeRecommendations(user.id),
        analyticsService.getRealtimeInsights(user.id)
      ]);

      setRecommendations(recs);
      setInsights(userInsights);

      // Auto-dismiss if no high-priority recommendations
      const hasHighPriority = recs.recommendations?.some(r => r.urgency === 'high');
      if (!hasHighPriority && userInsights.upsellScore < 50) {
        setDismissed(true);
      }
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (tierRequest) => {
    try {
      await analyticsService.trackUserAction(user.id, 'upgrade_prompt_clicked', {
        recommended_tier: tierRequest.tier,
        confidence: tierRequest.confidence,
        source: 'smart_prompt'
      });

      onUpgrade?.(tierRequest);
    } catch (error) {
      console.error('Failed to track upgrade click:', error);
      onUpgrade?.(tierRequest);
    }
  };

  const handleDismiss = async () => {
    setDismissed(true);
    
    try {
      await analyticsService.trackUserAction(user.id, 'upgrade_prompt_dismissed', {
        recommendations_shown: recommendations?.recommendations?.length || 0,
        upsell_score: insights?.upsellScore || 0
      });
    } catch (error) {
      console.error('Failed to track dismissal:', error);
    }

    onDismiss?.();
  };

  if (loading || dismissed || !recommendations?.recommendations?.length) {
    return null;
  }

  const primaryRecommendation = recommendations.recommendations[0];
  const tier = subscriptionService.getSubscriptionTiers()
    .find(t => t.id === primaryRecommendation.tier);

  if (!tier) return null;

  return (
    <div className="fixed bottom-4 right-4 max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mr-3">
              <SparklesIcon className="w-5 h-5 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Perfect Time to Upgrade!
            </h3>
          </div>
          <button
            onClick={handleDismiss}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {recommendations.messaging.primary}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            {primaryRecommendation.reasoning}
          </p>
        </div>

        <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900 dark:text-white">
              {tier.name} Plan
            </h4>
            <span className="text-lg font-bold text-primary-600">
              ${tier.price}/mo
            </span>
          </div>
          
          <ul className="space-y-1 mb-3">
            {primaryRecommendation.benefits.slice(0, 3).map((benefit, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <TrendingUpIcon className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
            <span>Confidence: {Math.round(primaryRecommendation.confidence * 100)}%</span>
            <span>Based on your usage patterns</span>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => handleUpgrade(primaryRecommendation)}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center transition-colors"
          >
            {recommendations.messaging.cta}
            <ArrowRightIcon className="w-4 h-4 ml-1" />
          </button>
          <button
            onClick={handleDismiss}
            className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 text-sm"
          >
            Maybe Later
          </button>
        </div>

        {insights?.alerts?.length > 0 && (
          <div className="mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded border-l-4 border-yellow-400">
            <p className="text-xs text-yellow-800 dark:text-yellow-200">
              💡 {insights.alerts[0].message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartUpgradePrompt;
