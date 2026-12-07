
# NPS Calculator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Version](https://img.shields.io/badge/Version-1.0-blue)



![Status](https://img.shields.io/badge/Status-Homologado-success)
![Tests](https://img.shields.io/badge/Tests-10%2F10-success)

## Demonstração online

[Acessar a Calculadora de NPS](https://claudiohribeiro.github.io/nps-calculator/)

## Qualidade e homologação

A versão 1.0 foi submetida a 10 testes funcionais
manuais, obtendo 100% de aprovação.

[Consultar relatório de testes](TESTS.md)

## Sobre o projeto

A NPS Calculator é uma aplicação web desenvolvida como
parte do Projeto Integrador da graduação em Engenharia
de Software da Gran Faculdade.

O projeto conecta minha experiência profissional em
Customer Experience aos conhecimentos adquiridos
durante minha formação em tecnologia.

## Objetivo

Desenvolver uma aplicação simples e funcional para
calcular o Net Promoter Score (NPS), aplicando conceitos
fundamentais de desenvolvimento web e lógica de programação.

## Funcionalidades

- Inserção da quantidade de clientes promotores.
- Inserção da quantidade de clientes neutros.
- Inserção da quantidade de clientes detratores.
- Cálculo automático do NPS ao clicar no botão.
- Validação dos dados informados.
- Exibição do resultado.
- Interface adaptável a diferentes tamanhos de tela.

## Regra de negócio

O Net Promoter Score é um indicador utilizado para
mensurar a lealdade dos clientes.

As respostas são classificadas em três categorias:

- Promotores: notas 9 e 10.
- Neutros: notas 7 e 8.
- Detratores: notas de 0 a 6.

Fórmula:

NPS = % de Promotores - % de Detratores

O resultado varia entre -100 e +100.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização da interface |
| JavaScript | Lógica de programação |
| GitHub | Versionamento e documentação |

## Estrutura do projeto

- index.html — Estrutura da página.
- style.css — Identidade visual.
- script.js — Lógica de cálculo.
- README.md — Documentação do projeto.

## Como executar

1. Faça o download dos arquivos do repositório.
2. Abra o arquivo index.html no navegador.
3. Informe as quantidades de respostas.
4. Clique em Calcular NPS.
5. Visualize o resultado.

## Casos de teste previstos

| Promotores | Neutros | Detratores | Resultado esperado |
|---:|---:|---:|---:|
| 80 | 10 | 10 | 70 |
| 100 | 0 | 0 | 100 |
| 0 | 0 | 100 | -100 |
| 50 | 0 | 50 | 0 |
| 0 | 100 | 0 | 0 |
| 0 | 0 | 0 | Mensagem de validação |
| -10 | 20 | 30 | Mensagem de validação |

## Competências desenvolvidas

### Hard Skills

- Desenvolvimento web.
- Lógica de programação.
- Estruturas condicionais.
- Manipulação do DOM.
- Validação de dados.
- Documentação técnica.
- Versionamento de código.

### Soft Skills

- Pensamento analítico.
- Resolução de problemas.
- Organização.
- Criatividade.
- Aprendizado contínuo.

## Melhorias futuras

- [ ] Inclusão da calculadora de CSAT.
- [ ] Histórico de resultados.
- [ ] Visualização por gráficos.
- [ ] Importação de dados.
- [ ] Exportação de resultados.
- [ ] Dashboard de indicadores de CX.

## Autor

**Claudio Henrique Ribeiro da Silva**

Coordenador de Experiência do Cliente e estudante
de Engenharia de Software.

Interesses profissionais:

Customer Experience | Process Excellence |
Digital Transformation | Innovation | Technology

GitHub: https://github.com/claudiohribeiro

---

Projeto acadêmico desenvolvido para fins educacionais.

Versão 1.0 — Dezembro de 2026.

