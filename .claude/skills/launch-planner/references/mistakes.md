# Common MVP Mistakes

## Feature Creep Traps

### Authentication Too Early
**Mistake**: Adding full auth system before validating core idea
**Why it's wrong**: Auth adds 2-3 days of work and doesn't validate your core hypothesis
**Instead**: 
- Use a simple password for the whole app
- Or build single-user version first
- Add auth only after users want it

### Perfect Data Models
**Mistake**: Designing normalized database schema with migrations
**Why it's wrong**: Requirements will change based on user feedback
**Instead**:
- Start with flat tables
- Denormalize for simplicity
- Refactor after validation

### Edge Case Handling
**Mistake**: Building robust error handling and validation upfront
**Why it's wrong**: You don't know which errors users will actually encounter
**Instead**:
- Cover the happy path thoroughly
- Add basic error messages
- Watch what breaks in user testing

### Mobile Responsiveness Perfection
**Mistake**: Making every breakpoint perfect
**Why it's wrong**: You're optimizing before knowing if anyone wants it
**Instead**:
- Make it work on desktop
- Basic mobile layout that's functional
- Polish after validation

### Over-Engineering Infrastructure
**Mistake**: Setting up testing, CI/CD, monitoring, staging environments
**Why it's wrong**: These are for mature products with users
**Instead**:
- Deploy directly to production
- Watch Vercel deployment logs
- Add infrastructure when pain is real

## Product Decision Mistakes

### Building Features Nobody Asked For
**Symptom**: "Users would probably want to..."
**Fix**: Only build what validates your hypothesis. If unsure, ask 3 potential users first.

### Solving Multiple Problems
**Symptom**: "It's a [thing] but also a [other thing]"
**Fix**: Pick ONE problem. Nail it. Then expand.

### Targeting Everyone
**Symptom**: "Anyone who needs [broad category]"
**Fix**: Start with one specific persona. "Technical founders building MVPs" not "entrepreneurs"

### Forgetting the Loop
**Symptom**: Features that don't feed the core user loop
**Fix**: Every feature should either enable the loop or increase its frequency

## Technical Mistakes

### Custom Solutions for Standard Problems
**Mistake**: Building your own [auth/payments/email/etc]
**Why it's wrong**: These are solved problems that burn time
**Instead**:
- Auth: Supabase Auth, Clerk, Auth.js
- Payments: Stripe
- Email: Resend, SendGrid
- Use established solutions

### Optimization Before Validation
**Mistake**: Caching, lazy loading, code splitting, bundle optimization
**Why it's wrong**: Premature optimization wastes time on apps that might pivot
**Instead**:
- Ship working code
- Profile after users complain
- Optimize bottlenecks with real data

### Beautiful Code
**Mistake**: Perfect abstractions, DRY principles, extensive refactoring
**Why it's wrong**: Requirements will change, making beautiful code obsolete
**Instead**:
- Copy-paste is OK for MVPs
- Ugly code that works ships faster
- Refactor after product-market fit

## Speed Killers

Things that make you feel productive but slow you down:
- Reading more tutorials
- Comparing frameworks
- Setting up the "perfect" dev environment  
- Adding "just one more" feature
- Redesigning before launching

## When to Break These Rules

Add complexity when:
- Users explicitly request it
- Manual processes become painful (10+ occurrences)
- Core functionality literally won't work without it
- Regulatory/security requirements demand it

Otherwise: ship, validate, iterate.
