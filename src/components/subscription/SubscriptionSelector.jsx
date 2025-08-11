
import React, { useState } from 'react';
import { CheckIcon, SparklesIcon, StarIcon, BoltIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';

const SubscriptionSelector = ({ currentPlan, onPlanChange }) => {
  const [selectedPlan, setSelectedPlan] = useState(currentPlan || 'free');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const { userProfile } = useAuth();

  const plans = {
    free: {
      name: 'Starter',
      icon: BoltIcon,
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started',
      color: 'gray',
      gradient: 'from-gray-400 to-gray-600',
      features: [
        'Up to 5 customers',
        'Basic analytics',
        'Email support',
        'Standard templates',
        'Basic integrations'
      ],
      limitations: [
        'Limited to 100 interactions/month',
        'Basic reporting only',
        'No advanced AI features'
      ]
    },
    pro: {
      name: 'Professional',
      icon: StarIcon,
      price: { monthly: 29, yearly: 290 },
      description: 'For growing businesses',
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600',
      popular: true,
      features: [
        'Up to 100 customers',
        'Advanced analytics & AI insights',
        'Priority support',
        'Custom templates',
        'All integrations included',
        'Predictive analytics',
        'Customer health scoring',
        'Automated workflows'
      ],
      limitations: [
        'Up to 5,000 interactions/month',
        'Standard AI model access'
      ]
    },
    enterprise: {
      name: 'Enterprise',
      icon: SparklesIcon,
      price: { monthly: 99, yearly: 990 },
      description: 'For large organizations',
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600',
      features: [
        'Unlimited customers',
        'Advanced AI & machine learning',
        'Dedicated support team',
        'Custom development',
        'White-label options',
        'Advanced security features',
        'Custom integrations',
        'Advanced benchmarking',
        'Multi-team collaboration',
        'Custom reporting'
      ],
      limitations: []
    }
  };

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    if (onPlanChange) {
      onPlanChange(planId, billingCycle);
    }
  };

  const getSavings = (plan) => {
    if (billingCycle === 'yearly' && plan.price.monthly > 0) {
      const yearlyMonthly = plan.price.yearly / 12;
      const savings = Math.round(((plan.price.monthly - yearlyMonthly) / plan.price.monthly) * 100);
      return savings;
    }
    return 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Choose Your Perfect Plan
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Unlock powerful customer success features tailored to your business needs
        </p>
        
        {/* Billing Toggle */}
        <div className="inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              billingCycle === 'monthly'
                ? 'bg-white dark:bg-gray-700 text-primary-600 shadow'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all relative ${
              billingCycle === 'yearly'
                ? 'bg-white dark:bg-gray-700 text-primary-600 shadow'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            Yearly
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1 py-0.5 rounded">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {Object.entries(plans).map(([planId, plan]) => {
          const isSelected = selectedPlan === planId;
          const isCurrent = currentPlan === planId;
          const price = billingCycle === 'yearly' ? plan.price.yearly / 12 : plan.price.monthly;
          const savings = getSavings(plan);

          return (
            <div
              key={planId}
              className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                isSelected
                  ? 'border-primary-500 shadow-xl'
                  : isCurrent
                  ? 'border-green-500'
                  : 'border-gray-200 dark:border-gray-700'
              } ${plan.popular ? 'ring-2 ring-primary-500 ring-opacity-50' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Current Plan Badge */}
              {isCurrent && (
                <div className="absolute -top-3 right-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Current Plan
                  </span>
                </div>
              )}

              <div className="p-6">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${plan.gradient} mb-4`}>
                    <plan.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{plan.description}</p>
                </div>

                {/* Pricing */}
                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      ${price.toFixed(0)}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-1">
                      /month
                    </span>
                  </div>
                  {billingCycle === 'yearly' && plan.price.monthly > 0 && (
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span className="line-through">${plan.price.monthly}/month</span>
                      <span className="text-green-600 ml-2">Save {savings}%</span>
                    </div>
                  )}
                  {billingCycle === 'yearly' && plan.price.yearly > 0 && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Billed annually (${plan.price.yearly}/year)
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600 dark:text-gray-300 ml-3">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Limitations */}
                {plan.limitations.length > 0 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Limitations:</p>
                    <div className="space-y-2">
                      {plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-start">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-xs text-gray-500 dark:text-gray-400 ml-3">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA Button */}
                <button
                  onClick={() => handlePlanSelect(planId)}
                  disabled={isCurrent}
                  className={`w-full py-3 px-4 rounded-lg font-medium text-sm transition-all duration-200 transform hover:scale-105 ${
                    isCurrent
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                      : isSelected
                      ? `bg-gradient-to-r ${plan.gradient} text-white shadow-lg`
                      : planId === 'free'
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      : 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40 border border-primary-200 dark:border-primary-700'
                  }`}
                >
                  {isCurrent
                    ? 'Current Plan'
                    : isSelected
                    ? 'Selected'
                    : planId === 'free'
                    ? 'Get Started Free'
                    : `Upgrade to ${plan.name}`
                  }
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
          Not sure which plan is right for you?
        </h3>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors">
            Compare all features →
          </button>
          <span className="text-gray-400">•</span>
          <button className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors">
            Talk to our team
          </button>
          <span className="text-gray-400">•</span>
          <button className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors">
            Start free trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionSelector;
