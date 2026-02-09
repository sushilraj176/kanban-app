import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { KanbanColumn } from './KanbanColumn';
import { Card } from '../types';
import { useKanbanStore } from '../store/kanbanStore';
import '../styles/KanbanBoard.css';

export const KanbanBoard: React.FC = () => {
  // Get state and actions from Zustand store
  const columns = useKanbanStore((state) => state.columns);
  const cards = useKanbanStore((state) => state.cards);
  const addCard = useKanbanStore((state) => state.addCard);
  const deleteCard = useKanbanStore((state) => state.deleteCard);
  const editCard = useKanbanStore((state) => state.editCard);
  const moveCard = useKanbanStore((state) => state.moveCard);

  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = cards.find((c) => c.id === active.id);
    setActiveCard(card || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over) return;

    const activeCard = cards.find((c) => c.id === active.id);
    if (!activeCard) return;

    // Check if dropped over another card
    const overCard = cards.find((c) => c.id === over.id);

    let targetColumnId: string;
    let targetIndex: number;

    if (overCard) {
      // Dropped over a card
      targetColumnId = overCard.columnId;
      targetIndex = cards.filter((c) => c.columnId === targetColumnId).indexOf(overCard);
    } else {
      // Dropped over a column
      targetColumnId = over.id as string;
      targetIndex = cards.filter((c) => c.columnId === targetColumnId).length;
    }

    if (active.id === over.id) return;

    // Use Zustand store action to move card
    moveCard(active.id as string, targetColumnId, targetIndex);
  };

  return (
    <div className="kanban-board">
      <header className="board-header">
        <h1>Kanban Board</h1>
        <p className="board-subtitle">Organize your tasks efficiently</p>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="columns-container">
          {columns.map((column) => {
            const columnCards = cards.filter((card) => card.columnId === column.id);
            return (
              <KanbanColumn
                key={column.id}
                column={column}
                cards={columnCards}
                onAddCard={addCard}
                onDeleteCard={deleteCard}
                onEditCard={editCard}
              />
            );
          })}
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="kanban-card dragging">
              <div className="card-content">
                <span className="card-title">{activeCard.title}</span>
              </div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};
