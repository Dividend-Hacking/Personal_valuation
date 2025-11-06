---
name: marketing-writer
description: Write marketing content for product features and launches in the user's brand voice. Use when the user needs to write or generate marketing copy for landing pages, tweets/social posts, launch emails, or feature announcements. Also triggers when user ships a feature and needs marketing materials, or when reviewing/improving existing marketing content. Automatically analyzes the codebase to understand product features and value propositions.
---

# Marketing Writer

Write marketing content that sounds human, focuses on real benefits, and avoids corporate buzzwords. This skill helps you create landing page sections, tweet threads, and launch emails by understanding your product and applying proven copywriting templates.

## How It Works

When triggered, this skill will:

1. **Analyze your codebase** (if available) to understand:
   - What the product/feature does
   - Core value proposition
   - Key functionality and benefits
   - Technical implementation details (to translate to user benefits)

2. **Apply brand voice guidelines** from `references/brand-voice.md`:
   - Casual and direct, like talking to a friend
   - No corporate buzzwords or marketing jargon
   - Focus on specific, real benefits
   - Simple language anyone can understand

3. **Use proven templates** based on content type:
   - Landing pages: `references/landing-page-templates.md`
   - Tweet threads: `references/tweet-thread-templates.md`
   - Launch emails: `references/launch-email-templates.md`

## Workflow

### Step 1: Understand the Feature/Product

**If codebase is available** (uploaded files or accessible code):
- Read relevant source files to understand functionality
- Identify key features, benefits, and differentiators
- Note technical implementation (to translate to user benefits)
- Look for README, docs, or comments explaining purpose

**If no codebase** (or user provides context directly):
- Ask targeted questions about:
  - What problem does this solve?
  - Who is this for?
  - What makes it different?
  - What can users do with it?

### Step 2: Choose the Right Template

Load the appropriate template reference based on what's needed:
- **Landing page feature section**: Load `references/landing-page-templates.md`
- **Tweet thread**: Load `references/tweet-thread-templates.md`
- **Launch email**: Load `references/launch-email-templates.md`

Always load `references/brand-voice.md` to ensure consistent voice.

### Step 3: Write the Copy

Follow the template structure:
- **Landing pages**: Problem → Solution → Benefit format
- **Tweet threads**: Hook → Credibility → Value → CTA format
- **Launch emails**: Personal opening → Value → Clear CTA

Apply brand voice principles:
- Use "you" language and contractions
- Be specific with numbers and outcomes
- Avoid buzzwords and jargon
- Show what they can DO, not what the product IS
- Keep it scannable and concise

### Step 4: Review and Refine

Check against brand voice guidelines:
1. Would you say this to a friend?
2. Is it specific about outcomes?
3. Does it avoid buzzwords?
4. Would a high schooler understand it?
5. Does it show real benefits, not hype?

## Content Type Guidelines

### Landing Page Feature Sections
Format: Problem → Solution → Benefit

**When to use**: 
- Product landing pages
- Feature pages
- Marketing website copy

**Key principles**:
- Start with the pain point
- Explain the solution simply
- End with specific outcome/benefit
- Be concrete and specific

### Tweet Threads
Format: Hook → Credibility → Value → CTA

**When to use**:
- Feature announcements
- Product launches
- Building in public updates
- Sharing learnings

**Key principles**:
- First tweet must hook in 2 seconds
- One idea per tweet
- Use specific examples and numbers
- Make CTA frictionless

### Launch Emails
Format: Personal → Value → Clear CTA

**When to use**:
- Product launches
- Feature announcements
- Updates to existing users
- Re-engagement campaigns

**Key principles**:
- Write like emailing a friend
- Lead with value in first 2 sentences
- One clear CTA
- Keep body under 250 words
- Easy to reply to

## Examples of Use

**User**: "I just added a batch export feature that lets users export up to 1000 records at once to CSV or Excel. Write a landing page section for this."

**Process**:
1. Read `brand-voice.md` and `landing-page-templates.md`
2. Identify problem: Manual exports are tedious for large datasets
3. Identify solution: Batch export with format options
4. Identify benefit: Save time, get data in preferred format
5. Write in problem → solution → benefit format
6. Apply brand voice (casual, specific, no buzzwords)

**User**: "Write a tweet thread announcing our new mobile app launch. Check the codebase to understand what it does."

**Process**:
1. Scan codebase (mobile app files, README) to understand features
2. Read `brand-voice.md` and `tweet-thread-templates.md`
3. Identify core value and key differentiators
4. Write hook based on main problem it solves
5. Build credibility (why we built it, who it's for)
6. Show value (specific features and benefits)
7. Clear CTA with link

## Analyzing Codebases

When codebase is available, look for:

**Key files to check**:
- README.md or README files (product overview)
- Package.json / requirements.txt (project purpose)
- Main app files (core functionality)
- Route/page files (user-facing features)
- Component files (UI features)
- API/service files (backend capabilities)

**What to extract**:
- Feature descriptions
- User-facing functionality
- Integrations and connections
- Performance characteristics
- Unique approaches or differentiators

**Translate tech to benefits**:
- "Real-time WebSocket sync" → "See updates instantly without refreshing"
- "Batch processing" → "Handle thousands of records in one click"
- "Cached API responses" → "Get results 10x faster"
- "OAuth integration" → "Connect your accounts securely in one click"

## Common Pitfalls to Avoid

❌ **Using buzzwords**: "Leverage synergistic integrations"
✅ **Being direct**: "Connect your tools in one click"

❌ **Vague benefits**: "Increase productivity"
✅ **Specific outcomes**: "Save 3 hours every week on data entry"

❌ **Corporate tone**: "We facilitate collaborative workflows"
✅ **Casual tone**: "Work together without the email mess"

❌ **Feature-focused**: "Advanced filtering capabilities"
✅ **Benefit-focused**: "Find exactly what you need in seconds"

❌ **Overhyping**: "Revolutionary AI-powered solution"
✅ **Honest**: "Smart suggestions that learn from your patterns"

## Quality Checklist

Before delivering copy, verify:
- [ ] Specific numbers and outcomes (not vague claims)
- [ ] No corporate buzzwords or jargon
- [ ] Would pass the "say it to a friend" test
- [ ] Shows what user can DO (not what product IS)
- [ ] Follows the appropriate template structure
- [ ] Scannable (short paragraphs, clear hierarchy)
- [ ] One clear CTA (not multiple competing actions)
- [ ] Honest (not overselling or making unrealistic promises)
