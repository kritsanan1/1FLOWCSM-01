
import { useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import analyticsService from '../services/analyticsService';
import subscriptionService from '../services/subscriptionService';

export const useUsageTracking = () => {
  const { user } = useAuth();

  const trackFeatureUsage = useCallback(async (featureName, metadata = {}) => {
    if (!user) return;

    try {
      // Check if user has access to this feature
      const hasAccess = await subscriptionService.checkFeatureAccess(user.id, featureName);
      
      if (!hasAccess) {
        // Feature limit reached - opportunity for upsell
        await analyticsService.trackUserAction(user.id, 'feature_limit_reached', {
          feature: featureName,
          ...metadata
        });
        
        return { 
          success: false, 
          error: 'Feature limit reached',
          upgradeRequired: true
        };
      }

      // Track successful usage
      await analyticsService.trackUserAction(user.id, featureName, metadata);
      await subscriptionService.updateUsage(user.id, featureName, 1);

      return { success: true };
    } catch (error) {
      console.error('Failed to track feature usage:', error);
      return { success: false, error: error.message };
    }
  }, [user]);

  const getUsageInsights = useCallback(async () => {
    if (!user) return null;

    try {
      return await analyticsService.getRealtimeInsights(user.id);
    } catch (error) {
      console.error('Failed to get usage insights:', error);
      return null;
    }
  }, [user]);

  const getUpgradeRecommendations = useCallback(async () => {
    if (!user) return [];

    try {
      return await analyticsService.generateUpgradeRecommendations(user.id);
    } catch (error) {
      console.error('Failed to get upgrade recommendations:', error);
      return [];
    }
  }, [user]);

  // Automatically track page views
  useEffect(() => {
    if (user) {
      trackFeatureUsage('page_view', { 
        page: window.location.pathname,
        referrer: document.referrer 
      });
    }
  }, [user, trackFeatureUsage]);

  return {
    trackFeatureUsage,
    getUsageInsights,
    getUpgradeRecommendations
  };
};

export default useUsageTracking;
