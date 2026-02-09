# Zustand State Management Guide

## What is Zustand?

Zustand is a lightweight state management library for React that provides a simple and intuitive API without the boilerplate of Redux or the complexity of Context API.

**Benefits:**
- 🪶 Tiny bundle size (~1KB)
- 🚀 No providers needed
- 💡 Minimal boilerplate
- 🎯 TypeScript-first
- ⚡ Excellent performance
- 🧪 Easy to test

## Store Structure

### Location: `src/store/kanbanStore.ts`

```typescript
import { create } from 'zustand';
import { Card, Column, KanbanData } from '../types';

interface KanbanStore extends KanbanData {
  // State
  columns: Column[];
  cards: Card[];
  
  // Actions
  addCard: (columnId: string) => void;
  deleteCard: (cardId: string) => void;
  editCard: (cardId: string, newTitle: string) => void;
  moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => void;
}

export const useKanbanStore = create<KanbanStore>((set) => ({
  // Initial state
  columns: [...],
  cards: [...],
  
  // Actions
  addCard: (columnId) => set((state) => ({
    cards: [...state.cards, newCard]
  })),
  
  deleteCard: (cardId) => set((state) => ({
    cards: state.cards.filter(card => card.id !== cardId)
  })),
  
  // ... more actions
}));
```

## Using the Store in Components

### 1. Import the Hook

```typescript
import { useKanbanStore } from '../store/kanbanStore';
```

### 2. Select State and Actions

**Option A: Select Everything (Simple)**
```typescript
const { columns, cards, addCard, deleteCard } = useKanbanStore();
```

**Option B: Selective Subscription (Optimized)**
```typescript
// Only re-render when cards change
const cards = useKanbanStore((state) => state.cards);

// Only get the action
const addCard = useKanbanStore((state) => state.addCard);
```

### 3. Use in Your Component

```typescript
export const KanbanBoard: React.FC = () => {
  // Get state
  const columns = useKanbanStore((state) => state.columns);
  const cards = useKanbanStore((state) => state.cards);
  
  // Get actions
  const addCard = useKanbanStore((state) => state.addCard);
  const deleteCard = useKanbanStore((state) => state.deleteCard);
  const editCard = useKanbanStore((state) => state.editCard);
  const moveCard = useKanbanStore((state) => state.moveCard);
  
  // Use them!
  return (
    <button onClick={() => addCard('todo')}>
      Add Card
    </button>
  );
};
```

## Store Actions Explained

### 1. addCard(columnId: string)
Creates a new card in the specified column.

```typescript
addCard: (columnId: string) => {
  const newCard: Card = {
    id: `card-${Date.now()}`,
    title: 'New Task',
    columnId,
  };

  set((state) => ({
    cards: [...state.cards, newCard],
  }));
}
```

**Usage:**
```typescript
const addCard = useKanbanStore((state) => state.addCard);
addCard('todo'); // Adds card to Todo column
```

### 2. deleteCard(cardId: string)
Removes a card by ID.

```typescript
deleteCard: (cardId: string) => {
  set((state) => ({
    cards: state.cards.filter((card) => card.id !== cardId),
  }));
}
```

**Usage:**
```typescript
const deleteCard = useKanbanStore((state) => state.deleteCard);
deleteCard('card-123'); // Deletes card with ID 'card-123'
```

### 3. editCard(cardId: string, newTitle: string)
Updates a card's title.

```typescript
editCard: (cardId: string, newTitle: string) => {
  set((state) => ({
    cards: state.cards.map((card) =>
      card.id === cardId ? { ...card, title: newTitle } : card
    ),
  }));
}
```

**Usage:**
```typescript
const editCard = useKanbanStore((state) => state.editCard);
editCard('card-123', 'Updated Title');
```

### 4. moveCard(cardId, targetColumnId, targetIndex)
Moves a card to a new column and position.

```typescript
moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => {
  set((state) => {
    const newCards = [...state.cards];
    const cardIndex = newCards.findIndex((card) => card.id === cardId);
    const card = newCards[cardIndex];
    
    // Remove from old position
    newCards.splice(cardIndex, 1);
    
    // Update column
    card.columnId = targetColumnId;
    
    // Insert at new position
    newCards.splice(targetIndex, 0, card);
    
    return { cards: newCards };
  });
}
```

