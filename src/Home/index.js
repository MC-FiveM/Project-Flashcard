import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listDecks, deleteDeck } from "../utils/api";

function Home() {
  const [decks, setDecks] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    listDecks(controller.signal)
      .then(setDecks)
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, []);

  async function handleDelete(deckId) {
    const confirmed = window.confirm(
      "Delete this deck? You will not be able to recover it."
    );

    if (confirmed) {
      try {
        await deleteDeck(deckId);
        setDecks((currentDecks) =>
          currentDecks.filter((deck) => deck.id !== deckId)
        );
      } catch (error) {
        console.error(error);
      }
    }
  }

  return (
    <div>
      <Link to="/decks/new" className="btn btn-secondary mb-4">
        Create Deck
      </Link>

      {decks.map((deck) => (
        <div className="card mb-3" key={deck.id}>
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <h5 className="card-title">{deck.name}</h5>
              <span>{deck.cards?.length ?? 0} cards</span>
            </div>

            <p className="card-text">{deck.description}</p>

            <Link
              to={`/decks/${deck.id}`}
              className="btn btn-secondary mr-2"
            >
              View
            </Link>

            <Link
              to={`/decks/${deck.id}/study`}
              className="btn btn-primary mr-2"
            >
              Study
            </Link>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleDelete(deck.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;