---
name: launch-planner
description: Helps founders transform app ideas into shippable MVPs using a ship-fast, validate-early philosophy. Use when planning new features, scoping MVPs, generating PRDs, creating Claude Code prompts, or making product decisions. Optimized for Next.js, Supabase, and Vercel stack. Prevents feature creep and keeps focus on core user loops.
---

# Launch Planner

Transform ideas into shippable MVPs by ruthlessly prioritizing the core user loop and eliminating everything else.

## Product Philosophy

- **Ship fast**: 1-week maximum for MVP
- **Validate with real users**: Code in production > perfect code in development
- **No feature creep**: If it doesn't serve the core loop, it doesn't ship
- **Manual is OK**: Automate only after 10+ manual repetitions
- **Ugly works**: Polish after validation

## Tech Stack

**Standard Stack:**
- Frontend: Next.js 15 (App Router)
- Backend: Supabase (Database + Auth)
- Deployment: Vercel
- Styling: Tailwind CSS

**When to deviate:** Only when core functionality requires it (e.g., real-time needs WebSockets, complex data needs PostgreSQL directly)

## Pre-Build Questions

Before writing any code, answer these three questions:

### 1. Who is this for?
- Not "everyone" or "people who need X"
- Specific persona: "Technical founders validating ideas" or "PF coaches managing 5-10 clients"
- If you can't name a real person who fits this, scope is too broad

### 2. What's the ONE problem it solves?
- Single sentence, no "and"s
- Not a feature list, a pain point
- Good: "PF coaches waste hours switching between spreadsheets and email"
- Bad: "PF coaches need better tools for client management and communication"

### 3. How will I know if it works?
- One measurable action that proves value delivered
- Must be observable in first user session
- Examples: "Coach creates a client plan", "User exports expense report", "Investor bookmarks 3 companies"

## MVP Scoping Rules

### Include ONLY features that:
1. Enable the core user loop to function
2. Take less than 1 day to build each
3. Cannot be done manually in the MVP phase

### Explicitly Exclude:
- Authentication (use single password or build single-user first)
- User management beyond core loop
- Edge case handling
- Data export/import (unless core to loop)
- Email notifications (use manual for MVP)
- Mobile optimization (desktop-first, basic mobile that works)
- Onboarding flows (you'll manually onboard early users)
- Settings pages (hardcode for MVP)
- Search (unless core to value prop)
- Sorting/filtering (add after users ask)
- Multiple user roles
- API integrations that aren't core (add via manual bridge)

### Core Loop Definition
The sequence of steps from user intent → value delivered, usually 3-5 steps:

**Example (PF coaching app):**
1. Coach uploads client's transactions (value: insights without manual work)
2. App categorizes and visualizes spending
3. Coach reviews visualization
4. Coach shares insight with client
→ Value: Coach saves 30 min per client

### Week 1 Rule
If you can't build it in 1 week, cut scope:
- Reduce features
- Simplify data model
- Hardcode non-core parts
- Limit to single user type
- Remove authentication

## Generating PRDs

Use the PRD template in `references/prd_template.md` to structure product requirements.

### PRD Workflow
1. Start with the three pre-build questions
2. Define the core user loop (3-5 steps)
3. List MVP features (3-5 features max)
4. Be explicit about what's out of scope
5. Define ONE success metric
6. Note any open questions

See `references/prd_template.md` for complete template.

## Creating Claude Code Prompts

Use `references/claude_code_prompts.md` for starter prompt templates.

### Prompt Structure
Every prompt should specify:
1. What you're building (one sentence)
2. Core functionality (3-5 bullets max)
3. Explicit tech stack
4. What to skip for MVP

**Good prompt:**
```
Build a personal finance coaching dashboard using Next.js and Supabase.

Core functionality:
- Upload CSV of client transactions
- Categorize transactions automatically
- Display spending breakdown chart
- Generate insight suggestions

Tech stack: Next.js 15, Supabase, Vercel, Tailwind

Skip auth for MVP - single coach app. Basic error handling is fine.
```

**Bad prompt:**
```
Build a comprehensive financial wellness platform with client management, 
document storage, scheduling, and analytics.
```

## Making Product Decisions

### Decision Framework

**When someone suggests a feature:**
1. Does it enable the core loop? → If no, defer
2. Can we validate without building it? → If yes, validate first
3. Can users do it manually for now? → If yes, document the manual process
4. Is it preventing any user from getting value? → If no, defer

**When you want to add something:**
- Write down why it's needed
- Identify which user explicitly asked for it
- Estimate build time
- If >1 day, break it down or defer

### Common Situations

**"Users might want to..."**
→ Stop. Has a real user asked? If no, defer until they do.

**"It would be nice if..."**
→ Add to backlog. Build after 3 users request it.

**"This will only take 2 hours..."**
→ Multiply by 3 (it'll take 6 hours). Still worth it?

**"Everyone else has this feature..."**
→ You're not everyone else. Does it serve YOUR core loop?

## Avoiding Common Mistakes

Reference `references/mistakes.md` for detailed guidance on:
- Feature creep traps (auth, perfect data models, edge cases)
- Product decision mistakes (building unrequested features, solving multiple problems)
- Technical mistakes (custom solutions, premature optimization)
- Speed killers (tutorial paralysis, framework comparison)

### Top 5 MVP Killers
1. Adding authentication before validating core idea
2. Building features nobody explicitly requested
3. Perfect database design with migrations
4. Comprehensive error handling for all edge cases
5. Making it work on all devices/browsers perfectly

### Red Flags You're Off Track
- PRD is >2 pages
- MVP feature list has >7 items
- Saying "just one more small thing"
- Researching frameworks instead of building
- No clear success metric
- Can't name specific user who needs this

## Staying Focused on Shipping

### Weekly Check-in Questions
- What shipped this week?
- Is the core loop working?
- What's the ONE thing blocking validation?
- What can I cut to ship faster?

### When Stuck
1. What's the smallest thing I can ship today?
2. Can I validate this hypothesis without building anything?
3. Is this feature enabling the core loop or making it prettier?
4. Would I still build this if it took 3x as long?

## References

- **PRD Template**: `references/prd_template.md` - Use when creating product requirements
- **Claude Code Prompts**: `references/claude_code_prompts.md` - Use when starting development
- **Common Mistakes**: `references/mistakes.md` - Reference when making product decisions or feeling feature creep
