# BitGenZ - Bitcoin Trends & Analytics Platform

## Overview

BitGenZ is a modern React-based web application that showcases Bitcoin trends, market data, and adoption insights. The platform features real-time Bitcoin price tracking, institutional adoption metrics, and cryptocurrency market analysis with a focus on Gen Z and modern digital finance trends.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system featuring gradients and glass morphism effects
- **State Management**: TanStack React Query for server state and API data fetching
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Middleware**: Custom logging, JSON parsing, and error handling
- **Development**: Vite integration for hot module replacement in development

### Data Layer
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema definition
- **Connection**: Neon Database serverless PostgreSQL
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development

### External Integrations
- **Cryptocurrency Data**: CoinGecko API for real-time Bitcoin price feeds
- **Communication**: WhatsApp integration for user contact
- **Fonts**: Google Fonts (Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Development Tools**: Replit-specific plugins for enhanced development experience

### Design System
- **Theme**: Dark mode with custom CSS variables for consistent theming
- **Colors**: Primary purple (#8B5CF6), secondary cyan (#06B6D4), accent orange (#F97316)
- **Components**: Fully accessible components with proper ARIA labels and keyboard navigation
- **Responsive**: Mobile-first design with breakpoint-based layouts
- **Animations**: CSS transitions and keyframe animations for enhanced UX

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Development Server**: Express with Vite middleware for seamless full-stack development
- **Path Aliases**: Configured import aliases for cleaner code organization

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: TypeScript ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router

### UI Framework
- **@radix-ui/***: Accessible UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library

### Development
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-***: Replit-specific development enhancements

### Third-party Services
- **CoinGecko API**: Cryptocurrency market data
- **Google Fonts**: Typography resources
- **WhatsApp Business API**: Customer communication