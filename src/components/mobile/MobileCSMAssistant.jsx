
import React, { useState, useEffect } from 'react';
import { 
  BellIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon,
  TrendingUpIcon,
  UserIcon,
  MicrophoneIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline';

const MobileCSMAssistant = ({ userId }) => {
  const [notifications, setNotifications] = useState([]);
  const [quickActions, setQuickActions] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [voiceInput, setVoiceInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMobileData();
  }, [userId]);

  const loadMobileData = async () => {
    try {
      // Mock mobile data - replace with actual API calls
      const mockNotifications = [
        {
          id: 1,
          type: 'critical',
          title: 'Health Score Alert',
          message: 'Acme Corp health score dropped to 65%',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          action: 'view_customer'
        },
        {
          id: 2,
          type: 'opportunity',
          title: 'Expansion Opportunity',
          message: 'TechStart Inc showing high engagement',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          action: 'schedule_call'
        },
        {
          id: 3,
          type: 'task',
          title: 'Upcoming QBR',
          message: 'Quarterly review with Global Solutions tomorrow',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
          action: 'view_calendar'
        }
      ];

      const mockQuickActions = [
        { id: 1, title: 'Log Customer Interaction', icon: ChatBubbleLeftRightIcon, action: 'log_interaction' },
        { id: 2, title: 'Check Health Scores', icon: TrendingUpIcon, action: 'view_health' },
        { id: 3, title: 'View Today\'s Tasks', icon: ExclamationTriangleIcon, action: 'view_tasks' },
        { id: 4, title: 'Customer Directory', icon: UserIcon, action: 'view_customers' }
      ];

      setNotifications(mockNotifications);
      setQuickActions(mockQuickActions);
    } catch (error) {
      console.error('Failed to load mobile data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVoiceInput(transcript);
      processVoiceCommand(transcript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const processVoiceCommand = (command) => {
    const lowerCommand = command.toLowerCase();
    let response = '';

    if (lowerCommand.includes('health score')) {
      response = 'Checking customer health scores... Average health score is 78%.';
    } else if (lowerCommand.includes('task') || lowerCommand.includes('todo')) {
      response = 'You have 3 tasks due today: QBR with Acme Corp, follow-up with TechStart, and renewal call with Global Solutions.';
    } else if (lowerCommand.includes('customer') || lowerCommand.includes('client')) {
      response = 'You manage 247 customers. 12 are at churn risk and 23 have expansion opportunities.';
    } else if (lowerCommand.includes('alert') || lowerCommand.includes('notification')) {
      response = 'You have 3 new alerts: 1 critical health score drop, 1 expansion opportunity, and 1 upcoming task.';
    } else {
      response = 'I heard: "' + command + '". Try asking about health scores, tasks, customers, or alerts.';
    }

    const newMessage = {
      id: Date.now(),
      type: 'assistant',
      content: response,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, {
      id: Date.now() - 1,
      type: 'user',
      content: command,
      timestamp: new Date()
    }, newMessage]);
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'log_interaction':
        alert('Opening interaction log...');
        break;
      case 'view_health':
        alert('Navigating to health scores...');
        break;
      case 'view_tasks':
        alert('Opening task list...');
        break;
      case 'view_customers':
        alert('Opening customer directory...');
        break;
      default:
        break;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'critical':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
      case 'opportunity':
        return <TrendingUpIcon className="w-5 h-5 text-green-500" />;
      case 'task':
        return <BellIcon className="w-5 h-5 text-blue-500" />;
      default:
        return <BellIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="p-4 space-y-4 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-16"></div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-12"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4">
        <h2 className="text-lg font-semibold">CSM Assistant</h2>
        <p className="text-primary-100 text-sm">Your mobile customer success hub</p>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-white mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleQuickAction(action.action)}
              className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <action.icon className="w-5 h-5 text-primary-600 mr-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {action.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Voice Assistant */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-white mb-3">Voice Assistant</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleVoiceInput}
            disabled={isListening}
            className={`flex-1 flex items-center justify-center p-3 rounded-lg transition-colors ${
              isListening 
                ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300' 
                : 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-900/40'
            }`}
          >
            <MicrophoneIcon className="w-5 h-5 mr-2" />
            {isListening ? 'Listening...' : 'Tap to speak'}
          </button>
        </div>
        {voiceInput && (
          <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700 rounded text-sm">
            Last input: "{voiceInput}"
          </div>
        )}
      </div>

      {/* Recent Chat */}
      {chatMessages.length > 0 && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 max-h-64 overflow-y-auto">
          <h3 className="font-medium text-gray-900 dark:text-white mb-3">Recent Conversation</h3>
          <div className="space-y-2">
            {chatMessages.slice(-4).map((message) => (
              <div
                key={message.id}
                className={`p-2 rounded-lg text-sm ${
                  message.type === 'user'
                    ? 'bg-primary-100 text-primary-900 dark:bg-primary-900/20 dark:text-primary-100 ml-4'
                    : 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100 mr-4'
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-gray-900 dark:text-white">Priority Alerts</h3>
          <span className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs px-2 py-1 rounded-full">
            {notifications.filter(n => n.type === 'critical').length}
          </span>
        </div>
        <div className="space-y-2">
          {notifications.slice(0, 5).map((notification) => (
            <div
              key={notification.id}
              className="flex items-start p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              {getNotificationIcon(notification.type)}
              <div className="ml-3 flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                    {notification.title}
                  </h4>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatTimeAgo(notification.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {notification.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileCSMAssistant;
