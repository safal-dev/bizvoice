

# BizDataVoice - AI Voice Telephony SaaS Platform

## Overview
A modern, enterprise-grade AI voice telephony platform with a clean, minimal design inspired by Stripe, Linear, and Retell AI. Built as a UI prototype with mock data, ready for LiveKit Cloud integration.

---

## Design System

### Brand Identity
- **Primary Color**: Teal/Cyan (#14B8A6) - fresh, innovative, stands out
- **Base Palette**: Neutral grays (slate/charcoal/white)
- **Typography**: Inter font family with clear hierarchy
- **Border Radius**: Subtle rounded corners (8px)
- **Shadows**: Soft, layered shadows for depth

---

## Core Features

### 1. Global Layout & Navigation

**Persistent Sidebar**
- Dashboard (home icon)
- Phone Numbers (phone icon)
- Agents (bot icon)
- Campaigns (megaphone icon)
- Analytics (chart icon)
- Recordings (play icon)
- Settings (gear icon)
- Collapsible with mini-mode (icons only)
- Active state highlighting

**Top Header Bar**
- Page title & breadcrumbs
- Global search
- Notifications bell
- User avatar dropdown

---

### 2. Dashboard - Command Center

**Key Metrics Cards**
- Active Agents (count with status indicator)
- Active Campaigns (running vs. completed)
- Total Calls Today (with trend arrow)
- Success Rate (percentage with mini chart)

**Quick Actions Panel**
- "Create New Agent" button
- "Start Campaign" button
- "Add Phone Number" button

**Recent Activity Feed**
- Latest calls with status badges
- Campaign completions
- Agent updates

**At-a-Glance Charts**
- Call volume (last 7 days)
- Success rate trend
- Peak calling hours

---

### 3. Phone Number Management

**Main List View**
- Data table with columns:
  - Phone Number (formatted)
  - Country (flag + code)
  - Type badge (Purchased / SIP)
  - Status indicator (Active / Inactive)
  - Assigned Agent (linked name)
  - Created Date
  - Actions menu (View / Edit / Disconnect)
- Search & filter controls
- Primary CTA: "+ Add Phone Number"

**Add Phone Number Modal (Tabbed)**
- **Tab 1: Buy a Number**
  - Country dropdown selector
  - Number type (local/toll-free/mobile)
  - Available numbers list with pricing
  - One-click purchase button
  
- **Tab 2: Connect via SIP**
  - SIP URI input field
  - Username/password fields
  - "Test Connection" button
  - Success/error feedback states

**Number Detail Panel (Slide-over)**
- Full configuration view
- Call history for this number
- Reassign agent option

---

### 4. AI Agent Builder

**Agent List View**
- Card grid layout (responsive)
- Each card shows:
  - Agent name & avatar
  - Voice preview (play button)
  - Status badge (Draft / Active)
  - Assigned numbers count
  - Last updated timestamp
  - Quick actions (Edit / Duplicate / Delete)
- Primary CTA: "+ Create Agent"

**Create/Edit Agent - Multi-Step Flow**

**Step 1: Basics**
- Agent name input
- Purpose selector (Sales, Support, Reminder, Survey, Custom)
- Brief description

**Step 2: Context & Instructions**
- Large rich text editor
- Placeholder with helpful examples
- Side panel with tips:
  - "Tell the agent its personality"
  - "Define what to say and avoid"
  - "Set conversation goals"
- Character/word count

**Step 3: Voice Selection**
- Voice cards with:
  - Voice name
  - Gender & accent tags
  - Preview play button
  - Waveform visualization
- Selected state styling

**Step 4: Test Agent**
- Simulated call interface
- Start/stop test button
- Live transcript display
- Audio playback
- Success/failure indicators
- "Try saying..." suggestions

**Footer Actions**
- Save as Draft
- Previous/Next step navigation
- Activate Agent (final step)

---

### 5. Campaign Management

**Campaign List View**
- Data table with columns:
  - Campaign Name
  - Agent Used (linked)
  - Total Numbers
  - Status badge (Draft / Scheduled / Running / Completed / Paused)
  - Progress bar (calls completed)
  - Created Date
  - Actions menu
- Filters: Status, Date range, Agent
- Primary CTA: "+ Create Campaign"

**Create Campaign - Wizard Flow**

**Step 1: Campaign Details**
- Campaign name (required)
- Description (optional)
- Schedule options (Start now / Schedule for later)
- Date/time picker if scheduled

**Step 2: Select Agent**
- Agent cards with selection state
- Preview panel showing agent details
- "Create new agent" link

**Step 3: Upload Phone Numbers**
- Drag-and-drop CSV upload zone
- File format requirements
- Validation preview table:
  - Valid numbers (green checkmarks)
  - Invalid numbers (red with error message)
  - Duplicate detection
- Number count summary
- Option to download template

**Step 4: Review & Launch**
- Campaign summary card
- Agent info recap
- Number count confirmation
- Estimated duration
- Primary CTAs:
  - "Start Campaign Now"
  - "Schedule Campaign"
  - "Save as Draft"

**Campaign Detail View**
- Real-time progress dashboard
- Pause/Resume controls
- Call breakdown stats
- Live call feed

---

### 6. Analytics & Insights

**Analytics Dashboard**
- Date range picker
- Campaign filter dropdown

**Summary Metrics (Cards)**
- Total Calls
- Calls Received
- Calls Not Received
- Average Duration
- Success Rate (prominent)

**Visualization Charts**
- Call volume over time (area chart)
- Success rate by campaign (bar chart)
- Call duration distribution (histogram)
- Peak hours heatmap

**Campaign Performance Table**
- Sortable columns
- Click to drill down

**Campaign Detail View (On Click)**

**Header Section**
- Campaign name & status
- Agent used
- Date range

**Top Summary Cards**
- Total numbers dialed
- Calls received
- Calls not received
- Completion rate (circular progress)

**Call List Table**
- Phone Number
- Status badge (Received / Not Received / Voicemail)
- Call Duration
- AI Summary (expandable)
- Recording player (inline)
- Timestamp
- Actions:
  - Play recording
  - Download audio
  - View full transcript

**Recording Playback**
- Waveform visualization
- Playback controls
- Transcript synchronized highlighting
- Download button

---

### 7. UX Micro-Interactions & States

**Loading States**
- Skeleton loaders for tables and cards
- Subtle shimmer animations
- Spinner for actions

**Empty States**
- Friendly illustrations
- Clear messaging ("No agents yet")
- Primary action button

**Success/Error Feedback**
- Toast notifications (bottom-right)
- Inline validation messages
- Confirmation modals for destructive actions

**Hover & Focus States**
- Subtle scale on cards
- Border color changes
- Clear focus rings for accessibility

---

## Pages Summary

1. `/` - Dashboard
2. `/phone-numbers` - Phone Number List
3. `/agents` - Agent List
4. `/agents/new` - Create Agent (multi-step)
5. `/agents/:id` - Edit Agent
6. `/campaigns` - Campaign List
7. `/campaigns/new` - Create Campaign (wizard)
8. `/campaigns/:id` - Campaign Detail
9. `/analytics` - Analytics Dashboard
10. `/recordings` - All Recordings
11. `/settings` - App Settings

---

## Technical Approach

- **Routing**: React Router for navigation
- **State**: React useState/useContext for local state, mock data services
- **Styling**: Tailwind CSS with teal accent color
- **Components**: shadcn/ui component library
- **Charts**: Recharts for analytics visualizations
- **Forms**: React Hook Form with Zod validation
- **Mock Data**: Realistic sample data for all views

---

## Deliverables

A fully interactive UI prototype with:
- Complete navigation structure
- All major screens and flows
- Realistic mock data
- Proper loading, empty, and error states
- Responsive design (desktop-first, mobile-friendly)
- Ready for LiveKit Cloud and backend integration

