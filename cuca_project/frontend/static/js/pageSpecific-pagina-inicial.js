// frontend/static/js/pageSpecific-pagina-inicial.js
// Lógica específica para a página inicial (Pagina inicial.html).

import { protectPage, setupLogoutButton } from '../../../backend/public/js/session.js'; // Importa as funções necessárias
import { showMessage, showLoading } from '../../../backend/public/js/utils.js';

// Protege a página inicial - só pode ser acedida se estiver logado.
// Se não estiver logado, protectPage() irá redirecionar para Login.html.
protectPage();

document.addEventListener('DOMContentLoaded', async () => {
    showLoading(false); // Esconde o indicador de carregamento inicial

    const userToken = localStorage.getItem('userToken');
    const username = localStorage.getItem('username'); // Obtém o username do localStorage
    const userIdCode = localStorage.getItem('user_id_code'); // Obtém o user_id_code do localStorage

    // Se o token ou username não estiverem presentes, a página está desprotegida ou o localStorage está inconsistente.
    // protectPage() já deve ter lidado com isso, mas é bom ter uma verificação aqui antes de tentar usar os dados.
    if (!userToken || !username) {
        console.log("pageSpecific-pagina-inicial.js: Token ou Username ausente após protectPage. Isso não deveria acontecer.");
        return; // Sai da execução do script se o utilizador não estiver autenticado
    }

    // Atualiza o nome de utilizador e ID na interface (ex: "Utilizador" e "092****xxxx")
    const displayUsernameElement = document.querySelector('.user-info span');
    if (displayUsernameElement) {
        displayUsernameElement.innerText = username; // Exibe o username real
    }

    // A lógica de "saldo total" e outros detalhes do dashboard geralmente são na página "Minha Conta"
    // ou num componente mais complexo que carrega dados do backend.
    // Para a página inicial, podemos simplesmente exibir informações básicas do utilizador.

    // Exemplo: Se quiseres mostrar o código do utilizador na página inicial (onde aparece "Utilizador" por exemplo)
    // Se houver um elemento específico para o user_id_code na Pagina inicial.html
    // const userIdCodeDisplay = document.getElementById('user-id-code-display');
    // if (userIdCodeDisplay && userIdCode) {
    //     userIdCodeDisplay.innerText = `ID: ${userIdCode}`;
    // }

    // No seu HTML Pagina inicial.html, você tem um `span` dentro de `.user-info`.
    // Poderíamos ter:
    // <div class="user-info">
    //     <svg ...>
    //     <span id="header-username"></span> <!-- Adicione um ID aqui -->
    // </div>
    // E então no JS:
    // const headerUsernameDisplay = document.getElementById('header-username');
    // if (headerUsernameDisplay) {
    //     headerUsernameDisplay.innerText = username;
    // }

    // Você também pode carregar dados do dashboard se a página inicial precisar de mais informações,
    // semelhante ao pageSpecific-dashboard.js
    // Exemplo (comentado):
    /*
    try {
        showLoading(true);
        const response = await fetch('http://localhost:5000/api/dashboard', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${userToken}`,
                'Content-Type': 'application/json'
            }
        });
        const data = await response.json();
        if (response.ok) {
            // Atualizar elementos da página inicial com dados do dashboard, se necessário
            // Ex: document.getElementById('total-balance-homepage').innerText = `Kz ${data.balance.toFixed(2)}`;
            console.log("Dados do dashboard carregados para a Página Inicial:", data);
        } else {
            console.error("Erro ao carregar dados do dashboard na Página Inicial:", data.message);
            // Se o token estiver expirado/inválido, o protectPage() já deve redirecionar
        }
    } catch (error) {
        console.error('Erro na requisição de dados do dashboard da Página Inicial:', error);
        showMessage('Não foi possível conectar ao servidor para obter os dados da página inicial.');
    } finally {
        showLoading(false);
    }
    */
});

