// Seleciona todas as imagens dentro do <main>
const imagens = document.querySelectorAll("main img");

// Adiciona um "ouvinte" de eventos para cada imagem
imagens.forEach((imagem) => {
  // Efeito quando o mouse entra na imagem
  imagem.addEventListener("mouseenter", () => {
    imagem.style.transform = "scale(1.05)"; // Aumenta a imagem em 5%
    imagem.style.transition = "transform 0.3s ease-in-out"; // Adiciona uma transição suave
    imagem.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.3)"; // Adiciona uma sombra
  });

  // Efeito quando o mouse sai da imagem
  imagem.addEventListener("mouseleave", () => {
    imagem.style.transform = "scale(1)"; // Volta ao tamanho original
    imagem.style.boxShadow = "none"; // Remove a sombra
  });
});
// Seleciona o elemento de navegação
const nav = document.querySelector("nav");
// Obtém a posição inicial do topo do nav
const navTop = nav.offsetTop;

// Função que verifica a posição da rolagem
function fixaMenu() {
  // Se a posição da rolagem (scrollY) for maior ou igual à posição inicial do nav
  if (window.scrollY >= navTop) {
    // Adiciona a classe 'sticky' para fixar o menu
    nav.classList.add("sticky");
  } else {
    // Remove a classe 'sticky' para que o menu volte à posição normal
    nav.classList.remove("sticky");
  }
}

// Adiciona um "ouvinte" de eventos para a rolagem da janela
window.addEventListener("scroll", fixaMenu);

// Seleciona todos os links do menu de navegação
const links = document.querySelectorAll("nav a");

links.forEach((link) => {
  link.addEventListener("click", (event) => {
    // Previne o comportamento padrão do link de pular bruscamente
    event.preventDefault();

    // Obtém o destino do link (ex: #historia)
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      // Rola a página suavemente até a seção de destino
      window.scrollTo({
        top: targetSection.offsetTop - nav.offsetHeight, // Subtrai a altura do menu para o topo não esconder a seção
        behavior: "smooth",
      });
    }
  });
});
const body = document.body;
const toggleButton = document.getElementById("toggle-theme");

// 1. Verifica se o usuário já tem uma preferência salva no navegador
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  toggleButton.textContent = "☀️ Modo Claro";
}

// 2. Adiciona o ouvinte de evento para o clique no botão
toggleButton.addEventListener("click", () => {
  // Alterna a classe 'dark-mode' no <body>
  body.classList.toggle("dark-mode");

  // Salva a preferência no armazenamento local e atualiza o texto do botão
  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleButton.textContent = "☀️ Modo Claro";
  } else {
    localStorage.setItem("theme", "light");
    toggleButton.textContent = "🌞 Modo Escuro";
  }
});

const progressBar = document.getElementById("progress-bar");
const totalHeight =
  document.documentElement.scrollHeight - document.documentElement.clientHeight;

