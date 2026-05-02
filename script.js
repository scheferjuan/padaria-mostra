let produtos = [];

// Carregar produtos do JSON
async function carregarProdutos() {
    try {
        const response = await fetch('produtos.json');
        produtos = await response.json();
        renderizarProdutos();
        renderizarEditor();
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
        // Fallback para produtos padrão
        produtos = [
            {nome: "Pão Fresco", preco: "R$ 2,00", descricao: "Saindo do forno", emoji: "🥖", disponivel: true}
        ];
        renderizarProdutos();
    }
}

// Renderizar produtos no site
function renderizarProdutos() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    produtos.filter(p => p.disponivel).forEach((produto, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${(index + 1) * 0.1}s`;
        card.innerHTML = `
            <div class="product-image">${produto.emoji}</div>
            <div class="product-info">
                <h3 class="product-name">${produto.nome}</h3>
                <div class="product-price">${produto.preco}</div>
                <p class="product-desc">${produto.descricao}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Toggle Editor
function toggleEditor() {
    const editor = document.getElementById('editorPanel');
    editor.style.display = editor.style.display === 'block' ? 'none' : 'block';
}

// Renderizar editor
function renderizarEditor() {
    const container = document.getElementById('produtosEditor');
    container.innerHTML = '';
    
    produtos.forEach((produto, index) => {
        const editorItem = document.createElement('div');
        editorItem.className = 'produto-editor';
        editorItem.innerHTML = `
            <h4>${produto.emoji} ${produto.nome}</h4>
            <input type="text" value="${produto.nome}" onchange="editarProduto(${index}, 'nome', this.value)">
            <input type="text" value="${produto.preco}" onchange="editarProduto(${index}, 'preco', this.value)">
            <input type="text" value="${produto.descricao}" onchange="editarProduto(${index}, 'descricao', this.value)">
            <input type="text" value="${produto.emoji}" onchange="editarProduto(${index}, 'emoji', this.value)" placeholder="Emoji">
            <label>
                <input type="checkbox" ${produto.disponivel ? 'checked' : ''} onchange="editarProduto(${index}, 'disponivel', this.checked)">
                Disponível
            </label>
            <button class="delete-btn" onclick="removerProduto(${index})">
                <i class="fas fa-trash"></i> Remover
            </button>
        `;
        container.appendChild(editorItem);
    });
}

// Editar produto
function editarProduto(index, campo, valor) {
    produtos[index][campo] = valor;
}

// Remover produto
function removerProduto(index) {
    if (confirm('Remover este produto?')) {
        produtos.splice(index, 1);
        renderizarEditor();
        renderizarProdutos();
    }
}

// Adicionar produto
function adicionarProduto() {
    const novoProduto = {
        nome: "Novo Produto",
        preco: "R$ 0,00",
        descricao: "Descrição do produto",
        emoji: "🍞",
        disponivel: true
    };
    produtos.push(novoProduto);
    renderizarEditor();
    renderizarProdutos();
}

// Salvar no localStorage (backup)
function salvarProdutos() {
    localStorage.setItem('fepam_produtos', JSON.stringify(produtos));
    renderizarProdutos();
    alert('✅ Produtos salvos! (Backup no navegador)');
}

// Carregar backup se existir
function carregarBackup() {
    const backup = localStorage.getItem('fepam_produtos');
    if (backup) {
        produtos = JSON.parse(backup);
        renderizarProdutos();
        renderizarEditor();
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    carregarProdutos();
    carregarBackup();
});