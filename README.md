# VIB Project Management System

Modern web application mockup demo for Power Apps-based customer and project management system.

## 🎨 Design Features

### Branding
- **Primary Color**: VIB Blue (#0066CC) - Professional blue from VIB logo
- **Accent Color**: VIB Orange (#FF8C42, #FFB74D) - Vibrant orange from butterfly logo
- **Typography**: Inter font family for modern, professional look
- **Screen Ratio**: 16:9 (1920x1080px) optimized
- **No Scroll Design**: All content fits within one viewport

### Key Features

1. **My Tasks** (Default View)
   - Task management with phase-based organization
   - Progress tracking with visual indicators
   - Status badges: Completed, In Progress, Pending, Overdue
   - Filter by Phase and Status
   - Summary cards with key metrics

2. **Customer Management**
   - Card-based customer overview
   - Customer status: Golive, In Progress, Upcoming
   - Phase tracking and PIC assignment
   - Progress visualization

3. **Customer Lifecycle**
   - Horizontal pipeline visualization
   - 8-phase lifecycle: Lead → Contact → Initiation → Planning → Execution → Monitor & Control → Closing → Golive
   - Deliverables for each phase
   - Visual phase completion indicators

4. **Dashboard**
   - KPI cards with key metrics
   - Recent projects overview
   - Upcoming milestones
   - Power BI integration placeholder

5. **Reports**
   - Report categories
   - Power BI dashboard embed placeholder
   - Export functionality

6. **Knowledge Base**
   - Document categorization: FAQ, Salekit, Templates, Guidelines, Other Documents
   - Quick search functionality
   - Download and preview options

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 18** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework with custom VIB color scheme
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top navigation bar with VIB branding
│   └── Sidebar.jsx         # Left sidebar navigation
├── pages/
│   ├── Dashboard.jsx       # Overview with KPIs and metrics
│   ├── MyTasks.jsx         # Task management (default view)
│   ├── Customers.jsx       # Customer management cards
│   ├── Lifecycle.jsx       # Customer lifecycle pipeline
│   ├── Reports.jsx         # Reports and Power BI integration
│   └── KnowledgeBase.jsx   # Document repository
├── App.jsx                 # Main application component
├── index.css               # Global styles and Tailwind config
└── main.jsx                # Application entry point
```

## 🎯 Key Design Principles

1. **No Scroll Interface**: All content fits in viewport using overflow handling within components
2. **VIB Brand Consistency**: Uses official VIB colors throughout
3. **Professional Look**: Clean, modern design suitable for enterprise use
4. **Responsive Components**: Internal scrolling in tables and lists
5. **Intuitive Navigation**: Clear sidebar with active state indicators

## 🎨 Color Palette

```css
VIB Blue Primary: #0066CC
VIB Blue Dark: #004C99
VIB Blue Light: #CCE5FF
VIB Blue Ultralight: #E5F2FF

VIB Orange: #FF8C42
VIB Orange Light: #FFB74D
VIB Orange Ultralight: #FFE8CC
VIB Orange Pale: #FFF4E6

Status Colors:
- Completed: #10B981 (Green)
- In Progress: #FF8C42 (Orange)
- Overdue: #EF4444 (Red)
- Pending: #94A3B8 (Gray)
```

## 📱 Screen Specifications

- **Resolution**: 1920x1080px (16:9)
- **Layout**: Fixed header (70px) + Sidebar (240px) + Main content
- **Scroll**: Disabled on body, enabled within specific components

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the VIB color scheme:

```javascript
colors: {
  vib: {
    blue: {
      DEFAULT: '#0066CC',
      // ... customize as needed
    }
  }
}
```

### Adding New Views
1. Create new component in `src/pages/`
2. Import in `App.jsx`
3. Add to `renderView()` switch statement
4. Add menu item to `Sidebar.jsx`

## 📄 License

This is a demo mockup project for VIB Project Management System.

## 👥 Development

Built with React + Tailwind CSS for modern, professional project management interface.
