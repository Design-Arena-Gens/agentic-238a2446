# Splitwise AI Clone - Smart Expense Manager

A modern AI-powered expense management platform built with cutting-edge technologies.

## Features

### Core Features
- **Smart Groups**: Create and manage expense groups for trips, roommates, or events
- **Flexible Expense Splitting**: Split equally, by percentage, or exact amounts
- **Real-time Updates**: Powered by Convex for instant synchronization
- **Balance Tracking**: Automatic calculation of who owes what

### AI-Powered Features
- **Receipt Scanner**: OCR + Gemini Vision automatically extracts expense data from photos
- **AI Chatbot**: Conversational interface for queries and financial insights
- **Smart Settlement Optimization**: AI calculates the most efficient debt settlement
- **Budget Alerts**: Automated alerts when approaching spending limits
- **Auto Reports**: AI-generated monthly summaries with insights
- **Smart Reminders**: Polite payment reminder emails
- **Voice Interaction**: Voice-based expense entry and queries
- **Multi-language Support**: AI adapts to user's preferred language

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Convex (Real-time)
- **Authentication**: Clerk
- **AI**: Google Gemini AI
- **Background Jobs**: Inngest
- **Email**: Resend
- **UI**: shadcn/ui + Tailwind CSS
- **Styling**: Glassmorphism design with dark/light mode

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your keys:

```env
# Clerk (https://clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret

# Convex (https://convex.dev)
CONVEX_DEPLOYMENT=your_deployment
NEXT_PUBLIC_CONVEX_URL=your_url

# Gemini AI (https://makersuite.google.com/app/apikey)
GEMINI_API_KEY=your_key

# Resend (https://resend.com)
RESEND_API_KEY=your_key

# Inngest (https://inngest.com)
INNGEST_EVENT_KEY=your_key
INNGEST_SIGNING_KEY=your_signing_key
```

### 3. Set Up Convex

```bash
npx convex dev
```

This will:
- Initialize your Convex project
- Set up the database schema
- Start the development server

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   │   ├── ai/           # AI endpoints
│   │   └── inngest/      # Background jobs
│   ├── dashboard/        # Dashboard pages
│   └── page.tsx          # Landing page
├── components/
│   └── ui/               # shadcn components
├── convex/               # Convex backend
│   ├── schema.ts         # Database schema
│   ├── users.ts          # User functions
│   ├── groups.ts         # Group functions
│   └── expenses.ts       # Expense functions
├── lib/
│   ├── inngest/          # Background job functions
│   └── utils.ts          # Utilities
└── public/               # Static assets
```

## Key Features Explained

### Receipt Scanner
Upload a receipt photo, and Gemini Vision AI automatically extracts:
- Description
- Amount
- Category
- Individual items

### AI Chatbot
Ask questions like:
- "What's my spending pattern?"
- "How much did I spend on food?"
- "Give me saving tips"

### Smart Settlement
AI calculates the minimum number of transactions needed to settle all debts in a group.

### Background Jobs (Inngest)
- **Budget Alerts**: Check spending vs budgets every 6 hours
- **Payment Reminders**: Send polite reminders every Monday
- **Monthly Reports**: Generate PDF reports on 1st of each month

## Deployment

### Deploy to Vercel

```bash
vercel deploy --prod
```

Make sure to:
1. Add all environment variables in Vercel dashboard
2. Deploy Convex production environment
3. Set up Inngest production webhooks

## Contributing

This is a showcase project for educational purposes.

## License

MIT