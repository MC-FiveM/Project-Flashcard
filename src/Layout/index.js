import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";
import NotFound from "./NotFound";

import Home from "../Home";
import CreateDeck from "../Decks/CreateDeck";
import DeckDetails from "../Decks/DeckDetails";
import Study from "../Decks/Study";
import AddCard from "../Decks/AddCard";
import EditCard from "../Decks/EditCard";
import EditDeck from "../Decks/EditDeck";

function Layout() {
  return (
    <>
      <Header />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/decks/new" element={<CreateDeck />} />

          <Route path="/decks/:deckId" element={<DeckDetails />} />

          <Route path="/decks/:deckId/study" element={<Study />} />

          <Route path="/decks/:deckId/cards/new" element={<AddCard />} />

          <Route
            path="/decks/:deckId/cards/:cardId/edit"
            element={<EditCard />}
          />
          <Route path="/decks/:deckId/edit" element={<EditDeck />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default Layout;