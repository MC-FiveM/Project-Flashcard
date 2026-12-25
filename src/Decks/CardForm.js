
import React from "react";

function CardForm({
  formData,
  handleChange,
  handleSubmit,
  handleCancel,
  submitLabel = "Save",
  cancelLabel = "Done",
}) {
  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="front">Front</label>
        <textarea
          id="front"
          name="front"
          className="form-control"
          placeholder="Front side of card"
          rows="3"
          value={formData.front}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="back">Back</label>
        <textarea
          id="back"
          name="back"
          className="form-control"
          placeholder="Back side of card"
          rows="3"
          value={formData.back}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="button"
        className="btn btn-secondary mr-2"
        onClick={handleCancel}
      >
        {cancelLabel}
      </button>

      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
    </form>
  );
}

export default CardForm;