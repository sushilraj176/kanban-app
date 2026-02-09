import { create } from 'zustand';
import { Card, Column, KanbanData } from '../types';

interface KanbanStore extends KanbanData {
  // Actions
  addCard: (columnId: string) => void;
  deleteCard: (cardId: string) => void;
  editCard: (cardId: string, newTitle: string) => void;
  moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => void;
}

// Initial mock data
const initialData: KanbanData = {
  columns: [
    { id: 'todo', title: 'Todo' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' },
  ],
  cards: [
    { id: '1', title: 'Design new landing page', columnId: 'todo' },
    { id: '2', title: 'Update documentation', columnId: 'todo' },
    { id: '3', title: 'Implement user authentication', columnId: 'in-progress' },
    { id: '4', title: 'Fix responsive layout bugs', columnId: 'in-progress' },
    { id: '5', title: 'Setup CI/CD pipeline', columnId: 'done' },
    { id: '6', title: 'Create project roadmap', columnId: 'done' },
  ],
};

export const useKanbanStore = create<KanbanStore>((set) => ({
  ...initialData,

  // Add a new card to a specific column
  addCard: (columnId: string) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title: 'New Task',
      columnId,
    };

    set((state) => ({
      cards: [...state.cards, newCard],
    }));
  },

  // Delete a card by ID
  deleteCard: (cardId: string) => {
    set((state) => ({
      cards: state.cards.filter((card) => card.id !== cardId),
    }));
  },

  // Edit a card's title
  editCard: (cardId: string, newTitle: string) => {
    set((state) => ({
      cards: state.cards.map((card) =>
        card.id === cardId ? { ...card, title: newTitle } : card
      ),
    }));
  },

  // Move a card to a new column and position
  moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => {
    set((state) => {
      const newCards = [...state.cards];
      const cardIndex = newCards.findIndex((card) => card.id === cardId);
      
      if (cardIndex === -1) return state;

      const card = newCards[cardIndex];

      // Remove card from old position
      newCards.splice(cardIndex, 1);

      // Update card's column
      card.columnId = targetColumnId;

      // Calculate new position in the target column
      const targetColumnCards = newCards.filter((c) => c.columnId === targetColumnId);
      const globalTargetIndex =
        targetIndex >= 0 && targetIndex < targetColumnCards.length
          ? newCards.indexOf(targetColumnCards[targetIndex])
          : newCards.length;

      // Insert at new position
      newCards.splice(globalTargetIndex >= 0 ? globalTargetIndex : newCards.length, 0, card);

      return { cards: newCards };
    });
  },
}));
