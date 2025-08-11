
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheckIcon,
  DocumentTextIcon,
  ClockIcon,
  UserIcon,
  TrashIcon,
  DownloadIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const SecurityCompliance = ({ userId }) => {
  const [auditLog, setAuditLog] = useState([]);
  const [dataExports, setDataExports] = useState([]);
  const [complianceStatus, setComplianceStatus] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSecurityData();
  }, [userId]);

  const loadSecurityData = async () => {
    try {
      // Mock data - replace with actual API calls
      const mockAuditLog = [
        {
          id: 1,
          action: 'Customer Data Access',
          user: 'john.doe@company.com',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          details: 'Viewed customer profile for Acme Corp',
          ipAddress: '192.168.1.100'
        },
        {
          id: 2,
          action: 'Data Export',
          user: 'jane.smith@company.com',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
          details: 'Exported customer interaction history',
          ipAddress: '192.168.1.101'
        },
        {
          id: 3,
          action: 'Customer Data Deletion',
          user: 'admin@company.com',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          details: 'Deleted customer data for GDPR request',
          ipAddress: '192.168.1.102'
        }
      ];

      const mockDataExports = [
        {
          id: 1,
          requestedBy: 'john.doe@company.com',
          requestDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          status: 'completed',
          downloadUrl: '#',
          expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
        },
        {
          id: 2,
          requestedBy: 'jane.smith@company.com',
          requestDate: new Date(Date.now() - 1 * 60 * 60 * 1000),
          status: 'processing',
          downloadUrl: null,
          expiryDate: null
        }
      ];

      const mockComplianceStatus = {
        gdprCompliant: true,
        ccpaCompliant: true,
        lastAudit: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        dataRetentionPolicy: '2 years',
        encryptionLevel: 'AES-256'
      };

      setAuditLog(mockAuditLog);
      setDataExports(mockDataExports);
      setComplianceStatus(mockComplianceStatus);
    } catch (error) {
      console.error('Failed to load security data:', error);
    } finally {
      setLoading(false);
    }
  };

  const requestDataExport = async (customerId) => {
    try {
      // Mock API call
      const newExport = {
        id: Date.now(),
        requestedBy: 'current.user@company.com',
        requestDate: new Date(),
        status: 'processing',
        downloadUrl: null,
        expiryDate: null
      };
      setDataExports(prev => [newExport, ...prev]);
      alert('Data export request submitted. You will be notified when ready.');
    } catch (error) {
      console.error('Failed to request data export:', error);
    }
  };

  const deleteCustomerData = async (customerId) => {
    if (!confirm('Are you sure you want to delete all customer data? This action cannot be undone.')) {
      return;
    }

    try {
      // Mock API call
      alert('Customer data deletion request submitted for processing.');
    } catch (error) {
      console.error('Failed to delete customer data:', error);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-32"></div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-16"></div>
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
          <ShieldCheckIcon className="w-6 h-6 mr-2 text-primary-600" />
          Security & Compliance
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage data privacy and security compliance
        </p>
      </div>

      {/* Compliance Status */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Compliance Status
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center ${
              complianceStatus.gdprCompliant ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}>
              <ShieldCheckIcon className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">GDPR</p>
            <p className={`text-xs ${complianceStatus.gdprCompliant ? 'text-green-600' : 'text-red-600'}`}>
              {complianceStatus.gdprCompliant ? 'Compliant' : 'Non-compliant'}
            </p>
          </div>
          <div className="text-center">
            <div className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center ${
              complianceStatus.ccpaCompliant ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}>
              <DocumentTextIcon className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">CCPA</p>
            <p className={`text-xs ${complianceStatus.ccpaCompliant ? 'text-green-600' : 'text-red-600'}`}>
              {complianceStatus.ccpaCompliant ? 'Compliant' : 'Non-compliant'}
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <ClockIcon className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Retention</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">{complianceStatus.dataRetentionPolicy}</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
              <ShieldCheckIcon className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Encryption</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">{complianceStatus.encryptionLevel}</p>
          </div>
        </div>
      </div>

      {/* Data Management Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Data Management
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => requestDataExport('customer_id')}
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors"
          >
            <DownloadIcon className="w-6 h-6 text-gray-400 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900 dark:text-white">Export Customer Data</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Download customer data for GDPR requests</p>
            </div>
          </button>
          <button
            onClick={() => deleteCustomerData('customer_id')}
            className="flex items-center justify-center p-4 border-2 border-dashed border-red-300 dark:border-red-600 rounded-lg hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            <TrashIcon className="w-6 h-6 text-red-400 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900 dark:text-white">Delete Customer Data</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Permanently remove customer data</p>
            </div>
          </button>
        </div>
      </div>

      {/* Data Export Requests */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Data Export Requests
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {dataExports.map((exportReq) => (
              <div key={exportReq.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Requested by {exportReq.requestedBy}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formatDate(exportReq.requestDate)}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    exportReq.status === 'completed' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {exportReq.status}
                  </span>
                  {exportReq.downloadUrl && (
                    <a
                      href={exportReq.downloadUrl}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      Download
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Security Audit Log
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {auditLog.map((entry) => (
              <div key={entry.id} className="flex items-start p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <UserIcon className="w-5 h-5 text-gray-400 mt-1 mr-3" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {entry.action}
                    </h4>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(entry.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {entry.details}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <span>User: {entry.user}</span>
                    <span className="mx-2">•</span>
                    <span>IP: {entry.ipAddress}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityCompliance;
