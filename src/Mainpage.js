
import React, { useState } from "react";
import Card from "./Card";

function Mainpage() {

  const [cards, setCards] = useState([
    { id: 1, title: "Design login page", status: "upnext", date: "Feb 5", comments: 2, color: "blue" },
    { id: 2, title: "Fix navbar bug", status: "upnext", date: "Feb 6", comments: 1, color: "green" },
    { id: 3, title: "Dashboard UI", status: "review", date: "Feb 10", comments: 3, color: "yellow" },
  ]);

  const [newTitle, setNewTitle] = useState("");

  const addCard = () => {
    if (!newTitle) return;

    setCards([
      ...cards,
      {
        id: Date.now(),
        title: newTitle,
        status: "upnext",
        date: "Today",
        comments: 0,
        color: "blue"
      }
    ]);

    setNewTitle("");
  };

  const onDrop = (e, newStatus) => {
    const cardId = e.dataTransfer.getData("cardId");

    setCards(cards.map(card =>
      card.id === Number(cardId)
        ? { ...card, status: newStatus }
        : card
    ));
  };

  const allowDrop = (e) => e.preventDefault();

  return (
    <div>

      {/* ADD CARD */}
      <div className="add-card">
        <input
          type="text"
          placeholder="Enter card title..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button onClick={addCard}>+ Add Card</button>
      </div>

      <div className="board">

        <div className="column"
          onDragOver={allowDrop}
          onDrop={(e) => onDrop(e, "upnext")}
        >
          <h3>Up Next</h3>
          {cards.filter(c => c.status === "upnext")
            .map(card => <Card key={card.id} card={card} />)}
        </div>

        <div className="column"
          onDragOver={allowDrop}
          onDrop={(e) => onDrop(e, "review")}
        >
          <h3>For Review</h3>
          {cards.filter(c => c.status === "review")
            .map(card => <Card key={card.id} card={card} />)}
        </div>

        <div className="column"
          onDragOver={allowDrop}
          onDrop={(e) => onDrop(e, "done")}
        >
          <h3>Completed</h3>
          {cards.filter(c => c.status === "done")
            .map(card => <Card key={card.id} card={card} />)}
        </div>

      </div>
    </div>
  );
}

export default Mainpage;
