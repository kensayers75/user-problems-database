# User Problems Database - Project Requirements

## Overview
A web application for cataloging and managing user problems across different personas, enabling teams to track, filter, and analyze issues faced by buyers and engineers.

## Purpose
- Centralize user problem documentation
- Organize problems by persona type (Buyer, Engineer, Both)
- Categorize problems by theme for better organization
- Enable easy filtering and discovery of problems by persona and theme
- Provide a simple interface for adding and viewing problems

---

## Tech Stack

### Frontend
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS (recommended for rapid UI development)
- **Build Tool**: Vite (fast dev server and build)
- **State Management**: React Context API or Zustand (lightweight alternative to Redux)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **API**: RESTful API

### Database
- **ORM**: Prisma
- **Database**: SQLite (local development) with easy migration path to PostgreSQL for production

### Development Tools
- **Package Manager**: npm or pnpm
- **Linting**: ESLint + Prettier
- **Type Checking**: TypeScript

---

## Core Features

### 1. Add User Problem
- Form interface to submit new user problems
- Required fields:
  - Problem title/description
  - Persona type (dropdown: Buyer, Engineer, Both)
  - Theme (dropdown or multi-select)
  - Detailed description
- Optional fields:
  - Severity/Priority
  - Date reported
  - Additional tags
  - Status (New, Investigating, Resolved)

### 2. View Problems List
- Display all user problems in a clean, scannable format
- Show key information: title, persona, theme(s), brief description
- Visual indicators for themes (badges/chips with colors)
- Sortable columns (date, persona, priority, theme)
- Pagination or infinite scroll for large datasets

### 3. Filter by Persona & Theme
- **Persona Filter**: Buttons/dropdown for:
  - All problems
  - Buyer only
  - Engineer only
  - Both personas
- **Theme Filter**: Multi-select or toggle chips for themes
  - Select one or multiple themes
  - "All themes" option
- Active filter state clearly indicated
- Real-time filtering (no page reload)
- Combined filtering (e.g., show "Buyer problems with Authentication theme")

### 4. Problem Details
- Click on problem to view full details
- Edit capability (optional MVP feature)
- Delete capability with confirmation

---

## Data Model

### Problem Schema
```prisma
model Problem {
  id          String   @id @default(uuid())
  title       String
  description String
  persona     Persona
  themes      Theme[]  @relation("ProblemThemes")
  priority    Priority @default(MEDIUM)
  status      Status   @default(NEW)
  tags        String[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Theme {
  id          String    @id @default(uuid())
  name        String    @unique
  description String?
  color       String?   // For UI badge colors
  problems    Problem[] @relation("ProblemThemes")
  createdAt   DateTime  @default(now())
}

enum Persona {
  BUYER
  ENGINEER
  BOTH
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}

enum Status {
  NEW
  INVESTIGATING
  RESOLVED
  WONT_FIX
}
```

### Common Theme Examples
- Authentication & Login
- Performance & Speed
- Onboarding & Setup
- Pricing & Billing
- Integration & APIs
- User Interface & UX
- Data Management
- Security & Privacy
- Support & Documentation
- Mobile Experience

---

## User Interface

### Pages/Views
1. **Home/Dashboard** - Overview with quick stats and filters
2. **Add Problem** - Form page for submitting new problems
3. **Problems List** - Main view with filtering capabilities
4. **Problem Detail** - Individual problem view (modal or separate page)

### UI Components
- Navigation bar
- Problem card/list item with theme badges
- Filter controls (persona + theme multi-select)
- Add problem form with theme selector
- Theme management interface (add/edit themes)
- Problem detail modal/page
- Search bar (future enhancement)

---

## MVP Scope

### Phase 1 (Initial Release)
- ✅ Add problem form with required fields including themes
- ✅ Display problems list with theme badges
- ✅ Filter by persona (Buyer, Engineer, Both)
- ✅ Filter by theme (single or multiple themes)
- ✅ Basic theme management (add new themes)
- ✅ Pre-populate with common themes
- ✅ Basic styling and responsive design
- ✅ Local SQLite database with Prisma

### Phase 2 (Enhancements)
- Search functionality
- Edit existing problems
- Delete problems
- Theme statistics (problem count per theme)
- Export data (CSV/JSON)
- Dashboard with theme breakdown
- Advanced theme management (edit, delete, merge themes)

### Phase 3 (Advanced)
- User authentication
- Multi-user collaboration
- Comments/notes on problems
- Problem history/audit log
- Advanced analytics

---

## Project Structure
```
user-problems-db/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API calls
│   │   ├── types/         # TypeScript types
│   │   └── App.tsx
│   └── package.json
│
├── server/                # Node.js backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Route handlers
│   │   ├── prisma/        # Prisma schema & migrations
│   │   └── server.ts
│   └── package.json
│
└── README.md
```

---

## API Endpoints

### Problems
- `GET /api/problems` - Get all problems (with optional filters)
- `GET /api/problems/:id` - Get single problem
- `POST /api/problems` - Create new problem
- `PUT /api/problems/:id` - Update problem
- `DELETE /api/problems/:id` - Delete problem

### Themes
- `GET /api/themes` - Get all themes
- `GET /api/themes/:id` - Get single theme with problem count
- `POST /api/themes` - Create new theme
- `PUT /api/themes/:id` - Update theme
- `DELETE /api/themes/:id` - Delete theme (if no associated problems)

### Query Parameters
- `?persona=BUYER|ENGINEER|BOTH` - Filter by persona
- `?themes=theme1,theme2` - Filter by one or more theme IDs
- `?status=NEW|INVESTIGATING|RESOLVED` - Filter by status
- `?sort=createdAt|priority` - Sort results

---

## Success Criteria
- Users can successfully add problems with themes in under 30 seconds
- Filtering by persona and theme works instantly with no lag
- Theme badges are visually distinct and easy to scan
- Mobile-responsive design works on phones and tablets
- Clean, intuitive interface requires no documentation to use
- Data persists across sessions
- Users can easily identify patterns by viewing theme distribution

---

## Next Steps
1. Initialize project structure (React + Express)
2. Set up Prisma with SQLite
3. Create database schema and run migrations
4. Build API endpoints
5. Create React components and pages
6. Implement filtering logic
7. Style with Tailwind CSS
8. Test and refine

---

## Notes
- Start with SQLite for simplicity (single file database)
- Keep UI minimal and focused on core functionality
- Prioritize usability over features in MVP
- Consider adding problem ID or reference numbers for easy lookup
