
import { supabase } from '../lib/supabase';

// Subscription Management Service
class SubscriptionService {
  constructor() {
    this.stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
  }

  // Subscription tiers configuration
  getSubscriptionTiers() {
    return [
      {
        id: 'starter',
        name: 'Starter',
        price: 29,
        currency: 'USD',
        interval: 'month',
        features: [
          'Up to 100 customers',
          'Basic health scoring',
          'Email notifications',
          'Standard support',
          '5 social media posts/month',
          'Basic analytics'
        ],
        limits: {
          customers: 100,
          socialPosts: 5,
          aiInsights: 10,
          teamMembers: 2
        },
        popular: false,
        color: 'gray'
      },
      {
        id: 'professional',
        name: 'Professional',
        price: 79,
        currency: 'USD',
        interval: 'month',
        features: [
          'Up to 500 customers',
          'Advanced AI health scoring',
          'Predictive analytics',
          'Priority support',
          '25 social media posts/month',
          'Custom workflows',
          'Team collaboration',
          'Advanced reporting'
        ],
        limits: {
          customers: 500,
          socialPosts: 25,
          aiInsights: 100,
          teamMembers: 10
        },
        popular: true,
        color: 'blue'
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 199,
        currency: 'USD',
        interval: 'month',
        features: [
          'Unlimited customers',
          'Full AI suite',
          'Real-time predictive analytics',
          'Dedicated success manager',
          'Unlimited social media posts',
          'Custom integrations',
          'White-label options',
          'Advanced security',
          'Custom reporting',
          'API access'
        ],
        limits: {
          customers: -1, // Unlimited
          socialPosts: -1,
          aiInsights: -1,
          teamMembers: -1
        },
        popular: false,
        color: 'purple'
      }
    ];
  }

  async getCurrentSubscription(userId) {
    try {
      // Replace with actual Supabase query
      const { data, error } = await supabase
        .from('user_subscriptions')
        .select(`
          *,
          subscription:subscriptions(*)
        `)
        .eq('user_id', userId)
        .eq('status', 'active')
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      
      return data || {
        id: 'sub_123',
        userId,
        tierId: 'professional',
        status: 'active',
        currentPeriodStart: new Date('2024-01-01'),
        currentPeriodEnd: new Date('2024-02-01'),
        cancelAtPeriodEnd: false,
        usage: {
          customers: 245,
          socialPosts: 18,
          aiInsights: 67,
          teamMembers: 5
        },
        paymentMethod: {
          type: 'card',
          last4: '4242',
          brand: 'visa'
        }
      };
    } catch (error) {
      console.error('Failed to get subscription:', error);
      return null;
    }
  }

  async checkFeatureAccess(userId, featureName) {
    try {
      const subscription = await this.getCurrentSubscription(userId);
      if (!subscription) return false;

      const tier = this.getSubscriptionTiers().find(t => t.id === subscription.tierId);
      if (!tier) return false;

      // Check feature limits
      const usage = subscription.usage || {};
      const limits = tier.limits || {};

      switch (featureName) {
        case 'customers':
          return limits.customers === -1 || usage.customers < limits.customers;
        case 'socialPosts':
          return limits.socialPosts === -1 || usage.socialPosts < limits.socialPosts;
        case 'aiInsights':
          return limits.aiInsights === -1 || usage.aiInsights < limits.aiInsights;
        case 'teamMembers':
          return limits.teamMembers === -1 || usage.teamMembers < limits.teamMembers;
        default:
          return true;
      }
    } catch (error) {
      console.error('Failed to check feature access:', error);
      return false;
    }
  }

  async updateUsage(userId, featureName, increment = 1) {
    try {
      const subscription = await this.getCurrentSubscription(userId);
      if (!subscription) throw new Error('No active subscription');

      const currentUsage = subscription.usage || {};
      const newUsage = {
        ...currentUsage,
        [featureName]: (currentUsage[featureName] || 0) + increment
      };

      // Update in database
      await supabase
        .from('user_subscriptions')
        .update({ usage_data: newUsage })
        .eq('id', subscription.id);

      // Track usage analytics
      await supabase
        .from('usage_analytics')
        .insert({
          user_id: userId,
          feature_name: featureName,
          usage_count: increment,
          timestamp: new Date().toISOString()
        });

      return newUsage;
    } catch (error) {
      console.error('Failed to update usage:', error);
      throw error;
    }
  }

