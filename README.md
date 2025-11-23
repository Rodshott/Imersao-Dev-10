# Retro Game Info & Play Base

## 📖 Sobre o Projeto

O **Retro Game Info & Play Base** é uma página web interativa criada como parte da Imersão Dev da Alura. Este projeto funciona como uma base de dados dinâmica e estilizada sobre jogos retrô icônicos. 
A aplicação permite aos usuários visualizar informações detalhadas sobre jogos clássicos, pesquisar por títulos específicos e acessar links para jogar versões online ou obter mais informações.

A interface foi desenhada com uma estética "pixel art" e um tema escuro para evocar a nostalgia dos arcades e consoles antigos, proporcionando uma experiência de usuário imersiva e agradável.

---

## ✨ Características Principais

*   **Listagem Dinâmica:** Os jogos são carregados a partir de um arquivo JSON e renderizados dinamicamente na página, permitindo fácil atualização e manutenção.
*   **Busca em Tempo Real:** Um campo de busca funcional que filtra os jogos exibidos com base no nome digitado pelo usuário.
*   **Design Retrô e Responsivo:** Interface com a fonte "Pixelify Sans" e um layout baseado em cards que se adapta bem a diferentes tamanhos de tela.
*   **Links Externos:** Cada jogo possui botões que direcionam o usuário para uma versão jogável do game e para uma página com mais informações (Wikipédia).
*   **Ordenação Automática:** Os jogos são automaticamente ordenados por ano de lançamento, do mais antigo para o mais novo.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando tecnologias web fundamentais, com foco em boas práticas de desenvolvimento front-end.

*   **HTML5:** Para a estruturação semântica do conteúdo.
*   **CSS3:** Para a estilização completa, incluindo:
    *   **Flexbox** para a criação de layouts flexíveis e alinhamento dos componentes.
    *   **Fontes customizadas** via Google Fonts (`Pixelify Sans`).
    *   **Animações e Transições** para efeitos de `hover` nos cards e botões.
    *   **Background animado** para uma experiência visual mais rica.
*   **JavaScript (ES6+):** Para toda a interatividade e lógica da aplicação.
    *   **Manipulação do DOM:** Criação e atualização dinâmica dos cards de jogos.
    *   **Fetch API:** Para o consumo assíncrono dos dados do arquivo `data.json`.
    *   **Funções `async/await`:** Para um código assíncrono mais limpo e legível.
    *   **Event Listeners:** Para capturar interações do usuário, como cliques e digitação.
*   **JSON:** Como formato para armazenar e estruturar os dados dos jogos.

---

## 🚀 Como Executar o Projeto

Para visualizar e interagir com o projeto em sua máquina local, é necessário executá-lo através de um servidor web local. Isso é crucial porque o JavaScript utiliza
a `Fetch API` para carregar o arquivo `data.json`, uma operação que é bloqueada por políticas de segurança dos navegadores quando o arquivo `index.html` é aberto diretamente (protocolo `file:///`).

A forma mais simples de fazer isso é utilizando a extensão **Live Server** no Visual Studio Code.

1.  **Clone o repositório:**
    ```bash
    https://github.com/Rodshott/Imersao-Dev-10.git
    ```

2.  **Abra o projeto no VS Code:**
    ```bash
    cd retro-games-page
    ```

3.  **Instale a extensão Live Server:**
    *   Vá para a aba de Extensões (Ctrl+Shift+X).
    *   Procure por "Live Server".
    *   Instale a extensão publicada por Ritwick Dey.

4.  **Inicie o servidor:**
    *   Clique com o botão direito no arquivo `index.html`.
    *   Selecione a opção "Open with Live Server".
    *   O projeto será aberto automaticamente no seu navegador padrão.

---

## ✒️ Autor

| <img src="https://avatars.githubusercontent.com/u/SEU_USER_ID?v=4" width=115><br><sub>Jorge Andrade</sub> |
| :---: |

Feito com ❤️ por Jorge Andrade. Entre em contato!

[!Linkedin Badge](https://www.linkedin.com/in/jorge-andrade-b3a935196)
[!Github Badge](https://github.com/Rodshott)
