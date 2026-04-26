/* ==========================================================
   CONVITE PROFESSORA MAIZA
   ----------------------------------------------------------
   Arquivo de interações.
   Aqui você pode editar:
   - Linhas do loading
   - Velocidade do terminal inicial
   - Frases do botão "Não"
   - Quantidade/intensidade dos confetes
========================================================== */

/* -----------------------------
   1. Configurações rápidas
----------------------------- */

// Tempo entre cada linha do terminal inicial.
// 1200 = 1.2 segundos.
// Para ficar mais rápido, diminua. Ex: 600, 400, 250.
const TERMINAL_LINE_DELAY = 1200;

// Tempo para o botão aparecer depois da última linha.
const OPEN_BUTTON_DELAY = 300;

// Chave usada para lembrar que o convite já foi aberto nesta sessão.
const SESSION_KEY = "maiza_invite_opened";

/* -----------------------------
   2. Loading inicial estilo terminal
----------------------------- */

const terminalLines = [
  "inicializando convite especial...",
  "carregando memórias da turma...",
  "compilando gratidão...",
  "validando histórico acadêmico...",
  "buscando professora mais marcante...",
  "resultado encontrado: Professora Maiza",
  "status: convite pronto para deploy ✅",
];

const terminalContainer = document.getElementById("terminal-lines");
const openInviteButton = document.getElementById("open-invite-btn");
const introScreen = document.getElementById("intro-screen");
const mainContent = document.getElementById("main-content");

let currentLine = 0;
let terminalTimeout = null;
let openButtonTimeout = null;

function getInviteOpenedStatus() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  } catch (error) {
    return false;
  }
}

function setInviteOpenedStatus() {
  try {
    sessionStorage.setItem(SESSION_KEY, "true");
  } catch (error) {
    console.warn("Não foi possível salvar o estado da sessão.", error);
  }
}

const hasOpenedInvite = getInviteOpenedStatus();

function showIntroScreen() {
  introScreen?.classList.add("active");
  introScreen?.classList.remove("hidden");

  mainContent?.classList.add("hidden");
  document.body.classList.add("no-scroll");
}

function showMainContent() {
  introScreen?.classList.remove("active");
  introScreen?.classList.add("hidden");

  mainContent?.classList.remove("hidden");
  document.body.classList.remove("no-scroll");

  runRevealObserver();
}

function typeTerminalLines() {
  if (!terminalContainer) return;

  if (currentLine < terminalLines.length) {
    const line = document.createElement("p");

    line.className = "terminal-line";
    line.style.animationDelay = "0ms";
    line.innerHTML = `<span>&gt;</span> ${terminalLines[currentLine]}`;

    terminalContainer.appendChild(line);

    currentLine += 1;

    terminalTimeout = setTimeout(typeTerminalLines, TERMINAL_LINE_DELAY);
  } else {
    openButtonTimeout = setTimeout(() => {
      openInviteButton?.classList.remove("hidden");
    }, OPEN_BUTTON_DELAY);
  }
}

// Se o convite já foi aberto nesta sessão, não mostra o terminal de novo.
// Isso evita o bug do terminal reaparecer do nada caso a página recarregue.
if (hasOpenedInvite) {
  showMainContent();
} else {
  showIntroScreen();
  typeTerminalLines();
}

openInviteButton?.addEventListener("click", () => {
  setInviteOpenedStatus();

  if (terminalTimeout) {
    clearTimeout(terminalTimeout);
  }

  if (openButtonTimeout) {
    clearTimeout(openButtonTimeout);
  }

  showMainContent();

  window.scrollTo({
    top: 0,
    behavior: "auto",
  });
});

/* -----------------------------
   3. Animação de entrada ao rolar
----------------------------- */

function runRevealObserver() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

/* -----------------------------
   4. Botão "Não" fugindo
----------------------------- */

