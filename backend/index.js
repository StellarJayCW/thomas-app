const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const bills = require("./bills");

const app = express();
const PORT = process.env.PORT || 3001;
const COMMENTS_PATH = path.join(__dirname, "comments.json");
const VOTES_PATH = path.join(__dirname, "votes.json");
const IS_PROD = process.env.NODE_ENV === "production";

app.use(cors());
app.use(express.json());

// Serve built frontend in production
if (IS_PROD) {
  const distPath = path.join(__dirname, "../frontend/dist");
  app.use(express.static(distPath));
}

function readComments() {
  return JSON.parse(fs.readFileSync(COMMENTS_PATH, "utf-8"));
}

function writeComments(data) {
  fs.writeFileSync(COMMENTS_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function readVotes() {
  return JSON.parse(fs.readFileSync(VOTES_PATH, "utf-8"));
}

function writeVotes(data) {
  fs.writeFileSync(VOTES_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function computeVoteAggregate(voteList) {
  if (!voteList || voteList.length === 0) {
    return { average: null, count: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } };
  }
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const v of voteList) {
    distribution[v.rating] = (distribution[v.rating] || 0) + 1;
    sum += v.rating;
  }
  return {
    average: Math.round((sum / voteList.length) * 10) / 10,
    count: voteList.length,
    distribution,
  };
}

app.get("/api/bills", (req, res) => {
  const comments = readComments();
  const votes = readVotes();
  const billsWithMeta = bills.map((bill) => ({
    ...bill,
    commentCount: (comments[bill.id] || []).length,
    votes: computeVoteAggregate(votes[bill.id]),
  }));
  res.json(billsWithMeta);
});

app.get("/api/bills/:id", (req, res) => {
  const bill = bills.find((b) => b.id === req.params.id);
  if (!bill) return res.status(404).json({ error: "Bill not found" });
  const comments = readComments();
  const votes = readVotes();
  res.json({
    ...bill,
    commentCount: (comments[bill.id] || []).length,
    votes: computeVoteAggregate(votes[bill.id]),
  });
});

app.get("/api/comments/:billId", (req, res) => {
  const comments = readComments();
  res.json(comments[req.params.billId] || []);
});

app.post("/api/comments/:billId", (req, res) => {
  const { billId } = req.params;
  const { name, text } = req.body;

  if (!text || typeof text !== "string" || text.trim().length === 0) {
    return res.status(400).json({ error: "Comment text is required." });
  }

  const billExists = bills.find((b) => b.id === billId);
  if (!billExists) return res.status(404).json({ error: "Bill not found" });

  const comments = readComments();
  if (!comments[billId]) comments[billId] = [];

  const newComment = {
    id: uuidv4(),
    name: name && name.trim() ? name.trim() : "Anonymous",
    text: text.trim(),
    timestamp: new Date().toISOString(),
  };

  comments[billId].push(newComment);
  writeComments(comments);
  res.status(201).json(newComment);
});

app.get("/api/votes/:billId", (req, res) => {
  const votes = readVotes();
  const { sessionId } = req.query;
  const voteList = votes[req.params.billId] || [];
  const userVote = sessionId
    ? (voteList.find((v) => v.sessionId === sessionId) || null)
    : null;
  res.json({
    ...computeVoteAggregate(voteList),
    userRating: userVote ? userVote.rating : null,
  });
});

app.post("/api/votes/:billId", (req, res) => {
  const { billId } = req.params;
  const { sessionId, rating } = req.body;

  if (!sessionId || typeof sessionId !== "string") {
    return res.status(400).json({ error: "sessionId is required." });
  }

  const ratingNum = Number(rating);
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return res.status(400).json({ error: "Rating must be an integer between 1 and 5." });
  }

  const billExists = bills.find((b) => b.id === billId);
  if (!billExists) return res.status(404).json({ error: "Bill not found" });

  const votes = readVotes();
  if (!votes[billId]) votes[billId] = [];

  const existing = votes[billId].findIndex((v) => v.sessionId === sessionId);
  if (existing !== -1) {
    votes[billId][existing].rating = ratingNum;
    votes[billId][existing].timestamp = new Date().toISOString();
  } else {
    votes[billId].push({ sessionId, rating: ratingNum, timestamp: new Date().toISOString() });
  }

  writeVotes(votes);
  res.json({
    ...computeVoteAggregate(votes[billId]),
    userRating: ratingNum,
  });
});

// In production, serve the React app for all non-API routes (client-side routing)
if (IS_PROD) {
  const distPath = path.join(__dirname, "../frontend/dist");
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`LegisLens running on port ${PORT} (${IS_PROD ? "production" : "development"})`);
});
