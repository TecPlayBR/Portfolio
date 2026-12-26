# Portfolio Simples

## Overview

This is a modern, minimalist portfolio website built as a full-stack application. The project enables developers to showcase their profile, skills, and projects through a clean, responsive interface with dark mode design.

The application follows a monorepo structure with a React frontend and Express backend, using TypeScript throughout for type safety.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### October 16, 2025 - Final Refinements & Production Ready
- **Hero Section**: Simplified floating tech icons to 6 essential technologies
  - Removed: Coffee/Java, Terminal/PowerShell, Building2/Microsoft, Hash/C#, VueJS
  - Kept: HTML5, C++, JavaScript, MySQL, PHP, CSS3
  - Icons positioned around Bryan's photo with smooth floating animations
- **Neon Visual Effects**: Elegant glowing design system inspired by modern portfolio aesthetics
  - Download/Resume button: Fully rounded with purple/magenta gradient and multi-layer neon glow
  - Social icon buttons: Circular with glowing neon borders and backdrop blur
  - About section cards: Neon border glow with gradient titles and semi-transparent backgrounds
  - Hover effects: Intensified glow and consistent -2px lift animation (translateY -2px) across all elements
  - Triple-layer box-shadow system for depth and luminosity
  - Custom CSS classes: `.neon-button`, `.neon-icon-button`, and `.neon-card`
  - Consistent purple/magenta color scheme (hsl(280 85% 60%)) throughout all neon effects
  - Design system compliance: All neon elements use shadcn Card component as base
- **Skills Section**: Two-tier skill display system matching reference portfolio design
  - **Minhas Habilidades**: Progress dots system with circular glowing icons
    - 8 core languages: Java (8/10), C (7/10), C++ (7/10), PL/SQL (6/10), HTML (9/10), PHP (7/10), C# (7/10), React (8/10)
    - Circular icon containers (w-14 h-14) with glowing borders in technology color
    - Icons (h-7 w-7) centered inside circles with color-matched box-shadow glow
    - Java uses custom PNG logo (java_ofc_1760386158153.png) for brand accuracy
    - 10 progress dots (h-3 w-3) using TECHNOLOGY-SPECIFIC colors (not purple gradient):
      - Java: #f89820 (orange), C: #A8B9CC (blue-gray), C++: #00599C (blue), PL/SQL: #F80000 (red)
      - HTML: #E34F26 (orange-red), PHP: #777BB4 (purple), C#: #239120 (green), React: #61DAFB (cyan)
    - Filled dots glow in their technology color, empty dots are dark gray
    - NO text labels - minimalist design with only icons and dots
    - 2-column grid (desktop), 1-column (mobile)
  - **Outras Tecnologias**: Custom PNG logo system
    - Microsoft Educator badge and specialized tech icons
    - Custom logos for: Microsoft Educator, Java, SharePoint, Power Automate, MS-900, Power Apps, PowerShell, C#
    - Fallback to react-icons for other technologies
    - Responsive grid: 2 columns (mobile), 3 columns (tablet), 4 columns (desktop)
- **Projects Section**: Professional "coming soon" empty state
  - Rocket icon with gradient glow effect
  - Message: "Novos Projetos em Desenvolvimento"
  - "Em Desenvolvimento" and "Em Breve" status cards
  - Will automatically display projects when added to database
- **Navigation**: Removed "Certificações" link from navbar (badge integrated into Skills)
- **Security**: All `window.open` calls now include 'noopener,noreferrer' flags to prevent reverse-tabnabbing
- **Responsiveness**: Fully tested and verified across mobile (390x844), tablet (768x1024), and desktop (1366x768)
  - No horizontal overflow on any viewport
  - Mobile hamburger menu functional
  - All sections adapt properly to screen size

