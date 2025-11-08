# Gemini API Rate Limit Information

## What Happened?

You encountered a **429 "Resource Exhausted"** error from the Google Gemini API. This means the free tier rate limits have been reached.

## Why Does This Happen?

Google Gemini's free tier has usage limits:
- **Requests per minute (RPM)**: 15 requests/minute
- **Requests per day (RPD)**: 1,500 requests/day
- **Tokens per minute**: 1 million tokens/minute

During testing and development, these limits can be reached quickly, especially when:
- Testing the chatbot multiple times
- Generating course recommendations repeatedly
- Running multiple AI analysis features

## What We've Done to Handle This

The app now includes **smart fallback mechanisms**:

### 1. **User-Friendly Error Messages**
When rate limits are hit, you'll see clear messages like:
> ⚠️ I've reached my rate limit for now due to high usage. Don't worry though!

### 2. **Rule-Based Fallbacks**
The app automatically switches to rule-based recommendations that:
- Still provide personalized course suggestions
- Check prerequisites correctly
- Consider your profile and preferences
- Work without AI connectivity

### 3. **Graceful Degradation**
All features continue to work:
- ✅ Course planning
- ✅ Schedule building
- ✅ Prerequisite checking
- ✅ Progress tracking
- ✅ Alerts and notifications

## How to Resolve This

### Option 1: Wait (Simplest)
Rate limits reset automatically:
- **Per-minute limits**: Reset after 60 seconds
- **Daily limits**: Reset at midnight UTC

### Option 2: Use Your Own API Key (Recommended for Production)

1. **Get a free Gemini API key:**
   - Visit: https://aistudio.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your new key

2. **Update the API key in the code:**
   - Open `/services/geminiService.ts`
   - Replace line 12:
     ```typescript
     const GEMINI_API_KEY = 'YOUR_NEW_API_KEY_HERE';
     ```

3. **For production deployments:**
   - Store the key in environment variables
   - Never commit API keys to version control
   - Use services like Vercel/Netlify environment variables

### Option 3: Upgrade to Paid Tier
If you need higher limits:
- Visit: https://ai.google.dev/pricing
- Gemini API offers paid tiers with higher quotas
- Consider based on your usage needs

## App Features That Still Work During Rate Limits

Even when Gemini AI is unavailable, you can:
- ✅ View your dashboard and stats
- ✅ Browse available courses
- ✅ Check prerequisites
- ✅ Plan your semester schedule
- ✅ View alerts and notifications
- ✅ Get rule-based course recommendations
- ✅ Track your graduation progress
- ✅ Use the scenario planner

## Testing Tips to Avoid Rate Limits

During development:
1. **Reduce test frequency**: Wait a few seconds between requests
2. **Mock responses**: Use fallback data for frequent testing
3. **Cache results**: Store AI responses temporarily during development
4. **Test in batches**: Test all features at once rather than repeatedly

## Current Rate Limit Status

The app uses these Gemini API endpoints:
- **Chat (EduBot)**: Uses `gemini-2.0-flash-exp` model
- **Course Recommendations**: Uses `gemini-2.0-flash-exp` model
- **Graduation Analysis**: Uses `gemini-2.0-flash-exp` model

All endpoints share the same rate limit quota.

## Questions?

If you continue experiencing issues:
1. Check the browser console for detailed error messages
2. Verify your API key is valid
3. Confirm you haven't exceeded daily limits
4. Try again after the reset period

---

**Note**: This is completely normal during development! The app is designed to handle this gracefully and continue providing value to users even when AI features are temporarily unavailable.
