
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import subscriptionService from '../../services/subscriptionService';
import { 
  CreditCardIcon, 
  CheckIcon, 
  ExclamationTriangleIcon,
  TrophyIcon,
  TrendingUpIcon,
  UsersIcon,
  ChartBarIcon,
  BoltIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { CheckIcon as CheckSolidIcon } from '@heroicons/react/24/solid';

const SubscriptionPage = () => {
  const { user } = useAuth();
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [subscriptionTiers, setSubscriptionTiers] = useState([]);
  const [usageAnalytics, setUsageAnalytics] = useState(null);
  const [loyaltyInfo, setLoyaltyInfo] = useState(null);
  const [upgradeRecommendation, setUpgradeRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingUpgrade, setProcessingUpgrade] = useState(false);

  useEffect(() => {
    loadSubscriptionData();
  }, []);

  const loadSubscriptionData = async () => {
    try {
      const [subscription, tiers, analytics] = await Promise.all([
        subscriptionService.getCurrentSubscription(user?.id),
        Promise.resolve(subscriptionService.getSubscriptionTiers()),
        subscriptionService.getUsageAnalytics(user?.id)
      ]);

      setCurrentSubscription(subscription);
      setSubscriptionTiers(tiers);
      setUsageAnalytics(analytics);

      if (subscription) {
        // Calculate loyalty discount
        const loyalty = subscriptionService.calculateLoyaltyDiscount(subscription.currentPeriodStart);
        setLoyaltyInfo(loyalty);

        // Get upgrade recommendation
        const recommendation = subscriptionService.getUpgradeRecommendation(
          subscription.usage,
          subscription.tierId,
          tiers
        );
        setUpgradeRecommendation(recommendation);
      }
    } catch (error) {
      console.error('Failed to load subscription data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (tierId) => {
    setProcessingUpgrade(true);
    try {
      const checkoutSession = await subscriptionService.createCheckoutSession(tierId, user?.id);
      
      // Redirect to Stripe Checkout
      window.location.href = checkoutSession.url;
    } catch (error) {
      console.error('Failed to start upgrade process:', error);
      // Show error toast
    } finally {
      setProcessingUpgrade(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your current billing period.')) {
      return;
    }

    try {
      await subscriptionService.cancelSubscription(currentSubscription.id);
      await loadSubscriptionData(); // Refresh data
      // Show success toast
    } catch (error) {
      console.error('Failed to cancel subscription:', error);
      // Show error toast
    }
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
    if (percentage >= 75) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
    return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
  };

  const getTierColor = (tierId) => {
    switch (tierId) {
      case 'starter': return 'border-gray-300 dark:border-gray-600';
      case 'professional': return 'border-blue-500 dark:border-blue-400 ring-2 ring-blue-200 dark:ring-blue-800';
      case 'enterprise': return 'border-purple-500 dark:border-purple-400';
      default: return 'border-gray-300 dark:border-gray-600';
    }
  };

  const getTierBadgeColor = (tierId) => {
    switch (tierId) {
      case 'starter': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      case 'professional': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'enterprise': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-32"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-96"></div>
          ))}
        </div>
      </div>
    );
  }

  const currentTier = subscriptionTiers.find(tier => tier.id === currentSubscription?.tierId);
  const usagePercentages = currentSubscription ? 
    subscriptionService.calculateUsagePercentage(currentSubscription.usage, currentTier?.limits || {}) : 
    {};

  return (
    <div className="space-y-8">
      {/* Current Subscription Overview */}
      {currentSubscription && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Your Subscription
              </h1>
              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getTierBadgeColor(currentTier?.id)}`}>
                  {currentTier?.name}
                </span>
                {currentSubscription.status === 'active' ? (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    <CheckSolidIcon className="w-3 h-3 mr-1" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                    <ExclamationTriangleIcon className="w-3 h-3 mr-1" />
                    {currentSubscription.status}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Usage Metrics */}
              <div className="space-y-4">
                {Object.entries(currentSubscription.usage).map(([key, value]) => {
                  const limit = currentTier?.limits?.[key];
                  const percentage = usagePercentages[key] || 0;
                  
                  return (
                    <div key={key}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getUsageColor(percentage)}`}>
                          {limit === -1 ? 'Unlimited' : `${value}/${limit}`}
                        </span>
                      </div>
                      {limit !== -1 && (
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              percentage >= 90 ? 'bg-red-500' :
                              percentage >= 75 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          ></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Billing Info */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">Billing</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Amount</span>
                    <span className="font-medium">${currentTier?.price}/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Next billing</span>
                    <span className="font-medium">
                      {currentSubscription.currentPeriodEnd.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Payment method</span>
                    <span className="font-medium">
                      •••• {currentSubscription.paymentMethod.last4}
                    </span>
                  </div>
                </div>
              </div>

              {/* Loyalty Program */}
              {loyaltyInfo && (
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                    <TrophyIcon className="w-4 h-4 mr-2 text-yellow-600" />
                    Loyalty Rewards
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Tier</span>
                      <span className="font-medium text-yellow-700 dark:text-yellow-300">
                        {loyaltyInfo.tier.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Discount</span>
                      <span className="font-medium text-green-600 dark:text-green-400">
                        {loyaltyInfo.discount}% off
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Member since</span>
                      <span className="font-medium">
                        {loyaltyInfo.monthsSubscribed} months
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Usage Analytics */}
              {usageAnalytics && (
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                    <ChartBarIcon className="w-4 h-4 mr-2 text-blue-600" />
                    This Month
                  </h3>
                  <div className="space-y-2 text-sm">
                    {Object.entries(usageAnalytics.metrics).slice(0, 3).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Upgrade Recommendation */}
            {upgradeRecommendation && (
              <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg p-6 mb-6">
                <div className="flex items-start">
                  <BoltIcon className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Upgrade Recommended
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      You're approaching limits on your current plan. Upgrading to {upgradeRecommendation.recommendedTier.name} would give you more flexibility.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">High Usage Areas:</h4>
                        <div className="space-y-1">
                          {upgradeRecommendation.reasons.map((reason, index) => (
                            <div key={index} className="text-sm text-gray-600 dark:text-gray-400">
                              • {reason.metric}: {reason.usage}/{reason.limit} ({reason.percentage}%)
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">Upgrade Benefits:</h4>
                        <div className="space-y-1">
                          {upgradeRecommendation.recommendedTier.features.slice(0, 3).map((feature, index) => (
                            <div key={index} className="text-sm text-gray-600 dark:text-gray-400">
                              • {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleUpgrade(upgradeRecommendation.recommendedTier.id)}
                      disabled={processingUpgrade}
                      className="btn btn-primary"
                    >
                      {processingUpgrade ? 'Processing...' : `Upgrade to ${upgradeRecommendation.recommendedTier.name}`}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subscription Tiers */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Available Plans
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Choose the plan that fits your customer success needs
          </p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {subscriptionTiers.map((tier) => {
              const isCurrent = currentSubscription?.tierId === tier.id;
              const canUpgrade = currentSubscription && 
                subscriptionTiers.findIndex(t => t.id === currentSubscription.tierId) < 
                subscriptionTiers.findIndex(t => t.id === tier.id);

              return (
                <div
                  key={tier.id}
                  className={`relative rounded-lg border-2 p-6 ${getTierColor(tier.id)} ${
                    tier.popular ? 'shadow-lg' : 'shadow'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-medium bg-blue-500 text-white">
                        <StarIcon className="w-4 h-4 mr-1" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {tier.name}
                    </h3>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        ${tier.price}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">/{tier.interval}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckSolidIcon className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="text-center">
                    {isCurrent ? (
                      <div className="space-y-2">
                        <div className="w-full py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700">
                          Current Plan
                        </div>
                        {currentSubscription.status === 'active' && (
                          <button
                            onClick={handleCancelSubscription}
                            className="text-red-600 hover:text-red-500 text-sm"
                          >
                            Cancel Subscription
                          </button>
                        )}
                      </div>
                    ) : canUpgrade ? (
                      <button
                        onClick={() => handleUpgrade(tier.id)}
                        disabled={processingUpgrade}
                        className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                          tier.popular
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100'
                        }`}
                      >
                        {processingUpgrade ? 'Processing...' : 'Upgrade'}
                      </button>
                    ) : !currentSubscription ? (
                      <button
                        onClick={() => handleUpgrade(tier.id)}
                        disabled={processingUpgrade}
                        className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                          tier.popular
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100'
                        }`}
                      >
                        {processingUpgrade ? 'Processing...' : 'Get Started'}
                      </button>
                    ) : (
                      <div className="w-full py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700">
                        Downgrade Not Available
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Loyalty Program Details */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrophyIcon className="w-6 h-6 mr-2 text-yellow-600" />
            Loyalty Program
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The longer you stay with us, the more you save! Unlock exclusive benefits and discounts.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {subscriptionService.getLoyaltyProgram().tiers.map((loyaltyTier, index) => (
              <div
                key={loyaltyTier.name}
                className={`p-4 rounded-lg border-2 ${
                  loyaltyInfo?.tier.name === loyaltyTier.name
                    ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/30'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                }`}
              >
                <div className="text-center mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {loyaltyTier.name}
                  </h3>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {loyaltyTier.months} months
                  </div>
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">
                    {loyaltyTier.discount}% OFF
                  </div>
                </div>
                <div className="space-y-1">
                  {loyaltyTier.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
                      <CheckSolidIcon className="w-3 h-3 text-green-500 mr-1 flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
                {loyaltyInfo?.tier.name === loyaltyTier.name && (
                  <div className="mt-2 text-center">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                      Current Tier
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;
