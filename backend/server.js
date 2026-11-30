
const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    message: "Le serveur fonctionne !"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Le serveur fonctionne sur le port " + PORT);
});
