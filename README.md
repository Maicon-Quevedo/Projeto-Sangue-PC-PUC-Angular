# 🩸 Blood Donation – Front-end (Angular)

Protótipo de interface de um aplicativo de **doação de sangue**, desenvolvido em **Angular** durante as aulas na PUCPR. O app tem formato de aplicativo mobile, com navegação inferior e quatro telas: login, lista de doadores, chat e perfil.

> **Status:** protótipo de interface. Os dados são fixos no código e o app ainda não está conectado a uma API. A integração com o back-end faz parte dos próximos passos.

## ✨ Telas e funcionalidades

| Tela | Rota | O que tem |
|---|---|---|
| **Login** | `/login-usuario` | Formulário de e-mail e senha com layout do app (ainda sem autenticação) |
| **Doadores** | `/exibir-doadores` | Lista de doadores com **filtro por tipo sanguíneo** (A+, A-, B+, B-, AB+, AB-, O+, O-) e contador de resultados |
| **Chat** | `/componente-x` | Lista de conversas com hospitais e profissionais de saúde |
| **Perfil** | `/perfil` | Cartão do doador (nome, tipo sanguíneo, validade) e contador de vidas salvas |

A navegação entre as telas é feita pelo menu inferior (Home, Chat, Doadores e Perfil), usando o roteador do Angular.

## 🛠️ Tecnologias

![Angular](https://img.shields.io/badge/Angular_21-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

- Angular 21 com **componentes standalone** e **Angular Router**
- TypeScript
- CSS por componente
- **Vitest** para testes unitários

## ▶️ Como rodar

**Pré-requisitos:** Node.js 20.19+ ou 22.12+ (testado com a versão 22) e npm.

```bash
# 1. Clone o repositório
git clone https://github.com/Maicon-Quevedo/Projeto-Sangue-PC-PUC-Angular.git
cd Projeto-Sangue-PC-PUC-Angular

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

Abra `http://localhost:4200/` no navegador. Como o layout foi pensado para celular, o resultado fica melhor com o **modo dispositivo móvel** do navegador (F12 → ícone de celular).

## 🧪 Testes e build

```bash
npm test           # roda os testes unitários (Vitest)
npm run build      # gera a versão de produção na pasta dist/
```

O projeto tem 12 testes, incluindo os do filtro por tipo sanguíneo: um garante que todo tipo presente nos dados tem um botão de filtro, e outro valida o resultado de cada filtro.

<!--
PRINTS (adicione as imagens na pasta docs/ e remova este comentário):

## 📸 Telas

| Login | Doadores | Chat | Perfil |
|---|---|---|---|
| ![Login](docs/login.png) | ![Doadores](docs/doadores.png) | ![Chat](docs/chat.png) | ![Perfil](docs/perfil.png) |
-->

## 🗂️ Estrutura do projeto

```
src/app/
├── header/             # Cabeçalho
├── footer/             # Menu de navegação inferior
├── login-usuario/      # Tela de login
├── exibir-doadores/    # Lista de doadores com filtro
├── componente-x/       # Tela de chat
├── perfil/             # Perfil e cartão do doador
├── bolsas-sangues/     # (em construção)
├── doadores-tipo/      # (em construção)
├── app.routes.ts       # Rotas da aplicação
└── app.config.ts       # Configuração do app
```

## 👤 Autor

**Maicon Quevedo** · [GitHub](https://github.com/Maicon-Quevedo)