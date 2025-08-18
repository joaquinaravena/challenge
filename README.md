# Sterling Keep - Social Media Platform

A modern, full-stack social media application built with Next.js 15, React 19, and Supabase. Sterling Keep allows users to create posts, share images, and interact with content through comments.

## 🏗️ Architecture Overview

### Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Material-UI (MUI) v7 + Tailwind CSS v4
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Authentication**: Supabase Auth with GitHub OAuth
- **Image Handling**: Supabase Storage
- **Deployment**: Vercel (with Speed Insights)

### Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── actions/           # Server Actions for data operations
│   ├── api/               # API routes
│   ├── components/        # Reusable UI components
│   ├── posts/            # Post-related pages
│   └── layout.tsx        # Root layout with providers
├── contexts/              # React Context providers
├── hooks/                 # Custom React hooks
├── providers/             # Theme and other providers
├── supabase/              # Supabase configuration and utilities
└── types/                 # TypeScript type definitions
```

## 🚀 Key Features

### Authentication System

- **GitHub OAuth Integration**: Seamless login with GitHub accounts
- **User Profile Management**: Automatic profile creation and synchronization
- **Session Management**: Persistent authentication with automatic token refresh
- **Protected Routes**: Server-side authentication validation

### Content Management

- **Post Creation**: Rich text posts with image uploads
- **Image Storage**: Secure file uploads to Supabase Storage
- **Comment System**: Interactive commenting on posts
- **User Profiles**: Customizable user profiles with avatars

### Modern UI/UX

- **Responsive Design**: Mobile-first approach with Material-UI components
- **Dark Theme Support**: Built-in theme switching capabilities
- **Toast Notifications**: User feedback with react-toastify
- **Loading States**: Optimistic UI updates and loading indicators

## 🗄️ Database Schema

### Core Tables

- **`profiles`**: User profile information (name, avatar, email)
- **`posts`**: User-generated content with text and optional images
- **`comments`**: User interactions on posts

### Relationships

- Posts belong to users (via `user_id`)
- Comments belong to posts and users (via `post_id` and `user_id`)
- User profiles are automatically created on authentication

## 🔧 Development Setup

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

# Set up environment variables
# Add your Supabase credentials to .env.local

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
npm run lint     # Run ESLint
```

## 🎨 UI Components

### Component Architecture

- **Atomic Design**: Reusable components organized by complexity
- **Material-UI Integration**: Consistent design system with MUI v7
- **Responsive Layout**: Header, main content, and footer structure
- **Theme Provider**: Centralized theme management

### Key Components

- `AuthButtons`: Authentication state management
- `PostForm`: Rich post creation with image upload
- `PostCard`: Individual post display
- `Comments`: Interactive comment system
- `ImageUpload`: Drag-and-drop image handling

## 🔐 Security Features

- **Server Actions**: Secure server-side data operations
- **Row Level Security**: Database-level access control
- **Input Validation**: Type-safe data handling
- **Image Upload Restrictions**: Secure file handling
- **Authentication Guards**: Protected API endpoints

## 📱 Performance Optimizations

- **Next.js 15**: Latest performance improvements
- **Turbopack**: Fast development builds
- **Image Optimization**: Next.js Image component with Supabase
- **Code Splitting**: Automatic route-based code splitting
- **Server Components**: Reduced client-side JavaScript

## 🧪 Development Features

- **TypeScript**: Full type safety across the application
- **ESLint**: Code quality and consistency
- **Hot Reloading**: Fast development iteration
- **Error Boundaries**: Graceful error handling
- **Debug API**: Development debugging endpoints

## 🔄 Data Flow

1. **Authentication**: User signs in via GitHub OAuth
2. **Profile Sync**: User profile automatically created/updated
3. **Content Creation**: Users create posts with optional images
4. **Interaction**: Users can comment on posts
5. **Real-time Updates**: UI updates with optimistic rendering

## 🚧 Future Enhancements

- Real-time notifications
- Advanced search and filtering
- User following system
- Content moderation tools
- Mobile app (React Native)
- Analytics dashboard

## 📄 License

This project is private and proprietary.
