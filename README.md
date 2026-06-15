# 🐾 PawStyle — Pet Lifestyle & Care

O **PawStyle** é uma plataforma web completa, moderna e totalmente responsiva desenvolvida para simular um ecossistema digital voltado para tutores e amantes de pets. O projeto engloba desde páginas institucionais e de contato até fluxos de e-commerce e autenticação de usuários.

---

## 📱 Telas do Módulo

O projeto é composto por 6 páginas interconectadas, organizadas de forma semântica:

1. **Home (`index.html`)**: Landing page principal com a apresentação da marca e menu de navegação global.
2. **Services (`Services.html`)**: Vitrine de serviços premium (como banho, tosa e consultas) estruturada com layouts modernos.
3. **Store (`Store.html`)**: Módulo de e-commerce com renderização dinâmica de produtos via JavaScript, utilizando dados otimizados e imagens de alta fidelidade.
4. **Contact Us (`ContactUs.html`)**: Página de atendimento contendo informações de contato, formulário de mensagem e integração de vídeo responsivo.
5. **Login (`Login.html`)**: Interface de autenticação de usuários com layout focado na conversão e experiência limpa.
6. **Sign Up (`signUp.html`)**: Formulário completo de criação de conta (Nome, Sobrenome, CPF, Telefone, E-mail e Senha) com foco em usabilidade.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5**: Uso de tags semânticas estruturais (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer_>`) para melhor acessibilidade e indexação (SEO).
* **CSS3 Moderno**:
  * **Flexbox & CSS Grid**: Utilizados para alinhar elementos de forma bidimensional e criar grades de produtos dinâmicas.
  * **Media Queries**: Breakpoints calculados em `768px` para garantir uma transição suave e quebra de layout limpa para smartphones.
  * **Efeitos de Interface**: Transições suaves (`transition`), estilização de estados de foco (`:focus`), efeitos de hover e cursores personalizados com a temática do projeto.
* **JavaScript (ES6+)**: Manipulação de coleções de dados (Arrays de Objetos) para injetar e renderizar as informações dos produtos de forma automatizada na interface da loja.
* **Google Fonts**: Integração da família tipográfica *Nunito* (pesos de 200 a 1000) para garantir leitura agradável.

---

## 📐 Desafios de Engenharia & Soluções Aplicadas

Durante o desenvolvimento, foram aplicadas técnicas avançadas de refatoração para garantir a resiliência do código:

* **Quebra de Alturas Engessadas (Anti-Pattern de Layout)**: Inicialmente, estruturas que continham dados dinâmicos utilizavam medidas fixas (`height: 500px` ou `100vh`). Isso causava transbordamento (*overflow*) de conteúdo em telas menores. A solução foi migrar para `height: auto` associado a `min-height`, permitindo que os cards se expandam organicamente conforme o volume de dados ou abertura do teclado virtual no celular.
* **UX Focus no Mobile**: Elementos visuais puramente decorativos (como o vídeo de fundo da tela de login) foram ocultados no breakpoint mobile (`display: none`) para economizar largura de banda de dados móveis do usuário e focar o fluxo exclusivamente na ação principal do formulário.
* **Otimização de Mídia (Performance)**: As URLs da seção de produtos foram configuradas com parâmetros dinâmicos de renderização do servidor CDN (ex: `w=500&q=80`), forçando o navegador a baixar imagens leves e já cortadas no tamanho exato dos cards da loja.

---

## 📂 Estrutura Organizacional do Projeto

```text
├── css/
│   ├── contractUs.css
│   ├── login.css
│   ├── services.css
│   ├── signUp.css
│   └── (demais folhas de estilo)
├── image-svg/
│   ├── pegada.png
│   ├── paw.png
│   └── (vídeos e mídias de suporte)
├── javaScript/
│   └── script.js
├── pages/
│   ├── ContactUs.html
│   ├── Login.html
│   ├── Services.html
│   ├── Store.html
│   └── signUp.html
├── index.html
└── README.md