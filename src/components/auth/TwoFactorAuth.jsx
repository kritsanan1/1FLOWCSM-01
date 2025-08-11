
import React, { useState } from 'react';
import { QrCodeIcon, KeyIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';

const TwoFactorAuth = ({ onSuccess, onError }) => {
  const { enable2FA, verify2FA } = useAuth();
  const [step, setStep] = useState('setup'); // setup, verify, complete
  const [qrCode, setQrCode] = useState('');
  const [secret, setSecret] = useState('');
  const [token, setToken] = useState('');
  const [factorId, setFactorId] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEnable2FA = async () => {
    setLoading(true);
    try {
      const result = await enable2FA();
      setQrCode(result.totp.qr_code);
      setSecret(result.totp.secret);
      setFactorId(result.id);
      setStep('verify');
    } catch (error) {
      onError?.(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    if (token.length !== 6) return;

    setLoading(true);
    try {
      await verify2FA(token, factorId);
      setStep('complete');
      onSuccess?.();
    } catch (error) {
      onError?.(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'setup') {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <ShieldCheckIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Enable Two-Factor Authentication
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Add an extra layer of security to your account
          </p>
        </div>
        <button
          onClick={handleEnable2FA}
          disabled={loading}
          className="w-full btn btn-primary"
        >
          {loading ? 'Setting up...' : 'Setup 2FA'}
        </button>
      </div>
    );
  }

  if (step === 'verify') {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Scan QR Code
          </h3>
          {qrCode && (
            <div className="bg-white p-4 rounded-lg inline-block mb-4">
              <img src={qrCode} alt="2FA QR Code" className="w-48 h-48" />
            </div>
          )}
          <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg mb-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Manual setup key:
            </p>
            <code className="text-xs font-mono break-all">{secret}</code>
          </div>
        </div>

        <form onSubmit={handleVerify2FA} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Enter verification code from your authenticator app:
            </label>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="input text-center text-lg tracking-widest"
              placeholder="000000"
              maxLength="6"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading || token.length !== 6}
            className="w-full btn btn-primary"
          >
            {loading ? 'Verifying...' : 'Verify & Enable 2FA'}
          </button>
        </form>
      </div>
    );
  }

  if (step === 'complete') {
    return (
      <div className="text-center space-y-4">
        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto">
          <ShieldCheckIcon className="w-6 h-6 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          2FA Enabled Successfully!
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Your account is now protected with two-factor authentication.
        </p>
      </div>
    );
  }
};

export default TwoFactorAuth;
