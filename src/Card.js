
import React from "react";

function Card({ card }) {

  const dragStart = (e) => {
    e.dataTransfer.setData("cardId", card.id);
  };

  return (
    <div
      className="trello-card"
      draggable
      onDragStart={dragStart}
    >
      <div className={`label ${card.color}`}></div>

      <p className="card-title">{card.title}</p>

      <div className="card-footer">
        <span>📅 {card.date}</span>
        <span>💬 {card.comments}</span>
      </div>
    </div>
  );
}

export default Card;
