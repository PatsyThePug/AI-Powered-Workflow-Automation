# Overview

This is a modern full-stack web application built with React (frontend) and Express.js (backend), featuring a waitlist signup system. The application uses TypeScript throughout, implements a clean separation between client and server code, and includes comprehensive UI components from shadcn/ui. The project is structured as a monorepo with shared schema definitions and uses PostgreSQL with Drizzle ORM for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Main UI framework using functional components and hooks
- **Vite**: Build tool and development server for fast compilation and hot reloading
- **Wouter**: Lightweight client-side routing library
- **TanStack Query**: Data fetching and caching with automatic background refetching
- **React Hook Form + Zod**: Form handling with schema validation
- **Tailwind CSS + shadcn/ui**: Utility-first styling with pre-built accessible components
- **Framer Motion**: Animation library for enhanced user interactions

## Backend Architecture
- **Express.js**: RESTful API server with middleware-based request handling
- **TypeScript**: Full type safety across server-side code
- **Modular Route System**: Clean separation of API endpoints in dedicated route handlers
- **Storage Abstraction**: Interface-based storage layer for flexible data access patterns
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Development Logging**: Request/response logging for API debugging

## Data Storage
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL
- **Drizzle ORM**: Type-safe database operations with automatic schema inference
- **Schema-First Design**: Shared TypeScript schema definitions between client and server
- **Database Migrations**: Managed through Drizzle Kit with version control
- **Connection Pooling**: Efficient database connections using Neon's serverless pool

## Authentication & Authorization
- **Session-Based Auth**: Ready for implementation using connect-pg-simple for session storage
- **No Authentication Currently**: System designed to easily add authentication later
- **Type-Safe User Models**: Pre-defined user schema ready for authentication integration

## External Dependencies
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **shadcn/ui Components**: Comprehensive set of accessible React components
- **Radix UI Primitives**: Unstyled, accessible UI primitives as foundation
- **Google Fonts**: Web fonts (Inter, DM Sans, Fira Code, Geist Mono) loaded via CDN
- **Replit Integration**: Development environment optimizations and error overlays