### October 13, 2025 - Dark Theme Implementation
- **Dark Theme**: Implemented dark purple/black background theme
  - Main background: HSL(285, 89%, 4%) - Very dark purple (#0B0112)
  - Secondary gradient: #390B48 (dark purple) for depth
  - All text colors updated to light gray/white for readability
  - Cards and UI elements use dark purple tones for consistency
  - Maintains purple/magenta accent colors (HSL 280, 85%, 60%)
- **Visual Effects**: Enhanced gradient effects in Hero section with purple glow

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript for the UI layer
- Wouter for lightweight client-side routing (Home and Admin pages)
- Vite as the build tool and development server

**UI Component Library**
- Shadcn/ui components built on Radix UI primitives
- Tailwind CSS for styling with custom design system
- CSS variables for theming (light/dark mode support)
- Design follows minimalist principles inspired by Dribbble/Behance portfolios

**State Management**
- TanStack Query (React Query) for server state management
- Local component state with React hooks
- React Hook Form with Zod validation for form handling

**Design System**
- Custom color palette with vibrant purple/magenta accents (280° 85% 60%)
- Inter font family for consistent typography
- Responsive grid layouts (mobile-first approach)
- Hover and active state elevation effects using CSS custom properties

### Backend Architecture

**Server Framework**
- Express.js running on Node.js
- RESTful API design pattern
- Middleware for logging, JSON parsing, and error handling

**API Endpoints Structure**
- `/api/profile` - GET/PUT for user profile management
- `/api/projects` - CRUD operations for portfolio projects
- `/api/skills` - CRUD operations for technical skills

**Data Validation**
- Zod schemas for runtime type validation
- Drizzle-zod integration for database schema validation
- Shared types between frontend and backend via `@shared` directory

**Development Tools**
- Hot module replacement via Vite in development
- Custom request logging middleware
- Error handling with standardized JSON responses

### Database Layer

**ORM & Database**
- Drizzle ORM for type-safe database operations
- Neon PostgreSQL (serverless) as the database provider
- WebSocket support for serverless connections
- Migration system via Drizzle Kit

**Schema Design**
- `users` table - Authentication data (username, password)
- `profile` table - Single profile record with personal information, contact details, and social links
- `projects` table - Portfolio projects with images, tags, URLs, and ordering
- `skills` table - Technical skills with icons, categories, and ordering
- UUID primary keys generated via PostgreSQL's `gen_random_uuid()`
- Timestamp fields for tracking updates

**Storage Pattern**
- Repository pattern with `IStorage` interface
- `DbStorage` class implementing CRUD operations
- Centralized database connection via `@db` alias

### Module Resolution & Aliases

**Path Mapping Strategy**
- `@/*` - Client source files
- `@shared/*` - Shared types and schemas
- `@db` - Database connection singleton
- `@assets` - Static assets and generated images

### Build & Deployment

**Production Build**
- Vite builds frontend to `dist/public`
- esbuild bundles server code to `dist/index.js`
- ESM module format throughout
- Platform-agnostic Node.js deployment

**Development Workflow**
- `npm run dev` - Development server with HMR
- `npm run build` - Production build
- `npm run db:push` - Database schema synchronization

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query** - Server state management and caching
- **wouter** - Lightweight routing library
- **express** - Web server framework
- **vite** - Build tool and dev server
- **drizzle-orm** - Type-safe ORM

### Database & Infrastructure
- **@neondatabase/serverless** - Serverless PostgreSQL driver
- **drizzle-kit** - Database migration tool
- **connect-pg-simple** - PostgreSQL session store (imported but not actively used in provided code)

### UI Component Libraries
- **@radix-ui/** - Unstyled, accessible component primitives (18+ packages)
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **react-icons** - Icon library (specifically `react-icons/si` for brand icons)
- **embla-carousel-react** - Carousel component
- **cmdk** - Command menu component

### Form & Validation
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolver for react-hook-form
- **zod** - Schema validation
- **drizzle-zod** - Drizzle to Zod schema conversion

### Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Error overlay for Replit
- **@replit/vite-plugin-cartographer** - Replit integration
- **@replit/vite-plugin-dev-banner** - Development banner
- **typescript** - Type checking
- **tsx** - TypeScript execution for development

### Utilities
- **date-fns** - Date manipulation
- **clsx** & **tailwind-merge** - Conditional class name utilities
- **nanoid** - Unique ID generation
- **ws** - WebSocket library for Neon serverless connections