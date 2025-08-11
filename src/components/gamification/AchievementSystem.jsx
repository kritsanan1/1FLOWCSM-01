
import React, { useState, useEffect } from 'react';
import { TrophyIcon, StarIcon, FireIcon, TargetIcon, UsersIcon } from '@heroicons/react/24/outline';
import { TrophyIcon as TrophySolidIcon, StarIcon as StarSolidIcon, FireIcon as FireSolidIcon } from '@heroicons/react/24/solid';

const AchievementSystem = ({ userId, userStats, onAchievementUnlocked }) => {
  const [achievements, setAchievements] = useState([]);
  const [userPoints, setUserPoints] = useState(0);
  const [userLevel, setUserLevel] = useState(1);
  const [nextLevelPoints, setNextLevelPoints] = useState(100);
  const [recentAchievements, setRecentAchievements] = useState([]);

  // Define achievements
  const achievementDefinitions = [
    {
      id: 'first_login',
      title: 'Welcome Aboard',
      description: 'Complete your first login',
      icon: StarIcon,
      iconSolid: StarSolidIcon,
      points: 10,
      category: 'Getting Started',
      rarity: 'common',
      requirements: { logins: 1 }
    },
    {
      id: 'customer_health_master',
      title: 'Health Score Hero',
      description: 'Monitor 10+ customer health scores',
      icon: TargetIcon,
      iconSolid: TargetIcon,
      points: 50,
      category: 'Customer Success',
      rarity: 'uncommon',
      requirements: { healthScoreViews: 10 }
    },
    {
      id: 'social_media_ninja',
      title: 'Social Media Ninja',
      description: 'Create 25 social media posts',
      icon: FireIcon,
      iconSolid: FireSolidIcon,
      points: 100,
      category: 'Social Media',
      rarity: 'rare',
      requirements: { socialPosts: 25 }
    },
    {
      id: 'engagement_champion',
      title: 'Engagement Champion',
      description: 'Achieve 90%+ engagement rate for a month',
      icon: TrophyIcon,
      iconSolid: TrophySolidIcon,
      points: 200,
      category: 'Performance',
      rarity: 'legendary',
      requirements: { monthlyEngagementRate: 90 }
    },
    {
      id: 'team_player',
      title: 'Team Player',
      description: 'Collaborate with 5+ team members',
      icon: UsersIcon,
      iconSolid: UsersIcon,
      points: 75,
      category: 'Collaboration',
      rarity: 'uncommon',
      requirements: { teamCollaborations: 5 }
    },
    {
      id: 'consistency_king',
      title: 'Consistency King',
      description: 'Log in for 30 consecutive days',
      icon: FireIcon,
      iconSolid: FireSolidIcon,
      points: 150,
      category: 'Engagement',
      rarity: 'rare',
      requirements: { consecutiveLogins: 30 }
    }
  ];

  useEffect(() => {
    calculateAchievements();
    calculateLevel();
  }, [userStats]);

  const calculateAchievements = () => {
    const earned = [];
    const currentStats = userStats || {};

    achievementDefinitions.forEach(achievement => {
      const isEarned = checkRequirements(achievement.requirements, currentStats);
      earned.push({
        ...achievement,
        earned: isEarned,
        earnedAt: isEarned ? new Date() : null
      });
    });

    setAchievements(earned);

    // Check for newly earned achievements
    const newAchievements = earned.filter(a => 
      a.earned && !achievements.find(prev => prev.id === a.id && prev.earned)
    );

    if (newAchievements.length > 0) {
      setRecentAchievements(prev => [...newAchievements, ...prev.slice(0, 4)]);
      newAchievements.forEach(achievement => {
        if (onAchievementUnlocked) {
          onAchievementUnlocked(achievement);
        }
      });
    }

    // Calculate total points
    const totalPoints = earned.filter(a => a.earned).reduce((sum, a) => sum + a.points, 0);
    setUserPoints(totalPoints);
  };

  const checkRequirements = (requirements, stats) => {
    return Object.entries(requirements).every(([key, value]) => {
      return (stats[key] || 0) >= value;
    });
  };

  const calculateLevel = () => {
    // Level calculation: 100 points per level, increasing by 50 each level
    let level = 1;
    let pointsNeeded = 100;
    let totalPointsForLevel = 0;

    while (userPoints >= totalPointsForLevel + pointsNeeded) {
      totalPointsForLevel += pointsNeeded;
      level++;
      pointsNeeded += 50;
    }

    setUserLevel(level);
    setNextLevelPoints(totalPointsForLevel + pointsNeeded - userPoints);
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
      case 'uncommon': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'rare': return 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300';
      case 'legendary': return 'text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getProgressWidth = () => {
    const pointsInCurrentLevel = userPoints - (userLevel - 1) * 100 - Math.max(0, (userLevel - 1) * 50);
    const pointsNeededForCurrentLevel = 100 + (userLevel - 1) * 50;
    return Math.min((pointsInCurrentLevel / pointsNeededForCurrentLevel) * 100, 100);
  };

  const earnedCount = achievements.filter(a => a.earned).length;
  const totalCount = achievements.length;

  return (
    <div className="space-y-6">
      {/* User Level and Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Level {userLevel}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {userPoints} total points
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">
              {nextLevelPoints}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              points to next level
            </div>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${getProgressWidth()}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          {Math.round(getProgressWidth())}% to Level {userLevel + 1}
        </div>
      </div>

      {/* Recent Achievements */}
      {recentAchievements.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🎉 Recent Achievements
          </h3>
          <div className="space-y-2">
            {recentAchievements.slice(0, 3).map((achievement) => (
              <div
                key={achievement.id}
                className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 animate-fade-in"
              >
                <achievement.iconSolid className="w-8 h-8 text-yellow-500 mr-3" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    +{achievement.points} points
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievement Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Achievements ({earnedCount}/{totalCount})
          </h3>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {Math.round((earnedCount / totalCount) * 100)}% Complete
          </div>
        </div>

        {/* Achievement Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievementDefinitions.map((achievement) => {
            const userAchievement = achievements.find(a => a.id === achievement.id);
            const isEarned = userAchievement?.earned || false;
            const IconComponent = isEarned ? achievement.iconSolid : achievement.icon;

            return (
              <div
                key={achievement.id}
                className={`relative p-4 rounded-lg border transition-all duration-200 ${
                  isEarned
                    ? 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-750'
                } hover:shadow-md`}
              >
                {isEarned && (
                  <div className="absolute -top-2 -right-2">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <StarSolidIcon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                <div className="flex items-start mb-3">
                  <IconComponent 
                    className={`w-8 h-8 mr-3 ${
                      isEarned 
                        ? 'text-yellow-600 dark:text-yellow-400' 
                        : 'text-gray-400 dark:text-gray-500'
                    }`} 
                  />
                  <div className="flex-1">
                    <h4 className={`font-medium ${
                      isEarned 
                        ? 'text-gray-900 dark:text-white' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {achievement.title}
                    </h4>
                    <p className={`text-xs ${
                      isEarned 
                        ? 'text-gray-600 dark:text-gray-300' 
                        : 'text-gray-400 dark:text-gray-500'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                    {achievement.rarity}
                  </span>
                  <div className={`text-sm font-medium ${
                    isEarned 
                      ? 'text-primary-600 dark:text-primary-400' 
                      : 'text-gray-400 dark:text-gray-500'
                  }`}>
                    {achievement.points} pts
                  </div>
                </div>

                {/* Progress indicator for partially completed achievements */}
                {!isEarned && (
                  <div className="mt-2">
                    {Object.entries(achievement.requirements).map(([key, required]) => {
                      const current = userStats?.[key] || 0;
                      const progress = Math.min((current / required) * 100, 100);
                      
                      return (
                        <div key={key} className="mt-1">
                          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                            <span>Progress</span>
                            <span>{current}/{required}</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1 mt-1">
                            <div
                              className="bg-primary-500 h-1 rounded-full"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AchievementSystem;
