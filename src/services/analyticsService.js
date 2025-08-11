
import { supabase } from '../lib/supabase';
import aiService from './aiService';

class AnalyticsService {
  constructor() {
    this.trackingEnabled = true;
  }

  async trackUserAction(userId, action, metadata = {}) {
    if (!this.trackingEnabled) return;

    try {
      await supabase
        .from('usage_analytics')
        .insert({
          user_id: userId,
          feature_name: action,
          session_data: {
            ...metadata,
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            page: window.location.pathname
          }
        });
    } catch (error) {
      console.error('Failed to track user action:', error);
    }
  }

  async getUserBehaviorProfile(userId, days = 30) {
    try {
      const { data, error } = await supabase
        .from('usage_analytics')
        .select('*')
        .eq('user_id', userId)
        .gte('timestamp', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString());

      if (error) throw error;

      // Analyze behavior patterns
      const behaviorProfile = {
        totalActions: data.length,
        uniqueFeatures: [...new Set(data.map(d => d.feature_name))],
        dailyAverage: data.length / days,
        peakUsageHours: this.analyzePeakHours(data),
        featurePreferences: this.analyzeFeaturePreferences(data),
        engagementScore: this.calculateEngagementScore(data),
        churnRisk: await this.calculateChurnRisk(userId, data),
        upsellOpportunity: await this.calculateUpsellOpportunity(userId, data)
      };

      return behaviorProfile;
    } catch (error) {
      console.error('Failed to get user behavior profile:', error);
      return null;
    }
  }

  analyzePeakHours(data) {
    const hourCounts = {};
    data.forEach(entry => {
      const hour = new Date(entry.timestamp).getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });

    return Object.entries(hourCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([hour, count]) => ({ hour: parseInt(hour), count }));
  }

  analyzeFeaturePreferences(data) {
    const featureCounts = {};
    data.forEach(entry => {
      featureCounts[entry.feature_name] = (featureCounts[entry.feature_name] || 0) + 1;
    });

    return Object.entries(featureCounts)
      .sort(([,a], [,b]) => b - a)
      .map(([feature, count]) => ({ feature, count, percentage: (count / data.length) * 100 }));
  }

  calculateEngagementScore(data) {
    if (!data.length) return 0;

    const uniqueDays = new Set(data.map(d => new Date(d.timestamp).toDateString())).size;
    const featureVariety = new Set(data.map(d => d.feature_name)).size;
    const avgSessionLength = data.reduce((sum, d) => sum + (d.session_data?.duration || 1), 0) / data.length;

    // Composite engagement score (0-100)
    const score = Math.min(100, (uniqueDays * 2) + (featureVariety * 5) + (avgSessionLength / 60 * 10));
    return Math.round(score);
  }

  async calculateChurnRisk(userId, data) {
    try {
      // AI-powered churn prediction
      const recentActivity = data.filter(d => 
        new Date(d.timestamp) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      );

      const churnIndicators = {
        recentActivityDrop: recentActivity.length < (data.length / 4),
        lowEngagement: this.calculateEngagementScore(data) < 40,
        limitedFeatureUsage: new Set(data.map(d => d.feature_name)).size < 3,
        noRecentLogin: recentActivity.length === 0
      };

      const riskFactors = Object.values(churnIndicators).filter(Boolean).length;
      const churnRisk = Math.min(100, riskFactors * 25);

      return {
        score: churnRisk,
        level: churnRisk > 75 ? 'high' : churnRisk > 40 ? 'medium' : 'low',
        indicators: Object.entries(churnIndicators)
          .filter(([,value]) => value)
          .map(([key]) => key)
      };
    } catch (error) {
      console.error('Failed to calculate churn risk:', error);
      return { score: 0, level: 'low', indicators: [] };
    }
  }