const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const answerArea = document.getElementById("answer-area");
const questionCard = document.getElementById("question-card");
const successCard = document.getElementById("success-card");
const restartButton = document.getElementById("restart-btn");

const noButtonTexts = [
  "Não",
  "Tem certeza?",
  "Esse botão está com bug",
  "Opção indisponível",
  "A turma não autorizou",
  "Erro: resposta inválida",
  "Tente o botão verde",
  "Não compila",
];

let noHoverCount = 0;

function moveNoButton() {
  if (!noButton || !answerArea) return;

  noButton.classList.add("is-running");

  const areaRect = answerArea.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();

  const maxLeft = Math.max(areaRect.width - buttonRect.width - 16, 16);
  const maxTop = Math.max(areaRect.height - buttonRect.height - 16, 16);

  const randomLeft = Math.floor(Math.random() * maxLeft);
  const randomTop = Math.floor(Math.random() * maxTop);

  noButton.style.left = `${randomLeft}px`;
  noButton.style.top = `${randomTop}px`;

  noHoverCount += 1;
  noButton.textContent = noButtonTexts[noHoverCount % noButtonTexts.length];
}

noButton?.addEventListener("mouseenter", moveNoButton);

noButton?.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});

// Caso ela consiga clicar no botão "Não", o sistema ainda bloqueia.
noButton?.addEventListener("click", () => {
  moveNoButton();
});

/* -----------------------------
   5. Clique no "Sim"
----------------------------- */

yesButton?.addEventListener("click", () => {
  questionCard?.classList.add("hidden");
  successCard?.classList.remove("hidden");

  launchConfetti();

  successCard?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});

restartButton?.addEventListener("click", () => {
  successCard?.classList.add("hidden");
  questionCard?.classList.remove("hidden");

  if (noButton) {
    noButton.classList.remove("is-running");
    noButton.removeAttribute("style");
    noButton.textContent = "Não";
  }

  noHoverCount = 0;

  questionCard?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});

/* -----------------------------
   6. Confetes em Canvas
   Sem biblioteca externa.
----------------------------- */

const confettiCanvas = document.getElementById("confetti-canvas");
const ctx = confettiCanvas?.getContext("2d");

let confettiPieces = [];
let confettiAnimationId = null;

const confettiColors = [
  "#22c55e",
  "#8b5cf6",
  "#38bdf8",
  "#facc15",
  "#ff4d6d",
  "#ffffff",
];

function resizeCanvas() {
  if (!confettiCanvas) return;

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfettiPiece() {
  return {
    x: Math.random() * window.innerWidth,
    y: Math.random() * -window.innerHeight,
    size: Math.random() * 8 + 5,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    speedY: Math.random() * 4 + 3,
    speedX: Math.random() * 4 - 2,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 12 - 6,
  };
}

function launchConfetti() {
  if (!ctx || !confettiCanvas) return;

  resizeCanvas();

  confettiPieces = Array.from({ length: 180 }, createConfettiPiece);

  const startTime = performance.now();
  const duration = 5200;

  function animateConfetti(currentTime) {
    const elapsed = currentTime - startTime;

    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces.forEach((piece) => {
      piece.y += piece.speedY;
      piece.x += piece.speedX;
      piece.rotation += piece.rotationSpeed;

      if (piece.y > window.innerHeight + 20) {
        piece.y = -20;
        piece.x = Math.random() * window.innerWidth;
      }

      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate((piece.rotation * Math.PI) / 180);
      ctx.fillStyle = piece.color;
      ctx.fillRect(
        -piece.size / 2,
        -piece.size / 2,
        piece.size,
        piece.size * 0.55
      );
      ctx.restore();
    });

    if (elapsed < duration) {
      confettiAnimationId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

      if (confettiAnimationId) {
        cancelAnimationFrame(confettiAnimationId);
      }
    }
  }

  confettiAnimationId = requestAnimationFrame(animateConfetti);
}