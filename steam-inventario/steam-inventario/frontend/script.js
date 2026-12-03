const API = "/api/inventario";
const inventario = document.getElementById("inventario");
const modal = document.getElementById("modal");
const form = document.getElementById("formItem");
let itens = [];

function euro(valor) {
  return Number(valor).toLocaleString("pt-PT", { style: "currency", currency: "EUR" });
}
function mensagem(texto, erro = false) {
  const el = document.getElementById("mensagem");
  el.textContent = texto;
  el.className = "mensagem visivel" + (erro ? " erro" : "");
  setTimeout(() => el.className = "mensagem", 3000);
}
async function carregar() {
  try {
    const resposta = await fetch(API);
    if (!resposta.ok) throw new Error();
    itens = await resposta.json();
    document.getElementById("estadoApi").textContent = "● Servidor ligado";
    document.getElementById("estadoApi").className = "connected";
    desenhar();
  } catch {
    document.getElementById("estadoApi").textContent = "● Sem ligação ao servidor";
    document.getElementById("estadoApi").className = "disconnected";
    mensagem("Não foi possível contactar a API. Confirma se o servidor está ligado.", true);
  }
}
function desenhar() {
  const termo = document.getElementById("pesquisa").value.toLowerCase();
  const tipo = document.getElementById("filtroTipo").value;
  const ordem = document.getElementById("ordenar").value;
  let filtrados = itens.filter(i => (i.nome + " " + i.jogo).toLowerCase().includes(termo) && (!tipo || i.tipo === tipo));
  if (ordem === "preco-desc") filtrados.sort((a,b) => b.preco-a.preco);
  else if (ordem === "preco-asc") filtrados.sort((a,b) => a.preco-b.preco);
  else filtrados.sort((a,b) => a.nome.localeCompare(b.nome, "pt"));
  inventario.innerHTML = "";
  filtrados.forEach(item => {
    const card = document.createElement("article");
    card.className = "item-card";
    const img = document.createElement("img");
    img.src = item.imagem; img.alt = item.nome;
    img.onerror = () => { img.src = "https://placehold.co/480x260/26384a/9fc5e8?text=Item"; };
    const info = document.createElement("div"); info.className = "item-info";
    const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = item.raridade;
    const nome = document.createElement("h3"); nome.textContent = item.nome;
    const jogo = document.createElement("p"); jogo.className = "muted"; jogo.textContent = item.jogo;
    const linha = document.createElement("div"); linha.className = "item-bottom";
    const preco = document.createElement("strong"); preco.textContent = euro(item.preco);
    const qtd = document.createElement("span"); qtd.textContent = `Qtd. ${item.quantidade}`;
    linha.append(preco, qtd);
    const apagar = document.createElement("button"); apagar.className = "delete"; apagar.textContent = "Remover";
    apagar.addEventListener("click", () => remover(item.id));
    info.append(tag, nome, jogo, linha, apagar); card.append(img, info); inventario.append(card);
  });
  document.getElementById("vazio").hidden = filtrados.length !== 0;
  document.getElementById("totalItens").textContent = itens.reduce((s,i)=>s+i.quantidade,0);
  document.getElementById("valorTotal").textContent = euro(itens.reduce((s,i)=>s+i.preco*i.quantidade,0));
  document.getElementById("totalJogos").textContent = new Set(itens.map(i=>i.jogo)).size;
}
document.getElementById("abrirForm").addEventListener("click", () => modal.hidden = false);
document.getElementById("fecharForm").addEventListener("click", () => modal.hidden = true);
modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault();
  const dados = Object.fromEntries(new FormData(form));
  try {
    const resposta = await fetch(API, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(dados) });
    const resultado = await resposta.json();
    if (!resposta.ok) throw new Error(resultado.erro || "Não foi possível guardar.");
    form.reset(); modal.hidden = true; mensagem("Item adicionado com sucesso!"); await carregar();
  } catch (erro) { mensagem(erro.message || "Erro de ligação à API.", true); }
});
async function remover(id) {
  if (!confirm("Queres mesmo remover este item?")) return;
  try {
    const resposta = await fetch(`${API}/${id}`, {method:"DELETE"});
    if (!resposta.ok) throw new Error("Não foi possível remover o item.");
    mensagem("Item removido."); await carregar();
  } catch (erro) { mensagem(erro.message, true); }
}
["pesquisa","filtroTipo","ordenar"].forEach(id => document.getElementById(id).addEventListener(id==="pesquisa"?"input":"change", desenhar));
carregar();
