# 🎒 Gerador de Equipamentos

<div id="equipment-generator" class="myra-generator"></div>

---

## 🚀 Como Usar

### Métodos de Geração:

1. **🎭 Por Classe** - Equipamentos adequados para cada classe
2. **🗡️ Armas** - Lista de armas aleatórias
3. **🛡️ Armaduras** - Armaduras de diferentes tipos
4. **✨ Itens Mágicos** - Equipamentos mágicos e encantados
5. **🛠️ Ferramentas** - Kits e ferramentas especializadas
6. **🎒 Todos os Itens** - Mistura completa de equipamentos
7. **📦 Inventário Completo** - Inventário detalhado com bolsa e dinheiro

### Opções Disponíveis:

- **🎨 Detalhes**: Inclui materiais, condições e qualidades
- **🎒 Bolsa**: Adiciona um contêiner com itens dentro
- **💰 Dinheiro**: Inclui quantia de moedas realista

### Atalhos de Teclado:

- `Ctrl + G` - Gerar novos equipamentos
- `Ctrl + S` - Salvar no histórico
- `Ctrl + C` - Copiar resultado (quando focado no output)

---

## 🔧 Funcionalidades

### 🎯 Sistema Inteligente
- Equipamentos gerados consideram a classe do personagem
- Arcanistas recebem itens mágicos, guerreiros recebem armas pesadas, etc.

### 📊 Histórico Local
- Todos os resultados são salvos no seu navegador
- Capaz de armazenar até 20 gerações
- Recupere resultados anteriores com um clique

### 🎨 Detalhes Realistas
- Materiais variados (aço, madeira, mithril, etc.)
- Condições de uso (novo, usado, antigo, etc.)
- Qualidades especiais (mágico, abençoado, amaldiçoado)

### 💰 Sistema de Valor
- Cada inventário tem um valor aproximado em moedas
- Dinheiro gerado proporcional ao nível e classe

### 📱 Responsivo
- Funciona perfeitamente em desktop, tablet e celular
- Interface adaptável ao tema claro/escuro do MkDocs

---

## 🎮 Modo Rápido

Use os botões de geração rápida para:

- **🗡️ 5 Armas** - Gera 5 armas aleatórias instantaneamente
- **🛡️ 3 Armaduras** - Gera 3 armaduras de diferentes tipos

---

## 📚 Compatibilidade

Este gerador é compatível com:

- **Tormenta20** - Sistema de regras base
- **Myra** - Cenário de campanha
- **Gerador de Aventureiros** - Integração futura

---

*Gerador desenvolvido por Jonas "Saint Lemon" Lima - Versão 1.0*

*Baseado nas tabelas oficiais de Tormenta20 adaptadas para Myra*

<script>
// Carregar os scripts necessários
const loadEquipmentScripts = async () => {
    try {
        // Carregar dados
        const dataScript = document.createElement('script');
        dataScript.src = '../assets/equipment-data.js';
        
        // Carregar gerador
        const generatorScript = document.createElement('script');
        generatorScript.src = '../assets/equipment-generator.js';
        
        // Carregar UI
        const uiScript = document.createElement('script');
        uiScript.src = '../assets/equipment-ui.js';
        
        // Carregar em sequência
        await new Promise((resolve, reject) => {
            dataScript.onload = () => {
                document.head.appendChild(generatorScript);
                generatorScript.onload = () => {
                    document.head.appendChild(uiScript);
                    uiScript.onload = resolve;
                    uiScript.onerror = reject;
                };
                generatorScript.onerror = reject;
            };
            dataScript.onerror = reject;
            document.head.appendChild(dataScript);
        });
        
        // Inicializar
        const generator = new EquipmentGenerator(EquipmentData);
        const ui = new EquipmentUI(generator, 'equipment-generator');
        ui.renderMainInterface({
            showTitle: true,
            showHistory: true,
            compactMode: false
        });
        
        console.log('✅ Gerador de Equipamentos carregado!');
        
    } catch (error) {
        console.error('❌ Erro ao carregar gerador:', error);
        document.getElementById('equipment-generator').innerHTML = `
            <div class="error-message">
                <h3>Erro ao carregar o gerador</h3>
                <p>${error.message}</p>
                <p>Por favor, recarregue a página ou tente novamente mais tarde.</p>
            </div>
        `;
    }
};

// Iniciar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadEquipmentScripts);
} else {
    loadEquipmentScripts();
}
</script>

<style>
/* Estilos específicos para o gerador de equipamentos */
.equipment-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.equipment-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem 0.6rem;
    margin-bottom: 0.3rem;
    background: var(--mg-bg-alt);
    border-radius: 4px;
    border-left: 3px solid var(--mg-primary);
}

