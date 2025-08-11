
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database helper functions
export const supabaseHelpers = {
  // User profile operations
  async getUserProfile(userId) {
    const { data, error } = await supabase
      .from('user_accounts')
      .select(`
        *,
        subscriptions (
          id,
          tier,
          price,
          features,
          limits,
          created_at
        )
      `)
      .eq('id', userId)
      .single()
    
    if (error) throw error
    return data
  },

  // Subscription operations
  async getSubscriptionTiers() {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .order('price')
    
    if (error) throw error
    return data
  },

  async updateUserSubscription(userId, subscriptionId) {
    const { data, error } = await supabase
      .from('user_accounts')
      .update({ subscription_id: subscriptionId })
      .eq('id', userId)
      .select()
    
    if (error) throw error
    return data
  },

  // Usage analytics
  async trackFeatureUsage(userId, featureId) {
    const { data, error } = await supabase
      .from('usage_analytics')
      .insert({
        user_id: userId,
        feature_id: featureId,
        usage_count: 1,
        timestamp: new Date().toISOString()
      })
    
    if (error) throw error
    return data
  },

  async getUserAnalytics(userId, days = 30) {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    
    const { data, error } = await supabase
      .from('usage_analytics')
      .select(`
        *,
        features (
          name,
          description
        )
      `)
      .eq('user_id', userId)
      .gte('timestamp', startDate.toISOString())
      .order('timestamp', { ascending: false })
    
    if (error) throw error
    return data
  }
}
