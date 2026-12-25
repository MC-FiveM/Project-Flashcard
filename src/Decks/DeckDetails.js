import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { readDeck, deleteDeck, deleteCard } from "../utils/api";

function DeckDetails() {
  const { deckId } = useParams();
  const navigate = useNavigate();

  const [deck, setDeck] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    readDeck(deckId, controller.signal)
      .then(setDeck)
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [deckId]);

  async function handleDeleteDeck() {
    const confirmed = window.confirm(
      "Delete this deck? You will not be able to recover it."
    );

    if (confirmed) {
      try {
        await deleteDeck(deckId);
        navigate("/");
      } catch (error) {
        console.error(error);
      }
    }
  }

  async function handleDeleteCard(cardId) {
    const confirmed = window.confirm(
      "Delete this card? You will not be able to recover it."
    );

    if (confirmed) {
      try {
        await deleteCard(cardId);
        setDeck((currentDeck) => ({
          ...currentDeck,
          cards: currentDeck.cards.filter(
            (card) => card.id !== cardId
          ),
        }));
      } catch (error) {
        console.error(error);
      }
    }
  }

  if (!deck) {
    return <p>Loading deck...</p>;
  }

  return (
    <div>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item active">
            {deck.name}
          </li>
        </ol>
      </nav>

      <h2>{deck.name}</h2>
      <p>{deck.description}</p>

      <div className="mb-4">
        <Link
          to={`/decks/${deckId}/edit`}
          className="btn btn-secondary mr-2"
        >
          Edit
        </Link>

        <Link
          to={`/decks/${deckId}/study`}
          className="btn btn-primary mr-2"
        >
          Study
        </Link>

        <Link
          to={`/decks/${deckId}/cards/new`}
          className="btn btn-primary mr-2"
        >
          Add Cards
        </Link>

        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDeleteDeck}
        >
          Delete
        </button>
      </div>

      <h3>Cards</h3>

      {deck.cards?.map((card) => (
        <div className="card mb-3" key={card.id}>
          <div className="card-body">
            <div className="row">
              <div className="col-md-6">
                <p>{card.front}</p>
              </div>

              <div className="col-md-6">
                <p>{card.back}</p>
              </div>
            </div>

            <Link
              to={`/decks/${deckId}/cards/${card.id}/edit`}
              className="btn btn-secondary mr-2"
            >
              Edit
            </Link>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleDeleteCard(card.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DeckDetails;