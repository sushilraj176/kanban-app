# Kanban Board - React + TypeScript + Zustand

A professional, production-ready Kanban board built with React, TypeScript, and Zustand for state management, featuring dnd-kit for drag-and-drop functionality.

## 🎯 Features

### ✅ Core Requirements Met

1. **Three Default Columns**
   - Todo
   - In Progress
   - Done

2. **Add / Delete Cards**
   - ✅ Add new cards to any column with the "+ Add Card" button
   - ✅ Delete existing cards with the × button

3. **Move Cards Between Columns**
   - ✅ Smooth drag & drop across columns
   - ✅ Reorder cards within the same column
   - ✅ Preserves card order perfectly

4. **Editable Card Title**
   - ✅ Double-click any card to edit inline
   - ✅ Press Enter to save or Escape to cancel
   - ✅ Click outside to save automatically

5. **Responsive Layout**
   - ✅ Desktop: 3 columns side-by-side
   - ✅ Tablet: 2 columns side-by-side
   - ✅ Mobile: 1 column (stacked vertically)

6. **Technical Standards**
   - ✅ React 18 with TypeScript
   - ✅ **Zustand for state management** - Clean, minimal boilerplate
   - ✅ Clean component architecture: Board → Column → Card
   - ✅ dnd-kit for accessible drag-and-drop
   - ✅ Proper TypeScript types and interfaces

## 📁 Project Structure

```
kanban-app/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── KanbanBoard.tsx     # Main board component
│   │   ├── KanbanColumn.tsx    # Column component
│   │   └── KanbanCard.tsx      # Card component
│   ├── store/
│   │   └── kanbanStore.ts      # Zustand state management store
│   ├── styles/
│   │   ├── KanbanBoard.css     # Board styles
│   │   ├── KanbanColumn.css    # Column styles
│   │   └── KanbanCard.css      # Card styles
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── App.tsx                 # Root component
│   ├── App.css                 # Global app styles
│   ├── index.tsx               # Entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd kanban-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser:**
   The app will automatically open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` folder.

## 🎮 How to Use

### Adding Cards
1. Click the **"+ Add Card"** button at the bottom of any column
2. A new card titled "New Task" appears
3. Double-click to edit the title immediately

### Editing Cards
1. **Double-click** on any card title to enter edit mode
2. Type your new text
3. Press **Enter** to save or **Escape** to cancel
4. Click outside the input to save automatically

### Deleting Cards
1. Hover over a card to reveal the **×** button
2. Click it to delete the card instantly

### Moving Cards
1. **Click and hold** on any card
2. **Drag** to your desired position
3. **Drop** to place:
   - Drop on another card to insert before it
   - Drop on empty column space to add at the end
4. Cards maintain their order when moved

## 🏗️ Component Architecture

### Type System (`src/types/index.ts`)
```typescript
interface Card {
  id: string;
  title: string;
  columnId: string;
}

interface Column {
  id: string;
  title: string;
}

interface KanbanData {
  columns: Column[];
  cards: Card[];
}
```

### Component Hierarchy

```
<KanbanBoard />                  // Consumes Zustand store
  └── <DndContext>              // Drag & drop provider
        ├── <KanbanColumn />    // Receives store actions as props
        │     └── <SortableContext>
        │           └── <KanbanCard /> (multiple)
        │
        ├── <KanbanColumn />
        │     └── ...
        │
        └── <DragOverlay />

Zustand Store (Global State)
  ├── columns: Column[]
  ├── cards: Card[]
  └── Actions:
        ├── addCard()
        ├── deleteCard()
        ├── editCard()
        └── moveCard()
```

### Zustand Store (`src/store/kanbanStore.ts`)

The heart of state management:

```typescript
interface KanbanStore {
  // State
  columns: Column[];
  cards: Card[];
  
  // Actions
  addCard: (columnId: string) => void;
  deleteCard: (cardId: string) => void;
  editCard: (cardId: string, newTitle: string) => void;
  moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => void;
}
```

**Why Zustand?**
- ✅ Minimal boilerplate (no providers, no reducers)
- ✅ TypeScript-first design
- ✅ Excellent performance with selective subscriptions
- ✅ Small bundle size (~1KB)
- ✅ Easy to test and debug
- ✅ No Context API wrapper needed

## 🎨 Customization

### Changing Initial Data

Edit `src/store/kanbanStore.ts`:

```typescript
const initialData: KanbanData = {
  columns: [
    { id: 'todo', title: 'Todo' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' },
  ],
  cards: [
    { id: '1', title: 'Your custom task', columnId: 'todo' },
    // Add more cards...
  ],
};
```

### Styling

Each component has its own CSS file in `src/styles/`:

- `KanbanBoard.css` - Overall layout and responsiveness
- `KanbanColumn.css` - Column appearance
- `KanbanCard.css` - Card styles and interactions

### Color Scheme

Current Trello-inspired palette:
- Background: `#f5f6f8`
- Column background: `#ebecf0`
- Card background: `white`
- Primary text: `#172b4d`
- Secondary text: `#5e6c84`
- Accent color: `#0079bf`

## 📱 Responsive Breakpoints

- **Desktop** (>1024px): 3 columns in grid
- **Tablet** (641px - 1024px): 2 columns in grid
- **Mobile** (<640px): 1 column (vertical stack)

## 🔧 Technologies Used

- **React 18** - UI library
- **TypeScript 4.9+** - Type safety
- **Zustand 4.4+** - State management (lightweight, no boilerplate)
- **dnd-kit** - Drag and drop
  - `@dnd-kit/core` - Core functionality
  - `@dnd-kit/sortable` - Sortable lists
  - `@dnd-kit/utilities` - Helper utilities
- **CSS3** - Styling with Grid and Flexbox
- **React Scripts 5** - Build tooling

## ✨ Key Features Explained

### Drag & Drop Implementation

Using **dnd-kit** for:
- Accessibility (keyboard support)
- Touch device support
- Smooth animations
- Collision detection
- Visual feedback with overlay

### State Management

Zustand provides clean, minimal state management:
- Global store accessible from any component
- No Context providers needed
- Selective subscriptions for optimal performance
- Actions co-located with state

### Type Safety

Full TypeScript coverage:
- Interfaces for all data structures
- Typed props for all components
- Type-safe event handlers
- Zustand store fully typed

## 🚧 Future Enhancements

Potential features to add:

- [ ] LocalStorage persistence
- [ ] Backend API integration
- [ ] Card descriptions and metadata
- [ ] Due dates and priorities
- [ ] Labels and tags
- [ ] Search and filter functionality
- [ ] Multiple board support
- [ ] User authentication
- [ ] Real-time collaboration
- [ ] Dark mode
- [ ] Export/Import functionality

## 📝 Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
**Note: this is a one-way operation!** Ejects from Create React App.

## 🐛 Troubleshooting

### Issue: Cards not dragging smoothly
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Clear browser cache and reload

### Issue: Styles not loading
- Check that all CSS files are imported correctly
- Verify file paths in import statements

### Issue: TypeScript errors
- Run `npm install` to ensure all dependencies are installed
- Check `tsconfig.json` for correct configuration

## 📄 License

MIT License - Free to use for personal and commercial projects

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For questions or issues:
- Check the documentation above
- Review the code comments
- Refer to [React docs](https://react.dev/)
- Check [dnd-kit docs](https://docs.dndkit.com/)

---

Built with ❤️ using React, TypeScript, and dnd-kit
