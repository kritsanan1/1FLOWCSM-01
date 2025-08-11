
import React, { useState, useEffect } from 'react';
import { 
  BoltIcon,
  PlusIcon,
  PlayIcon,
  PauseIcon,
  TrashIcon,
  CogIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const AutomationWorkflows = ({ userId }) => {
  const [workflows, setWorkflows] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newWorkflow, setNewWorkflow] = useState({
    name: '',
    trigger: '',
    conditions: [],
    actions: [],
    isActive: true
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkflows();
  }, [userId]);

  const loadWorkflows = async () => {
    try {
      // Mock workflows data - replace with actual API calls
      const mockWorkflows = [
        {
          id: 1,
          name: 'Low Health Score Alert',
          trigger: 'health_score_below',
          conditions: [
            { field: 'health_score', operator: 'less_than', value: 60 }
          ],
          actions: [
            { type: 'send_email', template: 'health_score_alert' },
            { type: 'create_task', assignee: 'csm_team' }
          ],
          isActive: true,
          triggered: 23,
          lastTriggered: new Date(Date.now() - 2 * 60 * 60 * 1000),
          success_rate: 95
        },
        {
          id: 2,
          name: 'Usage Spike Detection',
          trigger: 'usage_increase',
          conditions: [
            { field: 'daily_usage', operator: 'increase_by', value: 50 }
          ],
          actions: [
            { type: 'send_slack', channel: '#customer-success' },
            { type: 'update_health_score', modifier: '+10' }
          ],
          isActive: true,
          triggered: 12,
          lastTriggered: new Date(Date.now() - 5 * 60 * 60 * 1000),
          success_rate: 100
        },
        {
          id: 3,
          name: 'Social Media Mention Response',
          trigger: 'social_mention',
          conditions: [
            { field: 'sentiment', operator: 'equals', value: 'negative' }
          ],
          actions: [
            { type: 'notify_team', urgency: 'high' },
            { type: 'create_support_ticket', priority: 'high' }
          ],
          isActive: false,
          triggered: 8,
          lastTriggered: new Date(Date.now() - 24 * 60 * 60 * 1000),
          success_rate: 87
        }
      ];

      setWorkflows(mockWorkflows);
    } catch (error) {
      console.error('Failed to load workflows:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleWorkflow = async (workflowId) => {
    setWorkflows(prev => prev.map(workflow => 
      workflow.id === workflowId 
        ? { ...workflow, isActive: !workflow.isActive }
        : workflow
    ));
  };

  const deleteWorkflow = async (workflowId) => {
    if (window.confirm('Are you sure you want to delete this workflow?')) {
      setWorkflows(prev => prev.filter(workflow => workflow.id !== workflowId));
    }
  };

  const createWorkflow = async () => {
    const workflow = {
      id: Date.now(),
      ...newWorkflow,
      triggered: 0,
      lastTriggered: null,
      success_rate: 100
    };

    setWorkflows(prev => [...prev, workflow]);
    setNewWorkflow({
      name: '',
      trigger: '',
      conditions: [],
      actions: [],
      isActive: true
    });
    setShowCreateModal(false);
  };

  const triggerTypes = [
    { value: 'health_score_below', label: 'Health Score Below Threshold' },
    { value: 'usage_increase', label: 'Usage Spike Detected' },
    { value: 'social_mention', label: 'Social Media Mention' },
    { value: 'support_ticket', label: 'Support Ticket Created' },
    { value: 'login_absence', label: 'Login Absence' },
    { value: 'feature_adoption', label: 'Feature Adoption Change' }
  ];

  const actionTypes = [
    { value: 'send_email', label: 'Send Email' },
    { value: 'send_slack', label: 'Send Slack Message' },
    { value: 'create_task', label: 'Create Task' },
    { value: 'notify_team', label: 'Notify Team' },
    { value: 'update_health_score', label: 'Update Health Score' },
    { value: 'create_support_ticket', label: 'Create Support Ticket' }
  ];

  const formatTimeAgo = (date) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-16"></div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-24"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <BoltIcon className="w-6 h-6 mr-2 text-primary-600" />
            Automation Workflows
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Automate your customer success processes
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          Create Workflow
        </button>
      </div>

      {/* Workflows List */}
      <div className="space-y-4">
        {workflows.map((workflow) => (
          <div key={workflow.id} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${workflow.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {workflow.name}
                  </h3>
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                    {triggerTypes.find(t => t.value === workflow.trigger)?.label || workflow.trigger}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleWorkflow(workflow.id)}
                    className={`p-2 rounded-md ${
                      workflow.isActive 
                        ? 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20' 
                        : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20'
                    }`}
                  >
                    {workflow.isActive ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => deleteWorkflow(workflow.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Triggered</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {workflow.triggered}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Success Rate</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {workflow.success_rate}%
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Triggered</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formatTimeAgo(workflow.lastTriggered)}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</p>
                  <div className="flex items-center">
                    {workflow.isActive ? (
                      <>
                        <CheckCircleIcon className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600 dark:text-green-400">Active</span>
                      </>
                    ) : (
                      <>
                        <ExclamationTriangleIcon className="w-4 h-4 text-gray-500 mr-1" />
                        <span className="text-sm text-gray-500 dark:text-gray-400">Paused</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Conditions</h4>
                    <div className="space-y-1">
                      {workflow.conditions.map((condition, index) => (
                        <div key={index} className="text-sm text-gray-600 dark:text-gray-400">
                          {condition.field} {condition.operator} {condition.value}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Actions</h4>
                    <div className="space-y-1">
                      {workflow.actions.map((action, index) => (
                        <div key={index} className="text-sm text-gray-600 dark:text-gray-400">
                          {actionTypes.find(a => a.value === action.type)?.label || action.type}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Workflow Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl m-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Create New Workflow
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Workflow Name
                </label>
                <input
                  type="text"
                  value={newWorkflow.name}
                  onChange={(e) => setNewWorkflow({ ...newWorkflow, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter workflow name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Trigger
                </label>
                <select
                  value={newWorkflow.trigger}
                  onChange={(e) => setNewWorkflow({ ...newWorkflow, trigger: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select trigger</option>
                  {triggerTypes.map((trigger) => (
                    <option key={trigger.value} value={trigger.value}>
                      {trigger.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={createWorkflow}
                disabled={!newWorkflow.name || !newWorkflow.trigger}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
              >
                Create Workflow
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomationWorkflows;