  async calculateUpsellOpportunity(userId, data) {
    try {
      const subscription = await subscriptionService.getCurrentSubscription(userId);
      if (!subscription) return { score: 0, recommendations: [] };

      const currentTier = subscriptionService.getSubscriptionTiers()
        .find(t => t.id === subscription.tierId);

      const usageAnalysis = {
        highFrequencyUser: data.length > 500,
        powerUser: this.calculateEngagementScore(data) > 80,
        nearLimits: Object.entries(subscription.usage || {})
          .some(([key, value]) => {
            const limit = currentTier?.limits?.[key];
            return limit > 0 && (value / limit) > 0.8;
          }),
        advancedFeatureUser: data.some(d => 
          ['predictive_analytics', 'custom_workflows', 'advanced_reporting'].includes(d.feature_name)
        )
      };

      const opportunityScore = Object.values(usageAnalysis).filter(Boolean).length * 25;
      
      const recommendations = [];
      if (usageAnalysis.nearLimits) {
        recommendations.push({
          type: 'capacity_upgrade',
          title: 'Upgrade for More Capacity',
          description: 'You\'re approaching your usage limits. Upgrade to get unlimited access.',
          priority: 'high'
        });
      }

      if (usageAnalysis.powerUser && currentTier?.id === 'starter') {
        recommendations.push({
          type: 'feature_upgrade',
          title: 'Unlock Advanced Features',
          description: 'Get AI-powered insights and advanced analytics with Professional plan.',
          priority: 'medium'
        });
      }

      if (usageAnalysis.highFrequencyUser && currentTier?.id !== 'enterprise') {
        recommendations.push({
          type: 'enterprise_upgrade',
          title: 'Enterprise Features Available',
          description: 'Unlock custom integrations, dedicated support, and white-label options.',
          priority: 'medium'
        });
      }

      return {
        score: opportunityScore,
        level: opportunityScore > 75 ? 'high' : opportunityScore > 40 ? 'medium' : 'low',
        recommendations
      };
    } catch (error) {
      console.error('Failed to calculate upsell opportunity:', error);
      return { score: 0, recommendations: [] };
    }
  }

  async generateUpgradeRecommendations(userId) {
    try {
      const behaviorProfile = await this.getUserBehaviorProfile(userId);
      const subscription = await subscriptionService.getCurrentSubscription(userId);
      
      if (!behaviorProfile || !subscription) return [];

      // Use AI to generate personalized recommendations
      const aiRecommendations = await aiService.generateUpgradeRecommendations({
        behaviorProfile,
        currentSubscription: subscription,
        availableTiers: subscriptionService.getSubscriptionTiers()
      });

      return aiRecommendations || [];
    } catch (error) {
      console.error('Failed to generate upgrade recommendations:', error);
      return [];
    }
  }

  async getRealtimeInsights(userId) {
    try {
      const [behaviorProfile, churnRisk, upsellOpportunity] = await Promise.all([
        this.getUserBehaviorProfile(userId, 7), // Last 7 days
        this.calculateChurnRisk(userId, []),
        this.calculateUpsellOpportunity(userId, [])
      ]);

      return {
        engagement: behaviorProfile?.engagementScore || 0,
        churnRisk: churnRisk.score,
        upsellScore: upsellOpportunity.score,
        recommendations: upsellOpportunity.recommendations,
        alerts: this.generateAlerts(behaviorProfile, churnRisk, upsellOpportunity)
      };
    } catch (error) {
      console.error('Failed to get realtime insights:', error);
      return {
        engagement: 0,
        churnRisk: 0,
        upsellScore: 0,
        recommendations: [],
        alerts: []
      };
    }
  }

  generateAlerts(behaviorProfile, churnRisk, upsellOpportunity) {
    const alerts = [];

    if (churnRisk.score > 60) {
      alerts.push({
        type: 'warning',
        title: 'High Churn Risk Detected',
        message: 'User showing signs of disengagement. Consider outreach.',
        action: 'schedule_call'
      });
    }

    if (upsellOpportunity.score > 70) {
      alerts.push({
        type: 'opportunity',
        title: 'Upsell Opportunity',
        message: 'User is ready for premium features based on usage patterns.',
        action: 'present_upgrade'
      });
    }

    if (behaviorProfile?.engagementScore < 30) {
      alerts.push({
        type: 'info',
        title: 'Low Engagement',
        message: 'User needs onboarding support to increase platform adoption.',
        action: 'schedule_onboarding'
      });
    }

    return alerts;
  }
}

const analyticsService = new AnalyticsService();
export default analyticsService;
