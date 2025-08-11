
import React, { useState, useEffect } from 'react';
import { CheckIcon, ClockIcon, StarIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import aiService from '../../services/aiService';

const SmartOnboarding = ({ userProfile, onStepComplete, onComplete }) => {
  const [onboardingData, setOnboardingData] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [stepInProgress, setStepInProgress] = useState(false);

  useEffect(() => {
    loadOnboardingPath();
  }, [userProfile]);

  const loadOnboardingPath = async () => {
    try {
      const path = await aiService.generatePersonalizedOnboarding(userProfile);
      setOnboardingData(path);
    } catch (error) {
      console.error('Failed to load onboarding path:', error);
      setOnboardingData(getFallbackOnboarding());
    } finally {
      setLoading(false);
    }
  };

  const getFallbackOnboarding = () => ({
    onboardingPath: [
      {
        step: "Welcome Setup",
        description: "Complete your profile and set your goals",
        estimatedTime: "3 minutes",
        priority: "high",
        features: ["profile", "goals"]
      },
      {
        step: "Dashboard Tour",
        description: "Learn about your new dashboard and key features",
        estimatedTime: "5 minutes",
        priority: "high",
        features: ["dashboard", "navigation"]
      },
      {
        step: "First Actions",
        description: "Set up your first customer success workflows",
        estimatedTime: "10 minutes",
        priority: "medium",
        features: ["workflows", "automation"]
      }
    ],
    totalTime: "18 minutes",
    keyMilestones: ["Profile Complete", "Dashboard Familiar", "First Workflow Created"]
  });

  const handleStepStart = async (stepIndex) => {
    setStepInProgress(true);
    setCurrentStep(stepIndex);
    
    // Simulate step completion - in real app, this would track actual user actions
    setTimeout(() => {
      handleStepComplete(stepIndex);
    }, 2000);
  };

  const handleStepComplete = (stepIndex) => {
    const newCompleted = new Set(completedSteps);
    newCompleted.add(stepIndex);
    setCompletedSteps(newCompleted);
    setStepInProgress(false);
    
    if (onStepComplete) {
      onStepComplete(onboardingData.onboardingPath[stepIndex]);
    }

    // Check if all steps completed
    if (newCompleted.size === onboardingData.onboardingPath.length) {
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 1000);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 animate-pulse">
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  const progressPercentage = (completedSteps.size / onboardingData.onboardingPath.length) * 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Your Personalized Onboarding
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Estimated time: {onboardingData.totalTime}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">
              {Math.round(progressPercentage)}%
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Complete</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-4">
          {onboardingData.onboardingPath.map((step, index) => {
            const isCompleted = completedSteps.has(index);
            const isCurrent = currentStep === index && stepInProgress;
            const isAvailable = index === 0 || completedSteps.has(index - 1);

            return (
              <div
                key={index}
                className={`border rounded-lg p-4 transition-all duration-200 ${
                  isCompleted
                    ? 'border-green-200 bg-green-50 dark:border-green-700 dark:bg-green-900/20'
                    : isCurrent
                    ? 'border-primary-200 bg-primary-50 dark:border-primary-700 dark:bg-primary-900/20'
                    : isAvailable
                    ? 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                    : 'border-gray-100 dark:border-gray-800 opacity-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex-shrink-0 mr-3">
                        {isCompleted ? (
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckIcon className="w-5 h-5 text-white" />
                          </div>
                        ) : isCurrent ? (
                          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                          </div>
                        ) : (
                          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                            isAvailable
                              ? 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400'
                              : 'border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500'
                          }`}>
                            <span className="text-sm font-medium">{index + 1}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {step.step}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 ml-11">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getPriorityColor(step.priority)}`}>
                        <StarIcon className="w-3 h-3 mr-1" />
                        {step.priority}
                      </span>
                      <span className="inline-flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <ClockIcon className="w-3 h-3 mr-1" />
                        {step.estimatedTime}
                      </span>
                    </div>
                    
                    {step.features && (
                      <div className="flex flex-wrap gap-1 mt-2 ml-11">
                        {step.features.map((feature, fIndex) => (
                          <span
                            key={fIndex}
                            className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-4">
                    {isCompleted ? (
                      <div className="text-green-600 dark:text-green-400 font-medium text-sm">
                        ✓ Done
                      </div>
                    ) : isCurrent ? (
                      <div className="text-primary-600 dark:text-primary-400 font-medium text-sm">
                        In Progress...
                      </div>
                    ) : isAvailable ? (
                      <button
                        onClick={() => handleStepStart(index)}
                        className="inline-flex items-center px-3 py-1 border border-primary-300 rounded-md text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 dark:border-primary-600 dark:text-primary-300 dark:bg-primary-900/50 dark:hover:bg-primary-900/70 transition-colors"
                      >
                        Start
                        <ArrowRightIcon className="w-3 h-3 ml-1" />
                      </button>
                    ) : (
                      <div className="text-gray-400 dark:text-gray-500 font-medium text-sm">
                        Locked
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Milestones */}
        {onboardingData.keyMilestones && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
              Key Milestones
            </h4>
            <div className="flex flex-wrap gap-2">
              {onboardingData.keyMilestones.map((milestone, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    completedSteps.has(index)
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                  }`}
                >
                  {completedSteps.has(index) && <CheckIcon className="w-3 h-3 mr-1" />}
                  {milestone}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartOnboarding;
