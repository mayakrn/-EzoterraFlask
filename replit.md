# Overview

This is a mystical Mayan astrology mini-app built for Telegram WebApp called "Ezoterra · Майя". The application provides users with personalized Mayan calendar insights including birth profiles, daily forecasts, PDF passports, and spiritual practices. It features a full-stack architecture with a React TypeScript frontend, Express.js middleware server, and a Flask Python backend that handles the core Mayan calendar calculations and API logic.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom mystical theming (space, mystic, gold color palette)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Mobile-First Design**: Optimized for Telegram WebApp with bottom navigation and responsive layout

## Backend Architecture
- **Middleware Server**: Express.js server that acts as a proxy to the Flask backend
- **API Backend**: Flask Python server (referenced but not included in repository) running on port 8000
- **Proxy Configuration**: All `/api` requests are forwarded from Express to Flask backend
- **Development Setup**: Vite dev server integration for hot module replacement

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with Neon serverless hosting
- **ORM**: Drizzle with TypeScript schema definitions and full type safety
- **Connection**: Neon serverless PostgreSQL via DATABASE_URL environment variable
- **Storage Implementation**: DatabaseStorage class replacing previous MemStorage for persistent data management
- **User Management**: Full CRUD operations for user authentication with PostgreSQL backend

## Authentication and Authorization
- **Telegram WebApp Integration**: Native Telegram user authentication
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)
- **User Context**: Telegram user data automatically populated from WebApp context

## External Dependencies
- **Telegram WebApp API**: For user authentication, theming, and native mobile integration
- **Neon Database**: Serverless PostgreSQL hosting
- **Flask Backend**: Python service for Mayan calendar calculations and PDF generation
- **Google Fonts**: Inter and Playfair Display fonts for typography
- **Replit Integration**: Development environment plugins and runtime error handling

## Design Patterns
- **Proxy Pattern**: Express server proxies API requests to Flask backend
- **Component Composition**: Reusable UI components with consistent theming
- **Hook-based Logic**: Custom React hooks for Telegram integration and mobile detection
- **Type Safety**: Full TypeScript coverage with shared schema types
- **Responsive Design**: Mobile-first approach with progressive enhancement