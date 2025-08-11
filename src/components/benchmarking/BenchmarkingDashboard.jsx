
import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon,
  TrophyIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  UsersIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const BenchmarkingDashboard = ({ userId, industry = 'technology' }) => {
  const [benchmarkData, setBenchmarkData] = useState({});
  const [industryMetrics, setIndustryMetrics] = useState({});
  const [competitorData, setCompetitorData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBenchmarkingData();
  }, [userId, industry]);

  const loadBenchmarkingData = async () => {
    try {
      // Mock benchmarking data - replace with actual API calls
      const mockBenchmarkData = {
        customerHealthScore: {
          current: 78,
          industryAverage: 72,
          topQuartile: 85,
          bottomQuartile: 58
        },
        churnRate: {
          current: 8.5,
          industryAverage: 12.3,
          topQuartile: 5.2,
          bottomQuartile: 18.7
        },
        nps: {
          current: 45,
          industryAverage: 31,
          topQuartile: 58,
          bottomQuartile: 12
        },
        expansionRevenue: {
          current: 125,
          industryAverage: 110,
          topQuartile: 145,
          bottomQuartile: 85
        },
        timeToValue: {
          current: 45,
          industryAverage: 62,
          topQuartile: 35,
          bottomQuartile: 89
        },
        featureAdoption: {
          current: 68,
          industryAverage: 55,
          topQuartile: 78,
          bottomQuartile: 32
        }
      };

      const mockIndustryMetrics = {
        totalCompanies: 1247,
        avgEmployees: 350,
        avgARR: 2.4, // Million
        commonChallenges: [
          'Customer onboarding complexity',
          'Feature adoption rates',
          'Renewal negotiations',
          'Product-market fit validation'
        ],
        bestPractices: [
          'Proactive health monitoring',
          'Automated onboarding flows',
          'Regular QBRs with stakeholders',
          'Data-driven expansion strategies'
        ]
      };

      const mockCompetitorData = [
        {
          id: 1,
          name: 'Industry Leader A',
          metrics: {
            churnRate: 5.2,
            nps: 58,
            timeToValue: 35,
            marketShare: 23.5
          }
        },
        {
          id: 2,
          name: 'Competitor B',
          metrics: {
            churnRate: 9.8,
            nps: 42,
            timeToValue: 52,
            marketShare: 18.2
          }
        },
        {
          id: 3,
          name: 'Emerging Player C',
          metrics: {
            churnRate: 15.3,
            nps: 28,
            timeToValue: 71,
            marketShare: 8.7
          }
        }
      ];

      setBenchmarkData(mockBenchmarkData);
      setIndustryMetrics(mockIndustryMetrics);
      setCompetitorData(mockCompetitorData);
    } catch (error) {
      console.error('Failed to load benchmarking data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPerformanceIndicator = (current, industryAverage, isInverted = false) => {
    const isAboveAverage = isInverted ? current < industryAverage : current > industryAverage;
    return isAboveAverage ? 'above' : 'below';
  };

  const getPerformanceColor = (performance) => {
    return performance === 'above' 
      ? 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200'
      : 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
  };

  const calculatePercentilRank = (current, topQuartile, bottomQuartile) => {
    const range = topQuartile - bottomQuartile;
    const position = current - bottomQuartile;
    return Math.round((position / range) * 100);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-32"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-32"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <ChartBarIcon className="w-6 h-6 mr-2 text-primary-600" />
          Industry Benchmarking
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Compare your performance against {industry} industry standards
        </p>
      </div>

      {/* Industry Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {industry.charAt(0).toUpperCase() + industry.slice(1)} Industry Overview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <UsersIcon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{industryMetrics.totalCompanies}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Companies Analyzed</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <TrendingUpIcon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{industryMetrics.avgEmployees}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Employees</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
              <ChartBarIcon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">${industryMetrics.avgARR}M</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg ARR</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
              <TrophyIcon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">Top 25%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your Rank</p>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(benchmarkData).map(([metric, data]) => {
          const isInverted = metric === 'churnRate' || metric === 'timeToValue';
          const performance = getPerformanceIndicator(data.current, data.industryAverage, isInverted);
          const percentile = calculatePercentilRank(data.current, data.topQuartile, data.bottomQuartile);
          
          return (
            <div key={metric} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white capitalize">
                  {metric.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor(performance)}`}>
                  {performance === 'above' ? 'Above Average' : 'Below Average'}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Your Score</span>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {data.current}{metric === 'churnRate' ? '%' : metric === 'timeToValue' ? ' days' : metric === 'expansionRevenue' ? '%' : ''}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Industry Avg</span>
                    <span className="text-gray-900 dark:text-white">{data.industryAverage}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Top 25%</span>
                    <span className="text-gray-900 dark:text-white">{data.topQuartile}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Bottom 25%</span>
                    <span className="text-gray-900 dark:text-white">{data.bottomQuartile}</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">Percentile Rank</span>
                    <span className="font-medium text-gray-900 dark:text-white">{percentile}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentile}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Competitor Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Competitive Landscape
          </h3>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Company</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900 dark:text-white">Churn Rate</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900 dark:text-white">NPS</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900 dark:text-white">Time to Value</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900 dark:text-white">Market Share</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-primary-50 dark:bg-primary-900/20">
                  <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">Your Company</td>
                  <td className="text-center py-3 px-4 text-gray-900 dark:text-white">{benchmarkData.churnRate?.current}%</td>
                  <td className="text-center py-3 px-4 text-gray-900 dark:text-white">{benchmarkData.nps?.current}</td>
                  <td className="text-center py-3 px-4 text-gray-900 dark:text-white">{benchmarkData.timeToValue?.current} days</td>
                  <td className="text-center py-3 px-4 text-gray-900 dark:text-white">-</td>
                </tr>
                {competitorData.map((competitor) => (
                  <tr key={competitor.id} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-3 px-4 text-gray-900 dark:text-white">{competitor.name}</td>
                    <td className="text-center py-3 px-4 text-gray-600 dark:text-gray-400">{competitor.metrics.churnRate}%</td>
                    <td className="text-center py-3 px-4 text-gray-600 dark:text-gray-400">{competitor.metrics.nps}</td>
                    <td className="text-center py-3 px-4 text-gray-600 dark:text-gray-400">{competitor.metrics.timeToValue} days</td>
                    <td className="text-center py-3 px-4 text-gray-600 dark:text-gray-400">{competitor.metrics.marketShare}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Common Industry Challenges
          </h3>
          <div className="space-y-3">
            {industryMetrics.commonChallenges?.map((challenge, index) => (
              <div key={index} className="flex items-start">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{challenge}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Industry Best Practices
          </h3>
          <div className="space-y-3">
            {industryMetrics.bestPractices?.map((practice, index) => (
              <div key={index} className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{practice}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenchmarkingDashboard;
