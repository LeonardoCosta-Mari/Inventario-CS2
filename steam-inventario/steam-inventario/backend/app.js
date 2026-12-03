const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORTA = 5000;
const FICHEIRO = path.join(__dirname, "inventario.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

function lerInventario() {
  try {
    return JSON.parse(fs.readFileSync(FICHEIRO, "utf8"));
  } catch {
    const inicial = [
      { id: 1, nome: "AK-47 | Slate", jogo: "Counter-Strike 2", raridade: "Classified", tipo: "Skin", preco: 8.45, quantidade: 1, imagem: "https://placehold.co/240x160/26384a/9fc5e8?text=AK-47" },
      { id: 2, nome: "Genuine Pin", jogo: "Counter-Strike 2", raridade: "High Grade", tipo: "Colecionável", preco: 3.20, quantidade: 2, imagem: "https://placehold.co/240x160/26384a/9fc5e8?text=Pin" },
      { id: 3, nome: "The Witcher 3: Wild Hunt", jogo: "Steam", raridade: "Comum", tipo: "Jogo", preco: 19.99, quantidade: 1, imagem: "https://placehold.co/240x160/26384a/9fc5e8?text=The+Witcher+3" }
    ];
    fs.writeFileSync(FICHEIRO, JSON.stringify(inicial, null, 2));
    return inicial;
  }
}
let itens = lerInventario();
const guardar = () => fs.writeFileSync(FICHEIRO, JSON.stringify(itens, null, 2));

app.get("/api/inventario", (req, res) => res.json(itens));

app.post("/api/inventario", (req, res) => {
  const { nome, jogo, raridade, tipo, preco, quantidade, imagem } = req.body || {};
  if (typeof nome !== "string" || !nome.trim()) return res.status(400).json({ erro: "O nome do item é obrigatório." });
  const valor = Number(preco);
  const qtd = Number(quantidade);
  if (!Number.isFinite(valor) || valor < 0 || !Number.isInteger(qtd) || qtd < 1)
    return res.status(400).json({ erro: "Indica um preço válido e uma quantidade igual ou superior a 1." });
  const novo = {
    id: itens.length ? Math.max(...itens.map(i => i.id)) + 1 : 1,
    nome: nome.trim(), jogo: String(jogo || "Sem jogo"), raridade: String(raridade || "Comum"),
    tipo: String(tipo || "Outro"), preco: valor, quantidade: qtd,
    imagem: String(imagem || "https://placehold.co/240x160/26384a/9fc5e8?text=Item")
  };
  itens.push(novo); guardar();
  res.status(201).json(novo);
});

app.delete("/api/inventario/:id", (req, res) => {
  const id = Number(req.params.id);
  const tamanho = itens.length;
  itens = itens.filter(i => i.id !== id);
  if (itens.length === tamanho) return res.status(404).json({ erro: "Item não encontrado." });
  guardar();
  res.json({ mensagem: "Item removido." });
});

app.use((erro, req, res, next) => res.status(400).json({ erro: "Pedido inválido." }));
app.listen(PORTA, () => console.log(`Inventário disponível em http://localhost:${PORTA}`));