  async createCheckoutSession(tierId, userId) {
    try {
      const tier = this.getSubscriptionTiers().find(t => t.id === tierId);
      if (!tier) throw new Error('Invalid tier');

      // Mock Stripe checkout session creation
      // In real implementation, this would be a backend API call
      const sessionId = `cs_test_${Date.now()}`;
      
      return {
        sessionId,
        url: `https://checkout.stripe.com/pay/${sessionId}`,
        tier
      };
    } catch (error) {
      console.error('Failed to create checkout session:', error);
      throw error;
    }
  }

  async cancelSubscription(subscriptionId) {
    try {
      // Mock cancellation
      return {
        success: true,
        subscription: {
          id: subscriptionId,
          status: 'canceled',
          canceledAt: new Date(),
          cancelAtPeriodEnd: true
        }
      };
    } catch (error) {
      console.error('Failed to cancel subscription:', error);
      throw error;
    }
  }

  async updatePaymentMethod(subscriptionId, paymentMethodId) {
    try {
      // Mock payment method update
      return {
        success: true,
        paymentMethod: {
          id: paymentMethodId,
          type: 'card',
          last4: '4242',
          brand: 'visa'
        }
      };
    } catch (error) {
      console.error('Failed to update payment method:', error);
      throw error;
    }
  }

  calculateUsagePercentage(usage, limits) {
    const percentages = {};
    Object.keys(limits).forEach(key => {
      if (limits[key] === -1) {
        percentages[key] = 0; // Unlimited
      } else {
        percentages[key] = Math.min((usage[key] / limits[key]) * 100, 100);
      }
    });
    return percentages;
  }

  getUpgradeRecommendation(usage, currentTier, allTiers) {
    const tier = allTiers.find(t => t.id === currentTier);
    if (!tier) return null;

    // Check if any limits are being approached (>80%)
    const usagePercentages = this.calculateUsagePercentage(usage, tier.limits);
    const highUsage = Object.entries(usagePercentages).filter(([key, percentage]) => percentage > 80);

    if (highUsage.length === 0) return null;

    // Find next tier that would accommodate the usage
    const currentTierIndex = allTiers.findIndex(t => t.id === currentTier);
    const nextTier = allTiers[currentTierIndex + 1];

    if (!nextTier) return null;

    return {
      recommendedTier: nextTier,
      reasons: highUsage.map(([key, percentage]) => ({
        metric: key,
        usage: usage[key],
        limit: tier.limits[key],
        percentage: Math.round(percentage)
      })),
      potentialSavings: nextTier.limits.customers === -1 ? 'Unlimited usage' : null
    };
  }

  async getUsageAnalytics(userId, period = 30) {
    try {
      // Mock usage analytics
      return {
        period,
        metrics: {
          customersAdded: 23,
          socialPostsCreated: 18,
          aiInsightsGenerated: 67,
          healthScoreChecks: 156,
          predictionsGenerated: 34,
          automationTriggered: 89
        },
        trends: {
          customersAdded: { change: 15.2, direction: 'up' },
          socialPostsCreated: { change: -3.1, direction: 'down' },
          aiInsightsGenerated: { change: 28.7, direction: 'up' }
        },
        projectedUsage: {
          customers: 267, // Projected end of month
          socialPosts: 24,
          aiInsights: 89
        }
      };
    } catch (error) {
      console.error('Failed to get usage analytics:', error);
      return null;
    }
  }

  // Loyalty and retention features
  getLoyaltyProgram() {
    return {
      tiers: [
        { name: 'Bronze', months: 3, discount: 5, benefits: ['Priority email support'] },
        { name: 'Silver', months: 12, discount: 10, benefits: ['Priority support', 'Early feature access'] },
        { name: 'Gold', months: 24, discount: 15, benefits: ['Priority support', 'Early features', 'Custom training'] },
        { name: 'Platinum', months: 36, discount: 20, benefits: ['All Gold benefits', 'Dedicated CSM', 'Custom integrations'] }
      ]
    };
  }

