
import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase, supabaseHelpers } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session?.user) {
        setUser(session.user)
        await loadUserProfile(session.user.id)
      }
      
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user)
          await loadUserProfile(session.user.id)
        } else {
          setUser(null)
          setUserProfile(null)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const loadUserProfile = async (userId) => {
    try {
      const profile = await supabaseHelpers.getUserProfile(userId)
      setUserProfile(profile)
    } catch (err) {
      console.error('Error loading user profile:', err)
      setError(err.message)
    }
  }

  const signUp = async (email, password, metadata = {}) => {
    setError(null)
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      })

      if (error) throw error
      return { user: data.user, session: data.session }
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const signIn = async (email, password) => {
    setError(null)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error
      return { user: data.user, session: data.session }
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const signInWithGoogle = async () => {
    setError(null)
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      })

      if (error) throw error
      return data
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const signInWithBiometric = async () => {
    setError(null)
    try {
      if (!window.navigator.credentials || !window.PublicKeyCredential) {
        throw new Error('Biometric authentication not supported')
      }

      const credential = await navigator.credentials.get({
        publicKey: {
          challenge: new Uint8Array(32),
          allowCredentials: [],
          timeout: 60000,
          userVerification: 'required'
        }
      })

      if (!credential) {
        throw new Error('Biometric authentication failed')
      }

      // Mock implementation - in production, verify with backend
      const mockUser = {
        id: 'biometric_user_123',
        email: 'biometric@example.com',
        biometric_id: credential.id
      }

      return mockUser
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const setupBiometric = async () => {
    setError(null)
    try {
      if (!window.navigator.credentials || !window.PublicKeyCredential) {
        throw new Error('Biometric authentication not supported')
      }

      const credential = await navigator.credentials.create({
        publicKey: {
          challenge: new Uint8Array(32),
          rp: { name: '1FLOW.CSM' },
          user: {
            id: new TextEncoder().encode(user.id),
            name: user.email,
            displayName: user.email
          },
          pubKeyCredParams: [{ alg: -7, type: 'public-key' }],
          timeout: 60000,
          attestation: 'direct'
        }
      })

      if (!credential) {
        throw new Error('Failed to setup biometric authentication')
      }

      // Store biometric credential with user profile
      await updateProfile({ biometric_id: credential.id })
      return credential
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const enable2FA = async () => {
    setError(null)
    try {
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: 'totp'
      })

      if (error) throw error
      return data
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const verify2FA = async (token, challengeId) => {
    setError(null)
    try {
      const { data, error } = await supabase.auth.mfa.verify({
        factorId: challengeId,
        challengeId,
        code: token
      })

      if (error) throw error
      return data
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      setError(error.message)
      throw error
    }
  }

  const resetPassword = async (email) => {
    setError(null)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      })

      if (error) throw error
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const updateProfile = async (updates) => {
    setError(null)
    try {
      const { data, error } = await supabase.auth.updateUser(updates)
      if (error) throw error
      
      await loadUserProfile(user.id)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const value = {
    user,
    userProfile,
    loading,
    error,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithBiometric,
    setupBiometric,
    enable2FA,
    verify2FA,
    signOut,
    resetPassword,
    updateProfile,
    refreshProfile: () => loadUserProfile(user?.id)
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
