import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { KanbanCard } from './KanbanCard';
import { Column, Card } from '../types';
import '../styles/KanbanColumn.css';

interface KanbanColumnProps {
  column: Column;
  cards: Card[];
  onAddCard: (columnId: string) => void;
  onDeleteCard: (id: string) => void;
  onEditCard: (id: string, newTitle: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  cards,
  onAddCard,
  onDeleteCard,
  onEditCard,
}) => {
  const { setNodeRef } = useDroppable({
    id: column.id || '',
  });

  return (
    <div className="kanban-column" ref={setNodeRef}>
      <div className="column-header">
        <h3>{column.title}</h3>
        <span className="card-count">{cards.length}</span>
      </div>

      <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
        <div className="cards-container">
          {cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              onDelete={onDeleteCard}
              onEdit={onEditCard}
            />
          ))}
        </div>
      </SortableContext>

      <button className="add-card-btn" onClick={() => onAddCard(column.id || '')}>
        + Add Card
      </button>
    </div>
  );
};
