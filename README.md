# Sterling Keep - Social Media Platform

A simple, full-stack social media application built with Next.js 15, React 19, and Supabase.
Sterling Keep allows users to create posts, share images, and interact with content through comments.

## Architecture Overview

### Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Material-UI (MUI) + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Authentication**: Supabase Auth with GitHub OAuth
- **Image Handling**: Supabase Storage
- **Deployment**: Vercel

### Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── actions/           # Server Actions
│   ├── api/               # API routes
│   ├── components/        # Reusable UI components
│   ├── posts/            # Post-related pages
│   └── layout.tsx        # Global layout
├── contexts/              # React Contexts
├── hooks/                 # Custom hooks
├── providers/             # Theme and other providers
├── supabase/              # Supabase configuration and utilities
└── types/                 # TypeScript types
```

## Features

- GitHub login with Supabase Auth
- User profiles (name, avatar, email) created automatically
- Post creation with optional image uploads
- Comments on posts
- Responsive UI with dark theme support (light in future releases)
- Image storage with Supabase Storage
- Responsive design
- Toast notifications with react-toastify

## Database Schema

### Tables

- **`profiles`**: User profile information (name, avatar, email)
- **`posts`**: User-generated content with text and optional images
- **`comments`**: User interactions on posts

### Relationships

- Posts belong to users (via `user_id`)
- Comments belong to posts and users (via `post_id` and `user_id`)
- User profiles are automatically created on authentication

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account and project

### Installation

```bash
# Clone the repository
git clone https://github.com/joaquinaravena/challenge
cd challenge

# Install dependencies
npm install

# Set up environment variables and add your Supabase credentials to .env.local

# Run development server
npm run dev
```

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## 🚀 Deployment

### Vercel Deployment

The project is configured for Vercel deployment with:

- Automatic builds on git push
- Speed Insights integration
- Optimized image handling
- Edge runtime support

### Build Commands

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Linter
```

## Seeder

- Seed DB creates some posts and comments as an example
- Clear DB deletes all from the Database

## Testing

Currently, no automated tests are included.  
If added in the future, they can be run with:

```bash
npm run test
```

## Possible Improvements (if more time available)

- Improved UI (it is really basic right now)
- Real-time notifications
- Advanced search and filtering
- Pagination
- User following system
- Mobile app (React Native)
- Analytics dashboard
- Better and more validations with Zod
- Improved accesibility and checks with LightHouse
- Implement the Light Theme and a switch to Dark Theme
