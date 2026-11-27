(() => {
  "use strict";

  const display = document.getElementById("display");
  const body = document.body;
  const modeToggle = document.getElementById("mode-toggle");
  const THEME_KEY = "calculadora-tema";
  let resetOnNextInput = false;

  /* ── Avaliador de expressões (sem eval) ──────────────────────────
     Gramática: expressão → termo ((+|-) termo)*
                termo      → fator ((*|/) fator)*
                fator      → (-|+)* número                          */
  function evaluate(expression) {
    const chars = String(expression).replace(/,/g, ".").replace(/\s+/g, "");
    let pos = 0;

    if (!/^[0-9.+\-*/]+$/.test(chars)) throw new Error("Caractere inválido");

    function parseNumber() {
      const start = pos;
      while (pos < chars.length && /[0-9.]/.test(chars[pos])) pos++;
      const str = chars.slice(start, pos);

      if (!/^\d+(\.\d*)?$|^\.\d+$/.test(str)) throw new Error("Número inválido");
      return parseFloat(str);
    }

    function parseFactor() {
      if (chars[pos] === "-") {
        pos++;
        return -parseFactor();
      }
      if (chars[pos] === "+") {
        pos++;
        return parseFactor();
      }
      return parseNumber();
    }

    function parseTerm() {
      let value = parseFactor();

      while (chars[pos] === "*" || chars[pos] === "/") {
        const operator = chars[pos++];
        const divisor = parseFactor();

        if (operator === "*") {
          value *= divisor;
        } else {
          if (divisor === 0) throw new Error("Divisão por zero");
          value /= divisor;
        }
      }
      return value;
    }

    function parseExpression() {
      let value = parseTerm();

      while (chars[pos] === "+" || chars[pos] === "-") {
        const operator = chars[pos++];
        if (operator === "+") {
          value += parseTerm();
        } else {
          value -= parseTerm();
        }
      }

      if (pos !== chars.length) throw new Error("Expressão incompleta");
      return value;
    }

    const result = parseExpression();
    if (!Number.isFinite(result)) throw new Error("Resultado inválido");
    return result;
  }

  /* ── Operações da calculadora ─────────────────────────────────── */
  function appendValue(value) {
    if (resetOnNextInput) {
      display.value = "";
      resetOnNextInput = false;
    }
    display.value += value;
  }

  function clearDisplay() {
    display.value = "";
    resetOnNextInput = false;
  }

  function deleteLast() {
    display.value = display.value.slice(0, -1);
  }

  function calculate() {
    if (!display.value.trim()) return;

    try {
      const result = evaluate(display.value);
      display.value = Number.isInteger(result)
        ? String(result)
        : result.toFixed(4).replace(/\.?0+$/, "");
    } catch {
      display.value = "Erro";
    }
    resetOnNextInput = true;
  }

  /* ── Botões (delegação de eventos, sem onclick inline) ────────── */
  document.querySelector(".botoes").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.action === "clear") clearDisplay();
    else if (button.dataset.action === "delete") deleteLast();
    else if (button.dataset.action === "calculate") calculate();
    else if (button.dataset.key) appendValue(button.dataset.key);
  });

  /* ── Entrada via teclado ──────────────────────────────────────── */
  display.addEventListener("input", () => {
    display.value = display.value.replace(/[^0-9.,+\-*/]/g, "");
  });

  display.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      calculate();
    } else if (event.key === "Escape") {
      clearDisplay();
    }
  });

  /* ── Tema claro/escuro com persistência ───────────────────────── */
  function applyTheme(theme) {
    const light = theme === "light";
    body.classList.toggle("light-mode", light);
    body.classList.toggle("dark-mode", !light);
    document.documentElement.style.colorScheme = light ? "light" : "dark";
    modeToggle.setAttribute("aria-label", light ? "Alternar para modo escuro" : "Alternar para modo claro");
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch {
    /* localStorage indisponível: mantém o padrão escuro */
  }
  applyTheme(savedTheme === "light" ? "light" : "dark");

  modeToggle.addEventListener("click", () => {
    const nextTheme = body.classList.contains("light-mode") ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      /* segue sem persistência */
    }
  });
})();
