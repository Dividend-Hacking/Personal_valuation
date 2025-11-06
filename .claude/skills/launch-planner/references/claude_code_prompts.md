# Claude Code Starter Prompts

## Landing Page MVP
```
Build a Next.js landing page for [app name] that [value prop].

Requirements:
- Single page with hero, features, and CTA
- Tailwind CSS styling
- Email capture form that writes to Supabase
- Deploy to Vercel

Tech stack: Next.js 15, Supabase, Vercel, Tailwind

Keep it simple - no auth, no dashboard, just email collection.
```

## CRUD App MVP
```
Build a [thing] tracker using Next.js and Supabase.

Core functionality:
- Create/view/edit/delete [things]
- Simple list view and detail view
- Data stored in Supabase

Tech stack: Next.js 15, Supabase, Vercel, Tailwind

Skip auth for now - single user app. Focus on the core CRUD operations working smoothly.
```

## Dashboard MVP
```
Build a dashboard that displays [data] from [source].

Requirements:
- Fetch data from [API/database]
- Display in [charts/tables/cards]
- Basic filtering/sorting
- Responsive design

Tech stack: Next.js 15, [Supabase if needed], Vercel, Tailwind, [Recharts for charts]

No auth needed yet. Prioritize getting the data displayed clearly.
```

## Form + Processing MVP
```
Build a [form type] that [processes data].

Flow:
1. User fills out form with [fields]
2. Data gets [processed/stored/sent]
3. User sees [confirmation/result]

Tech stack: Next.js 15, Supabase, Vercel, Tailwind

Focus on the happy path. Error handling can be basic for MVP.
```

## API Integration MVP
```
Build an app that connects to [API] and [does thing].

Requirements:
- Connect to [API name] ([provide API key storage method])
- [Core action 1]
- [Core action 2]
- Display results in simple UI

Tech stack: Next.js 15, Supabase (for API key storage), Vercel, Tailwind

Keep the UI minimal. Focus on the API integration working reliably.
```

## General Prompt Structure

Every Claude Code prompt should include:

1. **What you're building** (one sentence)
2. **Core functionality** (3-5 bullet points max)
3. **Tech stack** (explicit mention of Next.js, Supabase, Vercel)
4. **What to skip** (auth, optimization, edge cases)

Example additions:
- "Deploy to Vercel when done"
- "Use Supabase for [database/auth]"
- "Keep styling simple with Tailwind"
- "No authentication for MVP"
- "Error handling can be basic"