**Usage:**
```typescript
const moveCard = useKanbanStore((state) => state.moveCard);
moveCard('card-123', 'in-progress', 2); // Move to In Progress, position 2
```

## Performance Optimization

### Selective Subscriptions

Zustand only re-renders components when the selected state changes.

**❌ Bad (Re-renders on any state change):**
```typescript
const store = useKanbanStore();
// Component re-renders whenever ANY part of store changes
```

**✅ Good (Re-renders only when cards change):**
```typescript
const cards = useKanbanStore((state) => state.cards);
// Component only re-renders when cards change
```

**✅ Even Better (Multiple selections):**
```typescript
const columns = useKanbanStore((state) => state.columns);
const cards = useKanbanStore((state) => state.cards);
const addCard = useKanbanStore((state) => state.addCard);
// Component re-renders when columns OR cards change
// Action functions are stable and don't cause re-renders
```

### Using Shallow Equality

For selecting multiple values:

```typescript
import { shallow } from 'zustand/shallow';

const { cards, addCard } = useKanbanStore(
  (state) => ({ cards: state.cards, addCard: state.addCard }),
  shallow
);
```

## Debugging

### DevTools

Zustand works with Redux DevTools:

```typescript
import { devtools } from 'zustand/middleware';

export const useKanbanStore = create<KanbanStore>()(
  devtools(
    (set) => ({
      // ... your store
    }),
    { name: 'KanbanStore' }
  )
);
```

### Logging

Add custom logging:

```typescript
addCard: (columnId: string) => {
  console.log('Adding card to column:', columnId);
  set((state) => {
    const newState = { cards: [...state.cards, newCard] };
    console.log('New state:', newState);
    return newState;
  });
}
```

## Testing

### Testing the Store

```typescript
import { renderHook, act } from '@testing-library/react';
import { useKanbanStore } from './kanbanStore';

test('adds a card', () => {
  const { result } = renderHook(() => useKanbanStore());
  
  act(() => {
    result.current.addCard('todo');
  });
  
  expect(result.current.cards).toHaveLength(7); // 6 initial + 1 new
});
```

### Testing Components

```typescript
import { render, screen } from '@testing-library/react';
import { useKanbanStore } from '../store/kanbanStore';

// Reset store before each test
beforeEach(() => {
  useKanbanStore.setState({
    cards: [],
    columns: [...]
  });
});
```

## Common Patterns

### Pattern 1: Reset State

```typescript
// Add to store
reset: () => set(initialData)

// Usage
const reset = useKanbanStore((state) => state.reset);
reset(); // Resets to initial state
```

### Pattern 2: Computed Values

```typescript
// In component
const todoCards = useKanbanStore(
  (state) => state.cards.filter(c => c.columnId === 'todo')
);
```

### Pattern 3: Persist State

```typescript
import { persist } from 'zustand/middleware';

export const useKanbanStore = create<KanbanStore>()(
  persist(
    (set) => ({
      // ... your store
    }),
    { name: 'kanban-storage' }
  )
);
```

## Migration from useState

### Before (useState)

```typescript
const [cards, setCards] = useState([]);

const addCard = (columnId) => {
  setCards([...cards, newCard]);
};

// Pass down props
<Column cards={cards} onAddCard={addCard} />
```

### After (Zustand)

```typescript
// In store
addCard: (columnId) => set((state) => ({
  cards: [...state.cards, newCard]
}))

// In component
const cards = useKanbanStore((state) => state.cards);
const addCard = useKanbanStore((state) => state.addCard);

// No prop drilling!
<Column /> // Column can access store directly
```

## Benefits in This Project

1. **No Prop Drilling**: Actions available anywhere without passing props
2. **Centralized Logic**: All state updates in one place
3. **Easy Testing**: Store is independent of components
4. **TypeScript**: Full type safety for state and actions
5. **Performance**: Selective subscriptions prevent unnecessary re-renders
6. **Simplicity**: Much less code than Redux or Context API

## Resources

- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [TypeScript Usage](https://docs.pmnd.rs/zustand/guides/typescript)

---

**Key Takeaway**: Zustand gives you Redux-like power with useState-like simplicity!