.equipment-item .item-icon {
    font-size: 0.9rem;
}

.equipment-item .item-name {
    flex: 1;
    font-size: 0.8rem;
}

.inventory-result {
    background: var(--mg-bg);
    border-radius: var(--mg-radius);
    border: 1px solid var(--mg-border);
    overflow: hidden;
}

.inventory-header {
    background: var(--mg-primary);
    color: white;
    padding: 0.75rem 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.inventory-header h3 {
    margin: 0;
    font-size: 1rem;
}

.inventory-value {
    font-size: 0.8rem;
    background: rgba(255, 255, 255, 0.2);
    padding: 0.2rem 0.5rem;
    border-radius: 3px;
}

.inventory-section {
    padding: 1rem;
    border-bottom: 1px solid var(--mg-border);
}

.inventory-section:last-child {
    border-bottom: none;
}

.inventory-section h4 {
    margin: 0 0 0.5rem 0;
    color: var(--mg-primary);
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.inventory-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.inventory-list li {
    padding: 0.3rem 0;
    border-bottom: 1px dashed var(--mg-border);
}

.inventory-list li:last-child {
    border-bottom: none;
}

.money-display {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin: 0.5rem 0;
}

.money {
    padding: 0.3rem 0.6rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: bold;
}

.money.gold {
    background: linear-gradient(135deg, #ffd700, #ffed4e);
    color: #333;
}

.money.silver {
    background: linear-gradient(135deg, #c0c0c0, #e0e0e0);
    color: #333;
}

.money.copper {
    background: linear-gradient(135deg, #b87333, #daa520);
    color: white;
}

.money.platinum {
    background: linear-gradient(135deg, #e5e4e2, #f8f8ff);
    color: #333;
}

.money-total {
    font-size: 0.8rem;
    color: var(--mg-text-light);
    margin-top: 0.5rem;
}

.inventory-description {
    font-style: italic;
    color: var(--mg-text);
    font-size: 0.85rem;
    line-height: 1.4;
}

.inventory-footer {
    padding: 0.75rem 1rem;
    background: var(--mg-bg-alt);
    font-size: 0.7rem;
    color: var(--mg-text-light);
    text-align: center;
}

.history-item {
    background: var(--mg-bg);
    border: 1px solid var(--mg-border);
    border-radius: 4px;
    padding: 0.75rem;
    margin-bottom: 0.5rem;
}

.history-item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}

.history-item-header strong {
    font-size: 0.8rem;
    color: var(--mg-primary);
}

.history-item-header small {
    font-size: 0.7rem;
    color: var(--mg-text-light);
}

.history-item-body p {
    margin: 0;
    font-size: 0.75rem;
    color: var(--mg-text);
    line-height: 1.3;
}

.history-item-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.5rem;
}

.btn-history-load, .btn-history-delete {
    padding: 0.2rem 0.4rem;
    font-size: 0.7rem;
    border: 1px solid var(--mg-border);
    background: var(--mg-bg);
    color: var(--mg-text);
    border-radius: 3px;
    cursor: pointer;
}

.btn-history-load:hover {
    background: var(--mg-primary);
    color: white;
}

.btn-history-delete:hover {
    background: #dc3545;
    color: white;
    border-color: #dc3545;
}

.checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8rem;
    cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
    margin: 0;
}

.section-icon {
    font-size: 1rem;
}

.result-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem;
    background: var(--mg-primary);
    color: white;
    border-radius: var(--mg-radius) var(--mg-radius) 0 0;
}

.result-header h3 {
    margin: 0;
    font-size: 0.9rem;
}

.item-count {
    font-size: 0.8rem;
    background: rgba(255, 255, 255, 0.2);
    padding: 0.2rem 0.5rem;
    border-radius: 3px;
}

.result-body {
    padding: 1rem;
}

.result-footer {
    padding: 0.5rem 1rem;
    background: var(--mg-bg-alt);
    border-top: 1px solid var(--mg-border);
    font-size: 0.7rem;
    color: var(--mg-text-light);
    text-align: center;
}

.generator-history {
    margin-top: 1.5rem;
    padding: 1rem;
    background: var(--mg-bg-alt);
    border-radius: var(--mg-radius);
    border: 1px solid var(--mg-border);
}

.history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
}

.history-header h3 {
    margin: 0;
    font-size: 0.9rem;
    color: var(--mg-primary);
}

.output-actions {
    display: flex;
    gap: 0.5rem;
}
</style>