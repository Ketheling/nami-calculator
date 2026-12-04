// Estado da calculadora
let current = "0",
  previous = null,
  operator = null,
  fresh = false;
const result = document.querySelector("#result");
const history = document.querySelector("#history");
const message = document.querySelector("#message");
function format(n) {
  return Number.isFinite(n) ? String(Number(n.toPrecision(12))) : "Erro";
}
function calculate() {
  const a = Number(previous),
    b = Number(current);
  switch (operator) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? NaN : a / b;
  }
}
function celebrate() {
  const coins = document.querySelector("#coins");
  for (let i = 0; i < 10; i++) {
    const coin = document.createElement("span");
    coin.className = "coin";
    coin.textContent = "B";
    coin.style.left = Math.random() * 90 + "%";
    coin.style.animationDelay = i * 35 + "ms";
    coins.appendChild(coin);
    setTimeout(() => coin.remove(), 1500);
  }
}
function press(key) {
  if (key === "AC") {
    current = "0";
    previous = operator = null;
    fresh = false;
    history.textContent = "";
  } else if (key === "Backspace") {
    if (!fresh && current !== "Erro") {
      current = current.slice(0, -1);

      if (current === "" || current === "-") {
        current = "0";
      }
    }
  } else if (key === "±" || key === "%") {
    if (current !== "Erro") {
      current = format(key === "±" ? -Number(current) : Number(current) / 100);
      if (operator) fresh = false;
    }
  } else if (["+", "−", "×", "÷"].includes(key)) {
    if (current === "Erro") return;
    if (operator && !fresh) current = format(calculate());
    if (current === "Erro") {
      operator = previous = null;
    } else {
      previous = current;
      operator = key;
      fresh = true;
      history.textContent = previous + " " + key;
    }
  } else if (key === "=") {
    if (operator && !fresh) {
      history.textContent = previous + " " + operator + " " + current + " =";
      current = format(calculate());
      if (current !== "Erro") {
        salvarHistorico(history.textContent, current);
      }
      previous = operator = null;
      fresh = true;
      if (current !== "Erro") celebrate();
    }
  } else {
    if (fresh || current === "Erro") {
      current = "0";
      fresh = false;
    }
    if (key === ",") {
      if (!current.includes(".")) current += ".";
    } else if (/^[0-9]$/.test(key) && current.length < 14)
      current = current === "0" ? key : current + key;
  }
  result.textContent = current.replace(".", ",");
  message.textContent =
    current === "Erro"
      ? "Ops! Não dá para dividir por zero."
      : current === "1000"
        ? "🏴‍☠️ Você encontrou o One Piece!"
        : "✧ Cada berry conta! ✧";
}
document
  .querySelectorAll("[data-key]")
  .forEach((button) =>
    button.addEventListener("click", () => press(button.dataset.key)),
  );
document.addEventListener("keydown", (event) => {
  const map = {
    Enter: "=",
    Escape: "AC",
    "*": "×",
    "/": "÷",
    "-": "−",
    ".": ",",
  };
  const key = map[event.key] || event.key;
  if (
    /^[0-9]$/.test(key) ||
    ["=", "AC", "×", "÷", "−", "+", ",", "%"].includes(key)
  ) {
    event.preventDefault();
    press(key);
  }
});
const figurinhas = document.querySelectorAll(".nami-slider img");
let indiceAtual = 0;

setInterval(() => {
  figurinhas[indiceAtual].style.opacity = "0";

  indiceAtual = (indiceAtual + 1) % figurinhas.length;

  figurinhas[indiceAtual].style.opacity = "1";
}, 3000);
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("./service-worker.js")
    .then(() => console.log("Aplicativo registrado!"))
    .catch((error) => console.log("Erro:", error));
}
let contasSalvas = JSON.parse(localStorage.getItem("namiHistorico") || "[]");

function salvarHistorico(conta, resposta) {
  contasSalvas.unshift({
    conta: conta,
    resposta: resposta,
  });

  contasSalvas = contasSalvas.slice(0, 100);

  localStorage.setItem("namiHistorico", JSON.stringify(contasSalvas));
}
const painelHistorico = document.querySelector("#history-panel");
const listaHistorico = document.querySelector("#history-list");

function mostrarHistorico() {
  listaHistorico.innerHTML = "";

  if (contasSalvas.length === 0) {
    listaHistorico.textContent = "Nenhuma conta ainda ♡";
    return;
  }

  contasSalvas.forEach((item) => {
    const div = document.createElement("div");
    div.className = "history-item";

    div.textContent = item.conta + " " + item.resposta.replace(".", ",");

    div.onclick = () => {
      current = item.resposta;
      previous = operator = null;
      fresh = true;
      history.textContent = "";
      result.textContent = current.replace(".", ",");
      painelHistorico.close();
    };

    listaHistorico.appendChild(div);
  });
}

document.querySelector("#history-btn").onclick = () => {
  mostrarHistorico();
  painelHistorico.showModal();
};

document.querySelector("#close-history").onclick = () => {
  painelHistorico.close();
};

document.querySelector("#clear-history").onclick = () => {
  contasSalvas = [];
  localStorage.removeItem("namiHistorico");
  mostrarHistorico();
};
