# Quick Start Guide

## Get Your Kanban Board Running in 3 Steps

### Step 1: Install Dependencies
```bash
cd kanban-app
npm install
```

This installs:
- React & ReactDOM
- TypeScript
- dnd-kit (drag & drop library)
- All other necessary dependencies

### Step 2: Start Development Server
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

### Step 3: Start Using!
- **Add cards**: Click "+ Add Card" button
- **Edit cards**: Double-click any card title
- **Delete cards**: Click the × button
- **Move cards**: Drag and drop between columns

## That's It! 🎉

Your Kanban board is now running locally.

## Build for Production (Optional)
```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

## Project Overview

```
📦 kanban-app/
├── 📂 src/
│   ├── 📂 components/       ← React components
│   ├── 📂 styles/           ← CSS files
│   ├── 📂 types/            ← TypeScript types
│   └── 📄 App.tsx           ← Main app
├── 📂 public/
│   └── 📄 index.html
└── 📄 package.json          ← Dependencies
```

## Features Included

✅ Three columns: Todo, In Progress, Done
✅ Add/Delete cards
✅ Drag & drop between columns
✅ Inline editing (double-click)
✅ Fully responsive design
✅ TypeScript + React
✅ Clean component architecture

## Need Help?

See the full `README.md` for detailed documentation.
