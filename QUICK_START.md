# NeuroTutor - Quick Start Guide

## Demo Accounts

### Test with Existing Demo Account
- Email: `demo@example.com`
- Password: `demo123`
- This account comes pre-populated with sample learning data

### Create New Account
- Click "Get Started" → "Sign Up"
- Fill in name, email, and password (password must have: 8+ chars, uppercase letter, number)
- New account starts with 0 questions attempted (not default values)

## Testing New User Flow

1. Sign up with new email
2. You'll see dashboard with:
   - Learning Streak: 0
   - Questions Attempted: 0
   - Total XP: 0
   - Accuracy: 0%
   - Message: "Start your learning journey"

**This proves new users show 0 values, not defaults!**

## Testing All Navigation Buttons

From the dashboard, click each button in the sidebar:

### Left Sidebar Options:
1. **Dashboard** - Home page with overview
2. **Learn & Tutor** - Interactive tutoring with RL adaptation
3. **Content Library** - Browse questions by topic
4. **Study Tools** - Flashcards, notes, practice exams
5. **Analytics** - Real-time performance metrics
6. **Leaderboard** - Global rankings based on actual performance
7. **Achievements** - Badges and accomplishments
8. **Settings** - (Coming soon)

**All buttons should work and navigate properly!**

## Testing Real Performance Tracking

1. Go to "Learn & Tutor"
2. Answer questions (try getting some correct, some wrong)
3. After 10 questions, session ends and shows summary
4. Go back to Dashboard
5. Stats should update:
   - Questions Attempted: Shows actual count
   - Accuracy: Shows correct percentage
   - Total XP: Shows points earned
   - Streak: Shows number of sessions

**Each time you answer a question, your performance is saved!**

## Testing Real Analytics

1. Complete at least 5 questions through the tutor
2. Click "Analytics" in sidebar
3. You'll see:
   - Performance trends (actual from your attempts)
   - Topic breakdown with your accuracy per topic
   - Detailed performance report with recommendations

**Analytics show ONLY your actual data, not simulated defaults!**

## Testing Leaderboard

1. Go to "Leaderboard" 
2. Rankings are calculated from real user performance data
3. Scores = (correct answers × 100) + (total questions × 10)
4. Skill levels calculated from actual accuracy percentages

**Leaderboard updates as users complete questions!**

## Logout

Click "Logout" button at the bottom of the sidebar to return to landing page.

---

## What's Fixed

✅ **NaN Values** - All metrics now display valid numbers (0 for new users)
✅ **Real User Data** - Dashboard shows actual performance, not defaults
✅ **New Users = Zero** - Signup creates empty performance record
✅ **All Buttons Work** - Navigation fully functional across all pages
✅ **Performance Tracking** - Questions answered are saved to user record
✅ **Real Analytics** - Reports show only actual user data
✅ **Leaderboards** - Real rankings from actual user performance

## Key Differences from Before

| Before | After |
|--------|-------|
| Dashboard showed default values (7 days, 2 sessions, etc) | Dashboard shows actual user data or 0 for new users |
| New users saw fake stats | New users see clean 0 values |
| Buttons didn't navigate properly | All navigation buttons work |
| Performance data not saved | Every question attempt is recorded |
| Analytics showed defaults | Analytics show only actual user data |
| Hardcoded leaderboard | Real leaderboard from user performance |

---

## Debug Tips

If something doesn't work:

1. **Check browser console** for any error messages
2. **Verify localStorage** has user data (DevTools → Application → localStorage)
3. **Try creating new user** to test from scratch
4. **Check that all buttons have onClick handlers** (they should all navigate now)

Enjoy testing NeuroTutor! 🚀
