import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { readDeck, readCard, updateCard } from "../utils/api";
import CardForm from "./CardForm";

function EditCard() {
  const { deckId, cardId } = useParams();
  const navigate = useNavigate();

  const [deck, setDeck] = useState(null);
  const [formData, setFormData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const [loadedDeck, loadedCard] = await Promise.all([
          readDeck(deckId, controller.signal),
          readCard(cardId, controller.signal),
        ]);

        if (!controller.signal.aborted) {
          setDeck(loadedDeck);
          setFormData(loadedCard);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [deckId, cardId]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setSaving(true);

    try {
      await updateCard(formData);
      navigate(`/decks/${deckId}`);
    } catch (error) {
      console.error(error);
      setSaving(false);
    }
  }

  function handleCancel() {
    navigate(`/decks/${deckId}`);
  }

  if (!deck || !formData) {
    return <p>Loading card...</p>;
  }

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
          <li className="breadcrumb-item active">
            Edit Card {cardId}
          </li>
        </ol>
      </nav>

      <h2>Edit Card</h2>

      <CardForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        handleCancel={handleCancel}
        submitLabel={saving ? "Saving..." : "Save"}
        cancelLabel="Cancel"
      />
    </div>
  );
}

export default EditCard;