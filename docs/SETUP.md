
# 1FLOW.CSM Setup Guide

## Project Overview
Customer Success Management platform with AI-powered insights, social media integration, and advanced analytics.

## Tech Stack
- **Frontend**: Vite + React + JavaScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Deployment**: Replit (with automatic GitHub sync)
- **APIs**: Ayrshare (social media), Gemini (AI), Stripe (payments)

## Development Environment Setup

### 1. Prerequisites ✅
- Replit account (already configured)
- Node.js 18+ (provided by Replit)
- Git (handled by Replit)

### 2. Project Structure ✅
```
src/
├── components/          # React components
│   ├── auth/           # Authentication forms
│   ├── dashboard/      # Main dashboard pages
│   ├── ai/            # AI-powered features
│   ├── analytics/     # Analytics and reporting
│   └── mobile/        # Mobile-optimized components
├── contexts/          # React contexts (Auth, etc.)
├── services/          # API service layers
├── lib/              # Utility libraries
└── index.jsx         # Application entry point
```

### 3. Environment Variables
Copy `.env.example` to `.env` and configure:

```env
# Required - Supabase
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional - External APIs
VITE_AYRSHARE_API_KEY=your_ayrshare_api_key
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Database Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy the URL and anon key to your `.env` file

### 2. Run Database Schema
1. Open Supabase SQL Editor
2. Copy and run the contents of `database/schema.sql`
3. Verify tables are created in the Table Editor

### 3. Configure Authentication
1. In Supabase Dashboard → Authentication → Settings
2. Enable Email authentication
3. Configure Google OAuth (optional):
   - Add Google provider
   - Set redirect URLs: `https://your-repl-name.your-username.repl.co/dashboard`
4. Enable Row Level Security (already done in schema)

## Development Workflow

### 1. Start Development Server
```bash
npm run dev
```
The app will be available at `https://your-repl-name.your-username.repl.co`

### 2. Key Development Files
- `src/lib/supabase.js` - Database client and helpers
- `src/contexts/AuthContext.jsx` - Authentication state management
- `src/services/` - External API integrations
- `src/components/dashboard/Dashboard.jsx` - Main application layout

### 3. Feature Development Guidelines
- All new features should include proper error handling
- Use TypeScript-style JSDoc comments for better IntelliSense
- Follow the existing component structure and naming conventions
- Test authentication flows with both email/password and Google OAuth
- Ensure mobile responsiveness using Tailwind CSS utilities

## Security Best Practices

### 1. Row Level Security (RLS)
- All tables have RLS enabled
- Users can only access their own data
- Subscription tiers and features are public read-only

### 2. API Key Management
- Never commit API keys to version control
- Use environment variables for all sensitive data
- Rotate keys regularly

### 3. Authentication
- JWT tokens are handled automatically by Supabase
- Session persistence is configured
- Email verification is recommended for production

## Deployment

### 1. Replit Deployment ✅
- Automatic deployment on every commit
- Environment variables configured in Replit Secrets
- Production build optimizations enabled

### 2. Custom Domain (Optional)
- Configure custom domain in Replit settings
- Update redirect URLs in Supabase and OAuth providers

## Monitoring & Analytics

### 1. Built-in Analytics
- User engagement tracking via `usage_analytics` table
- Subscription usage monitoring
- Customer health score tracking

### 2. Error Monitoring
- Console errors are logged automatically
- Supabase provides real-time database monitoring
- Set up alerts for critical events

## Next Steps

1. **Configure External APIs**:
   - Set up Ayrshare for social media management
   - Configure Gemini for AI insights
   - Set up Stripe for payment processing

2. **Customize Features**:
   - Modify subscription tiers in database
   - Add custom onboarding flows
   - Configure notification preferences

3. **Scale & Optimize**:
   - Monitor database performance
   - Optimize component rendering
   - Add advanced caching strategies

## Support

For issues or questions:
- Check Supabase documentation
- Review Replit community forums
- Debug using browser developer tools
- Monitor Supabase logs for database issues
