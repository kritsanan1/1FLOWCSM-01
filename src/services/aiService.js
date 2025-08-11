
// AI Service for Customer Success Management
class AIService {
  constructor() {
    this.geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
  }

  async generateCustomerHealthScore(customerData) {
    try {
      const prompt = `
        Analyze customer data and provide a health score (0-100) with actionable insights:
        
        Customer Data:
        - Usage patterns: ${JSON.stringify(customerData.usage)}
        - Support tickets: ${customerData.supportTickets || 0}
        - Communication frequency: ${customerData.communicationFreq || 'low'}
        - Feature adoption: ${customerData.featureAdoption || 0}%
        - Login frequency: ${customerData.loginFreq || 'weekly'}
        
        Provide response in JSON format:
        {
          "healthScore": number,
          "riskLevel": "low|medium|high",
          "insights": ["insight1", "insight2"],
          "recommendations": ["action1", "action2"],
          "churnRisk": number,
          "expansionOpportunity": number
        }
      `;

      const response = await fetch(`${this.baseUrl}?key=${this.geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3 }
        })
      });

      const result = await response.json();
      const aiResponse = result.candidates[0].content.parts[0].text;
      
      // Extract JSON from AI response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : this.getFallbackHealthScore(customerData);
    } catch (error) {
      console.error('AI Health Score Error:', error);
      return this.getFallbackHealthScore(customerData);
    }
  }

  getFallbackHealthScore(customerData) {
    // Fallback calculation if AI fails
    let score = 50;
    if (customerData.usage?.daily > 10) score += 20;
    if (customerData.supportTickets < 2) score += 15;
    if (customerData.featureAdoption > 60) score += 15;
    
    return {
      healthScore: Math.min(100, score),
      riskLevel: score > 75 ? 'low' : score > 50 ? 'medium' : 'high',
      insights: ['Automated analysis available'],
      recommendations: ['Monitor usage patterns'],
      churnRisk: 100 - score,
      expansionOpportunity: Math.max(0, score - 70)
    };
  }

  async generatePersonalizedOnboarding(userProfile) {
    const prompt = `
      Create a personalized onboarding path for:
      Industry: ${userProfile.industry || 'general'}
      Company size: ${userProfile.companySize || 'small'}
      Role: ${userProfile.role || 'user'}
      Goals: ${userProfile.goals || 'productivity'}
      
      Return JSON with steps, estimated time, and priority features:
      {
        "onboardingPath": [
          {
            "step": "Step name",
            "description": "What to do",
            "estimatedTime": "5 minutes",
            "priority": "high|medium|low",
            "features": ["feature1", "feature2"]
          }
        ],
        "totalTime": "30 minutes",
        "keyMilestones": ["milestone1", "milestone2"]
      }
    `;

    try {
      const response = await fetch(`${this.baseUrl}?key=${this.geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7 }
        })
      });

      const result = await response.json();
      const aiResponse = result.candidates[0].content.parts[0].text;
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : this.getFallbackOnboarding();
    } catch (error) {
      console.error('AI Onboarding Error:', error);
      return this.getFallbackOnboarding();
    }
  }

  getFallbackOnboarding() {
    return {
      onboardingPath: [
        {
          step: "Account Setup",
          description: "Complete your profile and preferences",
          estimatedTime: "5 minutes",
          priority: "high",
          features: ["profile", "preferences"]
        },
        {
          step: "Core Features Tour",
          description: "Learn essential features for your workflow",
          estimatedTime: "10 minutes",
          priority: "high",
          features: ["dashboard", "analytics"]
        }
      ],
      totalTime: "15 minutes",
      keyMilestones: ["Profile Complete", "First Analytics View"]
    };
  }

  async analyzeSentiment(text) {
    const prompt = `
      Analyze the sentiment of this customer communication:
      "${text}"
      
      Return JSON:
      {
        "sentiment": "positive|neutral|negative",
        "confidence": number,
        "emotionalTone": "friendly|frustrated|excited|concerned",
        "urgency": "low|medium|high",
        "topics": ["topic1", "topic2"]
      }
    `;

    try {
      const response = await fetch(`${this.baseUrl}?key=${this.geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const result = await response.json();
      const aiResponse = result.candidates[0].content.parts[0].text;
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : {
        sentiment: 'neutral',
        confidence: 0.5,
        emotionalTone: 'neutral',
        urgency: 'medium',
        topics: ['general']
      };
    } catch (error) {
      console.error('Sentiment Analysis Error:', error);
      return { sentiment: 'neutral', confidence: 0.5, emotionalTone: 'neutral', urgency: 'medium', topics: ['general'] };
    }
  }

  async generateUpgradeRecommendations({ behaviorProfile, currentSubscription, availableTiers }) {
    const prompt = `
      Analyze user behavior and recommend subscription upgrades:
      
      Current Subscription: ${currentSubscription.tierId}
      Engagement Score: ${behaviorProfile.engagementScore}/100
      Daily Usage: ${behaviorProfile.dailyAverage} actions/day
      Feature Preferences: ${behaviorProfile.featurePreferences.slice(0, 3).map(f => f.feature).join(', ')}
      Churn Risk: ${behaviorProfile.churnRisk.level}
      
      Available Tiers: ${availableTiers.map(t => `${t.name} ($${t.price})`).join(', ')}
      
      Generate personalized upgrade recommendations in JSON format:
      {
        "recommendations": [
          {
            "tier": "tier_id",
            "confidence": number,
            "reasoning": "why this upgrade makes sense",
            "benefits": ["benefit1", "benefit2"],
            "urgency": "low|medium|high",
            "timing": "when to present this offer"
          }
        ],
        "messaging": {
          "primary": "main message to user",
          "secondary": "supporting message",
          "cta": "call to action text"
        }
      }
    `;

    try {
      const response = await fetch(`${this.baseUrl}?key=${this.geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4 }
        })
      });

      const result = await response.json();
      const aiResponse = result.candidates[0].content.parts[0].text;
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      
      return jsonMatch ? JSON.parse(jsonMatch[0]) : this.getFallbackRecommendations(behaviorProfile, currentSubscription);
    } catch (error) {
      console.error('AI Upgrade Recommendations Error:', error);
      return this.getFallbackRecommendations(behaviorProfile, currentSubscription);
    }
  }

  getFallbackRecommendations(behaviorProfile, currentSubscription) {
    const recommendations = [];
    
    if (currentSubscription.tierId === 'starter' && behaviorProfile.engagementScore > 60) {
      recommendations.push({
        tier: 'professional',
        confidence: 0.8,
        reasoning: 'High engagement indicates readiness for advanced features',
        benefits: ['Advanced AI insights', 'Predictive analytics', 'Priority support'],
        urgency: 'medium',
        timing: 'present_immediately'
      });
    }
    
    return {
      recommendations,
      messaging: {
        primary: 'Upgrade to unlock powerful features',
        secondary: 'Based on your usage patterns, you\'re ready for the next level',
        cta: 'Upgrade Now'
      }
    };
  }
}

export const aiService = new AIService();
export default aiService;
