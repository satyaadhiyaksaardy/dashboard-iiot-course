# HUSH - NICU Monitoring Dashboard

A real-time monitoring dashboard for Neonatal Intensive Care Units (NICU) that provides AI-powered infant cry analysis and comprehensive care management.

![HUSH Dashboard Overview](HUSH-NICU-Monitoring-Dashboard.png)

## Overview

HUSH is designed specifically for clinical environments, offering healthcare professionals a sophisticated yet intuitive interface to monitor infant well-being through advanced sound analysis and real-time status tracking.

### Dashboard Screenshots

<details>
<summary>Click to view more screenshots</summary>

**Main Dashboard**
![HUSH Main Dashboard](HUSH-NICU-Monitoring-Dashboard.png)

**Interactive Hover Details**
![HUSH Hover View](HUSH-NICU-Monitoring-Dashboard-hover.png)

**Detailed Infant Information**
![HUSH Detail View](HUSH-NICU-Monitoring-Dashboard-detail.png)

</details>

### Key Features

- **Real-time Infant Monitoring** - Live sound level tracking with AI-powered cry analysis
- **Status-Based Alerts** - Intelligent classification (Calm, Discomfort, Critical, Listening, Hunger)
- **Priority Queue System** - Automated alert prioritization for urgent care needs
- **Comprehensive Medical Records** - Complete infant profiles with vital signs and history
- **Clinical Dark Theme** - Optimized for low-light hospital environments
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nurse-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start development server (frontend)**
   ```bash
   npm run dev
   # or pnpm dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

5. **Start simple backend for live data**
   ```bash
   cd simple-backend
   npm install
   npm start
   # serves on http://localhost:8800 with SQLite + MQTT
   ```

## Tech Stack

- **Framework**: Next.js 14 with App Router (frontend)
- **Language**: TypeScript (frontend), JavaScript (simple-backend & simple-app-cry)
- **Styling**: Tailwind CSS v4 with custom design system
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React
- **Backend**: Express + MQTT + SQLite (simple-backend at :8800)
- **Analytics**: Vercel Analytics

## Dashboard Components

### Nursery Floor Plan
- Interactive grid layout showing all monitored infants
- Color-coded status indicators with hover details
- Real-time sound level displays and confidence scores (first infant can read live data from simple-backend `/api/status` via same-origin proxy `/api/live-status`)
- Click-through to detailed infant modals

### Priority Queue
- Top 3 urgent alerts requiring immediate attention
- Automatic sorting by severity (Critical > Discomfort/Hunger)
- Timestamp tracking and acknowledgment system

### Live Alert Feed
- Scrollable timeline of recent alerts and status changes
- Color-coded severity indicators
- Nurse acknowledgment tracking
- Real-time updates every 8 seconds

### Statistics Overview
- Total infant count and status distribution
- Visual progress indicators for each status category
- Real-time updates as conditions change

## Design System

### NICU-Optimized Colors
- **Calm**: Seafoam green - Normal/sleeping states
- **Discomfort**: Amber yellow - Attention needed
- **Critical**: Red - Pain/urgent alerts  
- **Listening**: Cyan blue - Active awareness

### Clinical Interface
- Deep navy background optimized for low-light environments
- Glassmorphism effects for modern, professional appearance
- High contrast ratios for accessibility compliance
- Smooth animations and transitions

## Responsive Layout

- **Desktop**: 2x2 grid layout with nursery floor plan as primary view
- **Tablet**: Optimized column layouts with proper spacing
- **Mobile**: Stacked vertical layout with touch-friendly controls

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Project Structure

```
├── app/                       # Next.js App Router
│   ├── api/live-status/route.ts # Proxy to simple-backend /api/status
│   ├── layout.tsx            # Root layout with fonts and theme
│   ├── page.tsx              # Main dashboard component (nursery floor plan, priority queue)
│   └── globals.css           # Global styles and design system
├── components/               # React components
│   ├── ui/                  # shadcn/ui components
│   └── sound-level-chart.tsx # Real-time sound visualization
├── lib/                      # Utilities and data
│   ├── utils.ts             # Helper functions
│   └── mock-data.ts         # Sample data and interfaces
├── hooks/                    # Custom React hooks
├── simple-backend/           # Express + MQTT + SQLite ingestor exposing /api/status, /api/history
```

## Security & Privacy

This application is designed for clinical environments and includes considerations for:

- Patient data privacy (currently uses mock data)
- Secure authentication integration points
- Audit trail capabilities for medical compliance
- Role-based access control framework

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Data Sources

- Default: realistic mock data with simulated updates (all infants).
- Live path: first infant on the floor plan can consume live status from `simple-backend` (`/api/status`) via the Next.js proxy `/api/live-status`; backend stores MQTT payloads into SQLite.
- Simulator: `simple-app-cry` UI publishes MQTT messages to the same topic used by `simple-backend`, letting you drive live updates manually.

### Environment
- `SIMPLE_BACKEND_URL`: server-side URL that `/api/live-status` should call (e.g., `http://localhost:8800`).
- `NEXT_PUBLIC_SIMPLE_BACKEND_URL`: optional client hint if you directly point the client (proxy preferred).
- `MQTT_BROKER` / `MQTT_TOPIC`: configure both simple-backend and simple-app-cry to the same broker/topic (defaults align with the sample backend).

---

**Important Medical Disclaimer**: This software is for demonstration purposes. Any production deployment in clinical environments must undergo proper medical device validation and regulatory approval.