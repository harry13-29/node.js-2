// server.js
/**
 * REST API for Playing Card Collection Using Express.js
 *
 * Run: node server.js
 *
 * Endpoints:
 *  - GET    /cards           -> List all cards
 *  - GET    /cards/:id       -> Retrieve a specific card by ID
 *  - POST   /cards           -> Add a new card (JSON body: { suit, value })
 *  - DELETE /cards/:id       -> Delete a card by ID
 *
 * Card object structure: { id, suit, value }
 */

const express = require("express");
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4000;

// In-memory data store
let cards = [];
let nextId = 1;

/**
 * Helper: validate suit and value
 */
const validSuits = ["hearts", "diamonds", "clubs", "spades"];
const validValues = [
  "2", "3", "4", "5", "6", "7", "8", "9", "10",
  "jack", "queen", "king", "ace",
];

/**
 * GET /cards
 * Return the full list of cards
 */
app.get("/cards", (req, res) => {
  res.json({
    total: cards.length,
    cards,
  });
});

/**
 * GET /cards/:id
 * Retrieve a specific card by ID
 */
app.get("/cards/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const card = cards.find((c) => c.id === id);

  if (!card) {
    return res.status(404).json({ message: `Card with id ${id} not found` });
  }

  res.json(card);
});

/**
 * POST /cards
 * Add a new card
 * Body: { suit: "hearts", value: "ace" }
 */
app.post("/cards", (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({ message: "Both 'suit' and 'value' are required." });
  }

  if (!validSuits.includes(suit.toLowerCase())) {
    return res.status(400).json({ message: `Invalid suit '${suit}'. Valid suits: ${validSuits.join(", ")}` });
  }

  if (!validValues.includes(value.toLowerCase())) {
    return res.status(400).json({ message: `Invalid value '${value}'. Valid values: ${validValues.join(", ")}` });
  }

  // Create new card
  const newCard = {
    id: nextId++,
    suit: suit.toLowerCase(),
    value: value.toLowerCase(),
  };

  cards.push(newCard);
  res.status(201).json({
    message: "Card added successfully",
    card: newCard,
  });
});

/**
 * DELETE /cards/:id
 * Delete a card by ID
 */
app.delete("/cards/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Card with id ${id} not found` });
  }

  const deleted = cards.splice(index, 1);
  res.json({
    message: `Card with id ${id} deleted successfully`,
    deletedCard: deleted[0],
  });
});

/**
 * Default route
 */
app.get("/", (req, res) => {
  res.send("🎴 Playing Card Collection API is running! Use /cards endpoint.");
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
