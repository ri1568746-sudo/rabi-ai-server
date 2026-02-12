const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Rabi AI Server is Running 🚀");
});

app.post("/chat", (req, res) => {
  const userMessage = req.body.message;

  let reply = "Hello! I am Rabi AI 🤖";

  if (userMessage) {
    reply = "You said: " + userMessage;
  }

  res.json({
    reply: reply
  });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
