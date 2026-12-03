# Inventário Steam (projeto demonstrativo)

Projeto inspirado no aspeto de um perfil/inventário Steam, feito com HTML, CSS, JavaScript e Node.js + Express.

## Funcionalidades
- Ver itens do inventário e respetivos jogo, raridade, tipo, preço e quantidade.
- Adicionar e remover itens.
- Pesquisar por nome/jogo e filtrar por tipo.
- Ordenar por preço ou nome.
- Calcular quantidade total de itens e valor estimado.
- Guardar os dados em `backend/inventario.json`, para não desaparecerem ao reiniciar o servidor.

> É uma aplicação independente de demonstração. Não inicia sessão na Steam, não acede à conta real e não importa automaticamente os itens da Steam.

## Como executar
1. Instala Node.js 18 ou superior.
2. Abre um terminal na pasta `backend`.
3. Executa `npm install`.
4. Executa `npm start`.
5. Abre `http://localhost:5000` no browser.

O servidor entrega também o frontend, por isso não é necessário abrir o `index.html` diretamente.

## API
- `GET /api/inventario` — listar itens.
- `POST /api/inventario` — adicionar item (JSON: `nome`, `jogo`, `raridade`, `tipo`, `preco`, `quantidade`, `imagem`).
- `DELETE /api/inventario/:id` — remover item.

## Estrutura
- `backend/app.js` — API e gravação dos dados.
- `backend/inventario.json` — dados guardados (criado automaticamente na primeira execução).
- `frontend/index.html` — estrutura da página.
- `frontend/style.css` — aspeto visual.
- `frontend/script.js` — comunicação com a API e interações.
