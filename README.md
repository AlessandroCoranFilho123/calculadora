# 🧮 Calculadora

**Calculadora web funcional com alternância de temas** – Ferramenta de cálculos rápidos com avaliador de expressões próprio (sem `eval`), feedback visual e suporte a dispositivos móveis.

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JS" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

## 🔗 Acessar o site

Hospedado gratuitamente na Vercel:

<div align="center">

**[calculadora-ten-gules.vercel.app](https://calculadora-ten-gules.vercel.app/)**

</div>

## 📸 Capturas de tela

<div align="center">
  <p>Representação do projeto em modo claro e escuro.</p>
  <img src="/imagens/modo-claro.webp" alt="Calculadora em modo claro" width="100%" />
  <img src="/imagens/modo-escuro.webp" alt="Calculadora em modo escuro" width="100%" />
</div>

## ✨ Funcionalidades

- **Operações básicas** – adição, subtração, multiplicação e divisão com prioridade matemática correta
- **Avaliador próprio** – parser de expressões dedicado (sem `eval`), com tratamento de erros, vírgula decimal e divisão por zero
- **Entrada via teclado** – digitação filtrada no visor, `Enter` calcula e `Esc` limpa
- **Modo Dark/Light** – alternância de tema com persistência via `localStorage`
- **Design responsivo** – interface adaptável para desktop, tablets e celulares
- **UI consistente** – variáveis CSS, unidades escaláveis (REM) e ícones SVG

## 🛠️ Tecnologias

- HTML5
- CSS3 (variáveis customizadas, Grid)
- JavaScript (parser de expressões, `localStorage`, delegação de eventos)

## ▶️ Como executar localmente

O site é estático e não depende de build. Basta abrir o `index.html` no navegador ou servir a pasta raiz do projeto (recomendado, pois os caminhos são absolutos):

```bash
# na raiz do projeto
python -m http.server 8080
# depois acesse http://localhost:8080
```

## 💡 Como utilizar

1. Clique nos botões ou digite direto no visor (apenas números e operadores são aceitos).
2. Pressione `=` ou `Enter` para calcular.
3. Use `DEL`/`Backspace` para apagar o último caractere e `C`/`Esc` para limpar tudo.
