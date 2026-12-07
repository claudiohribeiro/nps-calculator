
# Relatório de Testes — NPS Calculator

## 1. Identificação

- Projeto: NPS Calculator
- Versão: 1.0
- Data: 07/12/2026
- Responsável: Claudio Henrique Ribeiro da Silva
- Ambiente: GitHub Pages
- Tipo de teste: Funcional manual

## 2. Objetivo

Validar o funcionamento da aplicação, garantindo
a precisão dos cálculos e o tratamento adequado
de entradas inválidas.

## 3. Casos de teste

| ID | Promotores | Neutros | Detratores | Resultado esperado | Status |
|---|---:|---:|---:|---|---|
| CT01 | 80 | 10 | 10 | 70.00 | ✅ Aprovado |
| CT02 | 100 | 0 | 0 | 100.00 | ✅ Aprovado |
| CT03 | 0 | 0 | 100 | -100.00 | ✅ Aprovado |
| CT04 | 50 | 0 | 50 | 0.00 | ✅ Aprovado |
| CT05 | 0 | 100 | 0 | 0.00 | ✅ Aprovado |
| CT06 | 0 | 0 | 0 | Mensagem de validação | ✅ Aprovado |
| CT07 | -10 | 20 | 30 | Mensagem de validação | ✅ Aprovado |
| CT08 | 10.5 | 20 | 30 | Mensagem de validação | ✅ Aprovado |
| CT09 | 1 | 1 | 0 | 50.00 | ✅ Aprovado |
| CT10 | Vazio | 10 | 10 | Mensagem de validação | ✅ Aprovado |

## 4. Indicadores da homologação

- Total de testes planejados: 10
- Total de testes executados: 10
- Testes aprovados: 10
- Testes reprovados: 0
- Taxa de aprovação: 100%

## 5. Conclusão

A aplicação apresentou comportamento adequado
em todos os cenários funcionais testados,
incluindo valores positivos, negativos,
decimais, campos vazios e ausência de respostas.

A versão 1.0 está homologada considerando
o escopo funcional definido para o projeto.

## 6. Ambiente de produção

https://claudiohribeiro.github.io/nps-calculator/
