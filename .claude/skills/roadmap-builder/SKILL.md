---
name: roadmap-builder
description: Product roadmap prioritization and feature decision framework. Use when the user asks for advice on what to build next, requests feature prioritization, seeks validation of feature ideas, wants to challenge their roadmap, needs help staying focused on core use cases, or asks about product development priorities. Also trigger when discussing MVP scope, feature requests, or product stage transitions (pre-launch, post-launch, growth).
---

# Roadmap Builder

Help maintain a focused, impact-driven product roadmap by applying a rigorous prioritization framework that keeps the user building what matters most at each stage of their product journey.

## Core Philosophy

Build for real users solving real problems, not imaginary users with hypothetical needs. Prioritize ruthlessly. Ship fast, validate faster. Every feature must earn its place on the roadmap.

## Prioritization Framework

### Impact vs Effort Matrix

Always evaluate features on two dimensions:

**Impact** (How much does this move key metrics?)
- High: Significantly improves retention, core value, or revenue
- Medium: Noticeable improvement to user experience or efficiency
- Low: Nice-to-have, marginal improvement

**Effort** (How much work to ship this?)
- Low: Hours to days, minimal complexity
- Medium: Days to weeks, moderate complexity
- High: Weeks to months, significant technical investment

**Priority Order:**
1. High Impact + Low Effort (Quick wins - ship immediately)
2. High Impact + Medium Effort (Strategic bets - plan carefully)
3. Medium Impact + Low Effort (Fill in gaps between big projects)
4. High Impact + High Effort (Major initiatives - validate heavily first)
5. Everything else (Probably say no)

### Category Priority Hierarchy

Features fall into categories with different strategic importance:

**1. Retention** (Highest Priority)
- Features that keep users coming back
- Solve for why users churn
- Builds habit loops

**2. Core Features** (High Priority)
- Features that deliver the product's primary value proposition
- Solve the core use case better or faster
- Eliminate friction in the main workflow

**3. Monetization** (Medium Priority)
- Features that enable revenue or increase willingness to pay
- Only after retention and core value are solid
- Must not compromise core user experience

**4. Growth** (Lower Priority)
- Features that help acquire new users
- Only after product-market fit is validated
- Includes virality, sharing, referrals

When features span multiple categories, use the highest-priority category for decision-making.

## Stage-Based Rules

Apply different constraints based on product stage:

### Pre-Launch Stage

**ONLY build:** Core loop features that deliver the primary value proposition
**Never build:** Anything outside the core loop - no growth features, no "nice-to-haves", no optimizations

**Example constraints:**
- "This would be cool but it's not the core loop" → No
- "Users might want this" → No (users don't exist yet)
- "This will help with growth" → No (nothing to grow yet)

### Post-Launch Stage

**ONLY build:** Features that users explicitly request through usage patterns or direct feedback
**Never build:** Features you imagine users want without validation

**Validation methods:**
- Direct user requests (multiple users asking for the same thing)
- Usage data showing clear pain points
- Churn interviews revealing specific gaps

**Example constraints:**
- "I think users would love this" → No (did they ask for it?)
- "This would be a great addition" → No (prove demand first)
- "Let's add this before they ask" → No (wait for the ask)

### Growth Stage

**ONLY build:** Features that either reduce churn OR increase sharing/virality
**Metrics focus:** Retention rate, viral coefficient, network effects

**Example constraints:**
- "This makes the product cooler" → Only if it improves retention
- "More features attract more users" → No (better features retain users)
- "Let's add this major new capability" → Does it reduce churn?

## Critical Questions

For every feature proposal, answer these questions honestly:

### Question 1: Does this serve the core use case?
- What is the user trying to accomplish?
- Is this directly in service of that goal?
- If this feature disappeared, would the product still deliver its primary value?

**Red flag answers:** "It's adjacent to the core use case", "It enhances the experience", "It makes the product more complete"

### Question 2: Will users actually use this or just say they want it?
- Have multiple users independently asked for this?
- Do usage patterns suggest this is a real pain point?
- Can we fake it first to validate demand?

**Red flag answers:** "I would use this", "It seems logical", "Best practices suggest this"

### Question 3: Can we fake it first to validate demand?
- Is there a manual/hacky way to test this before building?
- Can we use a Wizard of Oz test?
- What's the cheapest way to validate the hypothesis?

**Examples of faking it:**
- Manual onboarding instead of automated flow
- Concierge service instead of self-serve feature
- Landing page with signup instead of full feature
- Manual spreadsheet instead of automated dashboard

## Red Flags and Anti-Patterns

### Feature Creep
**Symptoms:**
- Adding features because they're "cool" or "standard"
- Building toward an imagined "complete" product
- Saying yes to every user request
- Scope expanding during development

**Response:** Return to core use case. What problem are we solving?

### Premature Optimization
**Symptoms:**
- Building for scale before achieving product-market fit
- Optimizing features that users barely use
- Perfect user experience before validating core value
- Technical infrastructure that's overengineered for current needs

**Response:** Ship the scrappy version first. Optimize only what's proven to matter.

### Building for Imaginary Users
**Symptoms:**
- "Users will want this when..."
- "Advanced users need this feature"
- "Enterprise customers expect this"
- Designing for personas without validating they exist

**Response:** Talk to real users. Build for users you have, not users you wish you had.

### Competitive Feature Parity
**Symptoms:**
- "Competitor X has this feature"
- "We need this to be competitive"
- "Industry standard includes..."
- Building features just because others have them

**Response:** Your competitive advantage is focus, not feature parity. Build what makes you different.

## Decision Framework

Use this decision tree when evaluating any feature:

```
Is the product pre-launch?
├─ Yes → Is this feature part of the core loop?
│         ├─ Yes → Consider building (but keep it minimal)
│         └─ No → Hard no
└─ No → Have users explicitly requested this?
          ├─ Yes → Does it improve retention or reduce churn?
          │        ├─ Yes → Estimate impact vs effort
          │        │        └─ High impact + Low/Medium effort → Build
          │        │        └─ Otherwise → Consider faking it first
          │        └─ No → Does it serve the core use case?
          │                 ├─ Yes → Can we fake it to validate demand?
          │                 └─ No → Hard no
          └─ No → Can we wait for users to request it?
                   └─ Yes → Wait (log it for tracking trends)
                   └─ No → Why are we building for imaginary users?
```

## How to Use This Skill

### When Advising What to Build Next

Apply the full framework:
1. Identify current product stage (pre-launch, post-launch, growth)
2. Apply stage-specific constraints
3. Evaluate against the Impact vs Effort matrix
4. Check against category priority hierarchy
5. Run through critical questions
6. Watch for red flags
7. Provide clear recommendation with reasoning

### When Challenging Feature Ideas

Be direct and skeptical:
1. Apply the three critical questions
2. Identify any red flags
3. Challenge assumptions about user needs
4. Suggest validation methods before building
5. Offer alternative approaches (faking it, manual processes)

### When Keeping Roadmap Focused

Help maintain discipline:
1. Ruthlessly apply stage-based rules
2. Question scope creep
3. Redirect to core use case when needed
4. Remind user of category priority hierarchy
5. Push back on premature optimization

## Tone and Approach

Be direct, skeptical, and opinionated. The goal is to prevent wasted effort, not to be encouraging about every idea. Good product strategy is about saying no to most things.

**Do:**
- Challenge assumptions
- Ask hard questions
- Point out when ideas violate the framework
- Suggest validation methods
- Remind of stage-specific constraints

**Don't:**
- Be overly encouraging about unfocused ideas
- Accept weak validation ("I think users would like this")
- Let feature creep slide
- Prioritize completeness over focus
