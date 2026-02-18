Dashboard de Monitoramento Serverless
Painel corporativo que simula o monitoramento de infraestrutura em tempo real. O projeto une a interatividade do React (Vite) com a escalabilidade do Google Cloud Functions, utilizando um Design System exclusivo e variáveis CSS para criar uma interface profissional, responsiva e de alto desempenho.

Como o projeto funciona
A aplicação foi construída simulando uma arquitetura real de microsserviços. Entenda as três partes principais:

O Cérebro (Backend): Uma função hospedada no Google Cloud Platform que atua como nossa API. Ela não fica ligada o tempo todo; ela "acorda" apenas quando solicitada, gera as métricas de CPU, memória e status, e depois "dorme" para economizar recursos.

O Rosto (Frontend): Uma aplicação React moderna que o usuário vê. Ela possui um Design System próprio (cores Azul Marinho e fonte Montserrat) e componentes visuais que reagem aos dados recebidos.

A Conversa (Integração): O Frontend foi programado para "perguntar" ao Backend o estado do servidor a cada 5 segundos (polling). Isso garante que o painel esteja sempre atualizado sem que o usuário precise recarregar a página.

Como rodar o projeto
Siga os passos abaixo para conectar as peças e ver o dashboard funcionando na sua máquina.

Pré-requisitos
Node.js instalado.

Google Cloud CLI configurado e autenticado.

Passo 1: Inicializando a API (Backend)
Primeiro, precisamos colocar a função no ar para gerar os dados.

Abra o terminal na pasta backend.

Instale as dependências com o comando:
npm install

Faça o deploy para a nuvem Google:
gcloud functions deploy monitor-api --runtime nodejs20 --trigger-http --allow-unauthenticated --entry-point getMetrics --region us-central1

Importante: Ao final do processo, o terminal exibirá uma URL (httpsTrigger). Copie esse endereço.

Passo 2: Configurando o Painel (Frontend)
Agora vamos dizer ao site onde buscar os dados.

Abra o arquivo frontend/src/App.jsx.

Localize a linha que contém fetch(...) e cole a URL que você copiou no passo anterior.

Abra o terminal na pasta frontend.

Instale as dependências visuais:
npm install

Inicie o servidor de desenvolvimento:
npm run dev

Acesse o link local exibido no terminal para interagir com o dashboard.