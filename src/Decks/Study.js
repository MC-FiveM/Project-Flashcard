import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { readDeck } from "../utils/api";

function Study() {
  const { deckId } = useParams();
  const navigate = useNavigate();

  const [deck, setDeck] = useState(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    setDeck(null);
    setCardIndex(0);
    setFlipped(false);

    readDeck(deckId, controller.signal)
      .then(setDeck)
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [deckId]);

  function handleNext() {
    if (cardIndex === deck.cards.length - 1) {
      const restart = window.confirm(
        "Restart cards?\n\nClick OK to restart or Cancel to return home."
      );

      if (restart) {
        setCardIndex(0);
        setFlipped(false);
      } else {
        navigate("/");
      }
    } else {
      setCardIndex((currentIndex) => currentIndex + 1);
      setFlipped(false);
    }
  }

  if (!deck) {
    return <p>Loading deck...</p>;
  }

  const cards = deck.cards || [];
  const card = cards[cardIndex];

  return (
    <div>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to={`/decks/${deckId}`}>{deck.name}</Link>
          </li>
          <li className="breadcrumb-item active">Study</li>
        </ol>
      </nav>

      <h2>Study: {deck.name}</h2>

      {cards.length < 3 ? (
        <div>
          <h3>Not enough cards.</h3>
          <p>
            You need at least 3 cards to study.
            There are {cards.length} cards in this deck.
          </p>

          <Link
            to={`/decks/${deckId}/cards/new`}
            className="btn btn-primary"
          >
            Add Cards
          </Link>
        </div>
      ) : (
        <div className="card mt-4">
          <div className="card-body">
            <h4>
              Card {cardIndex + 1} of {cards.length}
            </h4>

            <p className="mt-4">
              {flipped ? card.back : card.front}
            </p>

            <button
              type="button"
              className="btn btn-secondary mr-2"
              onClick={() => setFlipped((current) => !current)}
            >
              Flip
            </button>

            {flipped && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleNext}
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Study;