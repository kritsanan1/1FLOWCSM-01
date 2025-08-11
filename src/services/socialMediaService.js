
// Social Media Management Service using Ayrshare
class SocialMediaService {
  constructor() {
    this.apiKey = import.meta.env.VITE_AYRSHARE_API_KEY;
    this.baseUrl = 'https://app.ayrshare.com/api';
  }

  async postToSocialMedia(postData) {
    try {
      const response = await fetch(`${this.baseUrl}/post`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          post: postData.message,
          platforms: postData.platforms || ['twitter', 'linkedin', 'facebook'],
          mediaUrls: postData.mediaUrls || [],
          scheduleDate: postData.scheduleDate || null,
          shortenLinks: true
        })
      });

      return await response.json();
    } catch (error) {
      console.error('Social Media Post Error:', error);
      return { success: false, error: error.message };
    }
  }

  async getSocialMediaAnalytics(dateRange = 30) {
    try {
      const response = await fetch(`${this.baseUrl}/analytics/post?lastDays=${dateRange}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });

      return await response.json();
    } catch (error) {
      console.error('Social Media Analytics Error:', error);
      return { posts: [], totalEngagement: 0 };
    }
  }

  async monitorMentions(keywords) {
    try {
      const response = await fetch(`${this.baseUrl}/analytics/mentions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          keywords: keywords,
          platforms: ['twitter', 'linkedin', 'facebook', 'instagram']
        })
      });

      return await response.json();
    } catch (error) {
      console.error('Social Media Monitoring Error:', error);
      return { mentions: [] };
    }
  }

  async scheduleCustomerSuccessContent(customerData) {
    const templates = [
      {
        type: 'milestone',
        message: `🎉 Congratulations to our customer ${customerData.companyName} for achieving ${customerData.milestone}! #CustomerSuccess`,
        platforms: ['linkedin', 'twitter']
      },
      {
        type: 'tip',
        message: `💡 Pro tip: ${customerData.tip} - helping customers like ${customerData.companyName} succeed! #CSMTips`,
        platforms: ['linkedin', 'twitter', 'facebook']
      },
      {
        type: 'testimonial',
        message: `"${customerData.testimonial}" - ${customerData.customerName} from ${customerData.companyName} 🌟 #Testimonial`,
        platforms: ['linkedin', 'facebook']
      }
    ];

    const template = templates.find(t => t.type === customerData.contentType) || templates[0];
    
    return await this.postToSocialMedia({
      message: template.message,
      platforms: template.platforms,
      scheduleDate: customerData.scheduleDate
    });
  }
}

export const socialMediaService = new SocialMediaService();
export default socialMediaService;
