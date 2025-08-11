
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
      // Mock API call - replace with actual Supabase query
      return {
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
