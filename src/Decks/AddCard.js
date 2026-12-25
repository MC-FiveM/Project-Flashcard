
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createCard, readDeck } from "../utils/api";
import CardForm from "./CardForm";

function AddCard() {
  const { deckId } = useParams();
  const navigate = useNavigate();

  const [deck, setDeck] = useState(null);
  const [formData, setFormData] = useState({
    front: "",
    back: "",
  });
  const [saving, setSaving] = useState(false);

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
      await createCard(deckId, { ...formData });

      setFormData({
        front: "",
        back: "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  function handleDone() {
    navigate(`/decks/${deckId}`);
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
          <li className="breadcrumb-item">
            <Link to={`/decks/${deckId}`}>{deck.name}</Link>
          </li>
          <li className="breadcrumb-item active">Add Card</li>
        </ol>
      </nav>

      <h2>{deck.name}: Add Card</h2>

      <CardForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        handleCancel={handleDone}
        submitLabel={saving ? "Saving..." : "Save"}
        cancelLabel="Done"
      />
    </div>
  );
}

export default AddCard;