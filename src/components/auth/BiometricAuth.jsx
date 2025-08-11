
import React, { useState, useEffect } from 'react';
import { 
  FingerPrintIcon, 
  ShieldCheckIcon, 
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';

const BiometricAuth = ({ onSuccess, onError }) => {
  const { signInWithBiometric, setupBiometric, user } = useAuth();
  const [isSupported, setIsSupported] = useState(false);
  const [isSetup, setIsSetup] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkBiometricSupport();
    checkBiometricSetup();
  }, []);

  const checkBiometricSupport = async () => {
    if (window.navigator.credentials && window.PublicKeyCredential) {
      const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      setIsSupported(available);
    }
  };

  const checkBiometricSetup = () => {
    // Check if user has biometric setup
    setIsSetup(!!user?.biometric_id);
  };

  const handleBiometricAuth = async () => {
    setLoading(true);
    try {
      await signInWithBiometric();
      onSuccess?.();
    } catch (error) {
      onError?.(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSetupBiometric = async () => {
    setLoading(true);
    try {
      await setupBiometric();
      setIsSetup(true);
      onSuccess?.();
    } catch (error) {
      onError?.(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isSupported) {
    return (
      <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <ExclamationTriangleIcon className="w-5 h-5 text-gray-400 mr-3" />
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Biometric authentication not supported on this device
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!isSetup ? (
        <button
          onClick={handleSetupBiometric}
          disabled={loading}
          className="w-full flex items-center justify-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <ShieldCheckIcon className="w-5 h-5 mr-2 text-primary-600" />
          {loading ? 'Setting up...' : 'Setup Biometric Authentication'}
        </button>
      ) : (
        <button
          onClick={handleBiometricAuth}
          disabled={loading}
          className="w-full flex items-center justify-center p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
        >
          <FingerPrintIcon className="w-5 h-5 mr-2" />
          {loading ? 'Authenticating...' : 'Sign in with Biometric'}
        </button>
      )}
    </div>
  );
};

export default BiometricAuth;
