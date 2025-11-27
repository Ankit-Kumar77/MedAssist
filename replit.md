# MedAssist - Rural Healthcare Diagnosis System

## Overview

MedAssist is an AI-powered medical diagnosis assistant designed for rural healthcare centers in India. The application helps healthcare workers perform symptom analysis, generate differential diagnoses, and provide treatment recommendations using Google's Gemini AI. It features multi-lingual support (English, Hindi, Tamil, Telugu, Bengali), offline capabilities, and a healthcare-focused Material Design interface optimized for low-bandwidth environments.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool.

**Rationale**: React provides a component-based architecture ideal for building complex, interactive medical interfaces. TypeScript adds type safety crucial for medical data handling. Vite offers fast development builds and hot module replacement, essential for rapid iteration in healthcare applications.

**UI Component Library**: shadcn/ui built on Radix UI primitives with Tailwind CSS.

**Rationale**: shadcn/ui provides accessible, customizable components following Material Design principles. This system-based approach prioritizes trust, clarity, and universal accessibility—critical requirements for medical applications used by healthcare workers with varying technical literacy levels.

**Design System**: Custom "New York" style variant with healthcare-specific adaptations focused on professional, clean design with calm visual language. Uses Inter font family for exceptional medical data readability.

**State Management**: TanStack Query (React Query) for server state management with built-in caching and optimistic updates.

**Rationale**: Medical applications require robust data synchronization and caching strategies. React Query handles these concerns declaratively while providing offline-first capabilities through its cache layer.

**Routing**: Wouter for lightweight client-side routing.

**Rationale**: Lightweight routing solution (~1KB) appropriate for this single-page application with three main routes (Diagnosis, Patients, History).

**Internationalization**: Context-based language system supporting five languages (English, Hindi, Tamil, Telugu, Bengali) with custom translation dictionaries.

**Rationale**: Multi-lingual support is essential for rural Indian healthcare centers. Context API provides sufficient performance for this use case without external i18n library overhead.

**Offline Support**: LocalStorage-based caching layer for patients and diagnoses data.

**Rationale**: Rural healthcare centers often experience unreliable internet connectivity. The offline caching strategy ensures healthcare workers can access critical patient data even when connectivity is lost.

### Backend Architecture

**Framework**: Express.js with TypeScript in ESM mode.

**Rationale**: Express provides a minimal, flexible foundation for RESTful APIs. The ESM module system aligns with modern JavaScript practices and provides better tree-shaking capabilities.

**Development/Production Split**: Separate entry points (`index-dev.ts` and `index-prod.ts`) with Vite middleware integration in development.

**Rationale**: This architecture allows hot module replacement during development while serving static assets efficiently in production. The development server integrates Vite middleware for seamless frontend-backend development.

**API Structure**: RESTful endpoints organized by resource (patients, diagnoses) with Zod validation.

**Endpoints**:
- `GET/POST /api/patients` - Patient management
- `GET /api/patients/:id` - Individual patient retrieval
- `GET/POST /api/diagnoses` - Diagnosis records
- Symptom analysis and drug interaction checking endpoints

**Rationale**: RESTful design provides intuitive, predictable API patterns. Zod schemas (derived from Drizzle ORM schemas) ensure type-safe validation at runtime, critical for medical data integrity.

### Data Layer

**ORM**: Drizzle ORM with PostgreSQL dialect.

**Rationale**: Drizzle provides type-safe database queries with minimal runtime overhead. The tight integration with Zod allows sharing type definitions between database schema, API validation, and frontend types through the shared schema file.

**Database**: PostgreSQL via Neon serverless driver.

**Rationale**: PostgreSQL offers robust JSONB support for storing complex medical data structures (symptoms arrays, vital signs objects, treatment protocols). The Neon serverless driver is optimized for edge deployments and provides connection pooling essential for serverless environments.

**Schema Design**:
- **Patients table**: Core patient demographics (name, age, gender, weight, contact info)
- **Diagnoses table**: Complete diagnosis records with JSONB columns for symptoms, vital signs, differential diagnoses, and treatment protocols
- **Knowledge Base table**: Medical knowledge storage for future pattern matching

**Rationale**: JSONB columns store flexible medical data structures without rigid schema constraints while maintaining queryability. Foreign key relationships ensure referential integrity between patients and their diagnosis history.

**Data Storage Fallback**: In-memory storage implementation (`MemStorage`) for development/testing.

**Rationale**: Allows application testing without database provisioning. Includes sample data initialization for demonstration purposes.

### External Dependencies

**AI Service**: Google Gemini AI (via `@google/genai` SDK) using gemini-2.5-flash or gemini-2.5-pro models.

**Integration Points**:
- Diagnosis generation from symptoms and vital signs
- Drug interaction checking
- Medical reasoning and differential diagnosis

**Rationale**: Gemini provides state-of-the-art natural language understanding and medical reasoning capabilities. The API supports structured prompting for generating reliable medical recommendations with confidence scores and reasoning explanations.

**Authentication**: Session-based authentication using express-session with connect-pg-simple for PostgreSQL session storage.

**Rationale**: Session-based auth is appropriate for this healthcare application where security and audit trails are critical. PostgreSQL session storage ensures sessions persist across server restarts and enables horizontal scaling.

**Date Handling**: date-fns library for date formatting and manipulation.

**Rationale**: Lightweight, tree-shakeable alternative to moment.js. Provides localized date formatting essential for multi-lingual support.

**Form Handling**: React Hook Form with Hookform Resolvers for Zod integration.

**Rationale**: Performant form library using uncontrolled components minimizing re-renders. Zod resolver integration ensures frontend validation matches backend schemas, maintaining data consistency across the stack.

**Build Tools**: 
- Vite for frontend bundling and development server
- esbuild for backend bundling in production
- TypeScript compiler for type checking

**Rationale**: Vite's ESBuild-powered bundling provides fast development builds. esbuild bundles the backend with tree-shaking and minimal overhead for production deployments.