  calculateLoyaltyDiscount(subscriptionStartDate) {
    const monthsSubscribed = Math.floor((Date.now() - subscriptionStartDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
    const loyaltyProgram = this.getLoyaltyProgram();
    
    let applicableTier = loyaltyProgram.tiers[0];
    for (const tier of loyaltyProgram.tiers) {
      if (monthsSubscribed >= tier.months) {
        applicableTier = tier;
      }
    }

    return {
      tier: applicableTier,
      monthsSubscribed,
      discount: applicableTier.discount
    };
  }
}

export default new SubscriptionService();
async upgradeSubscription(userId, newTierId) {
    try {
      const currentSubscription = await this.getCurrentSubscription(userId);
      if (!currentSubscription) throw new Error('No active subscription');

      const newTier = this.getSubscriptionTiers().find(t => t.id === newTierId);
      if (!newTier) throw new Error('Invalid tier');

      // Calculate prorated amount
      const daysRemaining = Math.ceil((currentSubscription.currentPeriodEnd - new Date()) / (1000 * 60 * 60 * 24));
      const daysInMonth = 30;
      const proratedCredit = (currentSubscription.tier.price * daysRemaining) / daysInMonth;
      const upgradeAmount = newTier.price - proratedCredit;

      // Create upgrade session with Stripe
      const sessionId = `cs_upgrade_${Date.now()}`;
      
      return {
        sessionId,
        url: `https://checkout.stripe.com/pay/${sessionId}`,
        upgradeAmount: Math.max(0, upgradeAmount),
        proratedCredit,
        newTier
      };
    } catch (error) {
      console.error('Failed to upgrade subscription:', error);
      throw error;
    }
  }

  async downgradeSubscription(userId, newTierId) {
    try {
      const currentSubscription = await this.getCurrentSubscription(userId);
      if (!currentSubscription) throw new Error('No active subscription');

      // Schedule downgrade at end of current period
      await supabase
        .from('user_subscriptions')
        .update({
          scheduled_tier_change: newTierId,
          cancel_at_period_end: false
        })
        .eq('id', currentSubscription.id);

      return {
        success: true,
        effectiveDate: currentSubscription.currentPeriodEnd,
        message: 'Subscription will be downgraded at the end of your current billing period'
      };
    } catch (error) {
      console.error('Failed to downgrade subscription:', error);
      throw error;
    }
  }

  async getRetentionOffer(userId) {
    try {
      const subscription = await this.getCurrentSubscription(userId);
      const analytics = await this.getUsageAnalytics(userId);
      
      // Simple retention logic - offer discount based on usage patterns
      const lowUsage = analytics.metrics.healthScoreChecks < 50;
      const highEngagement = analytics.metrics.aiInsightsGenerated > 80;

      let offer = null;

      if (lowUsage) {
        offer = {
          type: 'onboarding_support',
          title: 'Free Onboarding Session',
          description: 'Get a free 1-on-1 session to maximize your CSM success',
          value: 'Free session worth $200',
          cta: 'Schedule Now'
        };
      } else if (highEngagement) {
        offer = {
          type: 'upgrade_discount',
          title: '50% Off Next Tier',
          description: 'Upgrade to unlock advanced features at half price for 3 months',
          value: 'Save up to $120',
          cta: 'Upgrade Now',
          discount: 50,
          duration: 3
        };
      } else {
        offer = {
          type: 'loyalty_discount',
          title: '25% Off Next Month',
          description: 'Stay with us and get 25% off your next billing cycle',
          value: `Save $${Math.round(subscription.tier?.price * 0.25)}`,
          cta: 'Apply Discount',
          discount: 25,
          duration: 1
        };
      }

      return offer;
    } catch (error) {
      console.error('Failed to get retention offer:', error);
      return null;
    }
  }

  async applyRetentionOffer(userId, offerType) {
    try {
      const subscription = await this.getCurrentSubscription(userId);
      if (!subscription) throw new Error('No active subscription');

      // Apply the retention offer
      let result = {};

      switch (offerType) {
        case 'onboarding_support':
          result = {
            success: true,
            message: 'Onboarding session scheduled! Check your email for details.',
            nextSteps: ['Check email', 'Join scheduled session', 'Complete onboarding tasks']
          };
          break;
        case 'upgrade_discount':
          result = await this.createCheckoutSession('professional', userId, { discount: 50, duration: 3 });
          break;
        case 'loyalty_discount':
          await supabase
            .from('user_subscriptions')
            .update({
              discount_percent: 25,
              discount_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
            })
            .eq('id', subscription.id);
          result = {
            success: true,
            message: '25% discount applied to your next billing cycle!'
          };
          break;
      }

      return result;
    } catch (error) {
      console.error('Failed to apply retention offer:', error);
      throw error;
    }
  }
