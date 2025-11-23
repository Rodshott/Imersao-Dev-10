let g_gameData = []; // Armazena todos os dados dos jogos

document.addEventListener('DOMContentLoaded', () => {
    // Elementos do DOM
    const cardsContainer = document.querySelector('.card-container');
    const searchInput = document.getElementById('input-busca');

    // Carrega os dados do JSON
    async function fetchGameData() {
        try {
            const response = await fetch('data.json');
            g_gameData = await response.json();
            // Ordena os jogos por ano de lançamento (do mais antigo para o mais novo)
            g_gameData.sort((a, b) => a.ano_lancamento - b.ano_lancamento);
            renderCards(g_gameData);
        } catch (error) {
            console.error('Erro ao buscar os dados dos jogos:', error);
            cardsContainer.innerHTML = '<p>Não foi possível carregar os jogos. Tente novamente mais tarde.</p>';
        }
    }

    // Renderiza os cards na tela
    function renderCards(games) {
        cardsContainer.innerHTML = '';
        if (games.length === 0) {
            cardsContainer.innerHTML = '<p>Nenhum jogo encontrado com esse nome.</p>';
            return;
        }

        games.forEach(game => {
            const card = document.createElement('article');
            card.className = 'card';

            // Abre o link do jogo em uma nova aba ao clicar no botão "Jogar"
            card.innerHTML = `
                <img src="${game.imagem}" alt="Capa do jogo ${game.nome}" class="card-image">
                <div class="card-content">
                    <h2>${game.nome}</h2>
                    <p class="card-info">Plataforma: ${game.plataforma} | Ano: ${game.ano_lancamento}</p>
                    <p>${game.descricao}</p>
                    <div class="card-buttons">
                        <a href="${game.link_jogar}" target="_blank" class="card-button play-button">Jogar</a>
                        <a href="${game.link_saiba_mais}" target="_blank" class="card-button info-button">Saiba Mais</a>
                    </div>
                </div>
            `;
            cardsContainer.appendChild(card);
        });
    }

    // Função de busca
    window.iniciarbusca = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredGames = g_gameData.filter(game =>
            game.nome.toLowerCase().includes(searchTerm)
        );
        renderCards(filteredGames);
    };

    // Evento para buscar ao pressionar Enter no campo de busca
    searchInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            iniciarbusca();
        }
    });

    // Inicia a aplicação
    fetchGameData();
});