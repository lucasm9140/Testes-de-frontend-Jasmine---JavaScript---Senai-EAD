# 🧩 Testes de Frontend — Jasmine | JavaScript | SENAI EAD

Este repositório foi desenvolvido como parte do curso **Desenvolvedor Fullstack – SENAI EAD**, no módulo de **Testes de Frontend**.  
O objetivo do projeto é demonstrar a aplicação prática de **testes unitários em JavaScript**, utilizando o framework **Jasmine**, garantindo **qualidade, confiabilidade e manutenção de código** no desenvolvimento web.

---

## 🚀 Objetivo do Projeto

Implementar e validar funções de frontend através de testes automatizados, aplicando:
- Boas práticas de **testes unitários**.
- Organização modular de código.
- Depuração de erros e correção de sequência de scripts.
- Conceitos de **garantia de qualidade (QA)** e **manutenibilidade de software**.

---

## 🧠 Tecnologias e Conceitos Utilizados

| Tecnologia / Conceito | Descrição |
|------------------------|------------|
| **JavaScript (ES6)** | Criação e validação de funções lógicas de negócio. |
| **Jasmine** | Framework de testes unitários para frontend. |
| **HTML/CSS** | Ambiente de execução dos testes via SpecRunner. |
| **Depuração de Scripts** | Identificação e correção de erros de carregamento e sintaxe. |
| **Boas Práticas de QA** | Estruturação e análise de *specs* de teste. |

---

## 🧩 Estrutura do Projeto

📦 testes-frontend-jasmine
┣ 📂 lib
┃ ┗ 📜 jasmine.js / boot.js / etc.
┣ 📂 src
┃ ┣ 📜 calculadora.js
┃ ┗ 📜 maioridade.js
┣ 📂 spec
┃ ┣ 📜 calculadora.spec.js
┃ ┗ 📜 maioridade.spec.js
┣ 📜 SpecRunner.html
┗ 📜 README.md


---

## ⚙️ Como Executar os Testes

1. Clone este repositório:
   ```bash
   git clone https://github.com/lucasm9140/testes-frontend-jasmine.git
Abra o arquivo SpecRunner.html em seu navegador.

Visualize os resultados dos testes automatizados diretamente na interface do Jasmine.

Corrija ou adicione novas funções e specs conforme necessário.

📸 Exemplos de Testes
Função de Validação de Idade
js
Copiar código
function maioridade(idade) {
  return idade >= 18 ? "Maior Idade" : "Menor Idade";
}
Especificação Jasmine
js
Copiar código
describe("Teste de Validação - Idade", function() {
  it("Deve retornar 'Maior Idade' para 18 anos ou mais", function() {
    expect(maioridade(18)).toBe("Maior Idade");
  });
  it("Deve retornar 'Menor Idade' para menores de 18", function() {
    expect(maioridade(10)).toBe("Menor Idade");
  });
});
🧾 Resultados Esperados
6 specs, 0 failures ✔️

Código validado com sucesso.

Execução de testes rápida e legível.

Estrutura modular e facilmente expansível para novos cenários.

👨‍💻 Autor
Lucas Matheus Rodrigues de Jesus
Desenvolvedor Fullstack | SENAI EAD
📫 LinkedIn
💻 GitHub

🏷️ Licença
Este projeto é de uso educacional e faz parte do curso Desenvolvedor Fullstack – SENAI EAD.
Sinta-se à vontade para utilizar como referência em estudos e portfólio.
