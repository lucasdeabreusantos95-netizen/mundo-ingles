const express = require("express");
const cors = require("cors");

const app = express();


app.use(express.json({ limit: "64kb" }));
const path = require("path");
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/alex.png", (req, res) => res.sendFile(path.join(__dirname, "alex.png"), err => { if (err && !res.headersSent) res.sendStatus(404); }));

app.post("/chat", async (req, res) => {
  try {
    const resposta = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2",
        messages: req.body.messages,
        stream: false
      })
    });

    if (!resposta.ok) throw new Error("Ollama indisponível");
    const dados = await resposta.json();
    res.json(dados);
  } catch (erro) {
    res.status(500).json({ erro: "Não consegui conectar ao Alex." });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Alex está funcionando em http://localhost:3000");
});
