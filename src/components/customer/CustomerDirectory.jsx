
import React, { useState, useEffect } from 'react';
import { 
  UsersIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronDownIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const CustomerDirectory = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    filterAndSortCustomers();
  }, [customers, searchTerm, sortBy, filterBy]);

  const loadCustomers = async () => {
    try {
      // Mock customer data - replace with actual API calls
      const mockCustomers = [
        {
          id: 1,
          name: 'Acme Corporation',
          contact: 'john.doe@acme.com',
          healthScore: 92,
          revenue: 15000,
          industry: 'Technology',
          tier: 'Enterprise',
          lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000),
          riskLevel: 'low',
          expansionOpportunity: 'high',
          contractEnd: new Date('2024-12-31'),
          csm: 'Sarah Johnson',
          status: 'active'
        },
        {
          id: 2,
          name: 'TechStart Inc',
          contact: 'jane.smith@techstart.com',
          healthScore: 87,
          revenue: 12000,
          industry: 'Software',
          tier: 'Mid-Market',
          lastActivity: new Date(Date.now() - 24 * 60 * 60 * 1000),
          riskLevel: 'low',
          expansionOpportunity: 'medium',
          contractEnd: new Date('2024-08-15'),
          csm: 'Mike Chen',
          status: 'active'
        },
        {
          id: 3,
          name: 'Global Solutions',
          contact: 'bob.wilson@global.com',
          healthScore: 84,
          revenue: 8500,
          industry: 'Consulting',
          tier: 'Mid-Market',
          lastActivity: new Date(Date.now() - 3 * 60 * 60 * 1000),
          riskLevel: 'medium',
          expansionOpportunity: 'low',
          contractEnd: new Date('2024-10-20'),
          csm: 'Lisa Zhang',
          status: 'active'
        },
        {
          id: 4,
          name: 'Innovation Labs',
          contact: 'alice.brown@innovation.com',
          healthScore: 65,
          revenue: 6200,
          industry: 'Research',
          tier: 'SMB',
          lastActivity: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          riskLevel: 'high',
          expansionOpportunity: 'low',
          contractEnd: new Date('2024-06-30'),
          csm: 'David Kim',
          status: 'at_risk'
        },
        {
          id: 5,
          name: 'StartupXYZ',
          contact: 'charlie.davis@startup.com',
          healthScore: 58,
          revenue: 3800,
          industry: 'SaaS',
          tier: 'SMB',
          lastActivity: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          riskLevel: 'high',
          expansionOpportunity: 'low',
          contractEnd: new Date('2024-05-15'),
          csm: 'Emma Wilson',
          status: 'churn_risk'
        }
      ];

      setCustomers(mockCustomers);
    } catch (error) {
      console.error('Failed to load customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortCustomers = () => {
    let filtered = customers.filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           customer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           customer.industry.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = filterBy === 'all' || 
                           (filterBy === 'high_risk' && customer.riskLevel === 'high') ||
                           (filterBy === 'expansion' && customer.expansionOpportunity === 'high') ||
                           (filterBy === 'enterprise' && customer.tier === 'Enterprise') ||
                           (filterBy === 'churn_risk' && customer.status === 'churn_risk');

      return matchesSearch && matchesFilter;
    });

    // Sort customers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'health_score':
          return b.healthScore - a.healthScore;
        case 'revenue':
          return b.revenue - a.revenue;
        case 'last_activity':
          return b.lastActivity - a.lastActivity;
        default:
          return 0;
      }
    });

    setFilteredCustomers(filtered);
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircleIcon className="w-4 h-4 text-green-500" />;
      case 'at_risk':
        return <ExclamationTriangleIcon className="w-4 h-4 text-yellow-500" />;
      case 'churn_risk':
        return <ExclamationTriangleIcon className="w-4 h-4 text-red-500" />;
      default:
        return <CheckCircleIcon className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-16"></div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-20"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <UsersIcon className="w-6 h-6 mr-2 text-primary-600" />
            Customer Directory
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and monitor all your customers
          </p>
        </div>
        <div className="mt-4 md:mt-0 text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none"
            >
              <option value="all">All Customers</option>
              <option value="high_risk">High Risk</option>
              <option value="expansion">Expansion Opportunities</option>
              <option value="enterprise">Enterprise</option>
              <option value="churn_risk">Churn Risk</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none"
            >
              <option value="name">Sort by Name</option>
              <option value="health_score">Sort by Health Score</option>
              <option value="revenue">Sort by Revenue</option>
              <option value="last_activity">Sort by Last Activity</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-2">
            <button className="px-3 py-2 bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300 rounded-md text-sm font-medium">
              List View
            </button>
            <button className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md text-sm font-medium">
              Card View
            </button>
          </div>
        </div>
      </div>

      {/* Customer List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Health Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  CSM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(customer.status)}
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {customer.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {customer.contact}
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500">
                          {customer.industry} • {customer.tier}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {customer.healthScore}%
                      </div>
                      <div className="ml-2 w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            customer.healthScore >= 80 ? 'bg-green-500' :
                            customer.healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${customer.healthScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      ${customer.revenue.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      MRR
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(customer.riskLevel)}`}>
                      {customer.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {formatTimeAgo(customer.lastActivity)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {customer.csm}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300 mr-3">
                      View
                    </button>
                    <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No customers found</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default CustomerDirectory;
