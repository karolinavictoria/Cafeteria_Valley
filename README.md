# Cafeteria Valley

Projeto acadêmico de uma página web institucional para a cafeteria fictícia **Valley**.

O site foi desenvolvido como parte do artigo **“Gerenciamento do escopo em um projeto de desenvolvimento de uma página web para a Cafeteria Valley”**, produzido para a disciplina de **Gestão de Projetos**.

> A Cafeteria Valley, seus produtos, preços, endereço e horários são fictícios e possuem finalidade exclusivamente acadêmica.

## Objetivo do projeto

Desenvolver uma página web institucional que apresente a identidade da Cafeteria Valley e disponibilize, de forma clara e responsiva, informações sobre a empresa, o cardápio e a localização.

Além da implementação técnica, o projeto é utilizado para estudar a importância do gerenciamento do escopo no desenvolvimento de software, desde o levantamento dos requisitos até a validação das entregas.

## Objetivos específicos

- Definir o escopo e os requisitos da página web.
- Criar uma identidade visual coerente com a proposta da cafeteria.
- Apresentar a história e os valores da Valley.
- Disponibilizar um cardápio digital organizado por categorias.
- Informar endereço e horários de funcionamento ilustrativos.
- Desenvolver uma interface adaptável a computadores, tablets e celulares.
- Verificar se as entregas atendem ao escopo planejado.
- Registrar a evolução do projeto em sprints.

## Escopo do produto

O escopo definido para a página inclui:

- Cabeçalho com marca e menu de navegação.
- Seção inicial de apresentação.
- Seção sobre a história da cafeteria.
- Cardápio com imagens, descrições e preços ilustrativos.
- Organização do cardápio nas categorias “Cafés e bebidas”, “Salgados” e “Doces”.
- Seção com endereço e horários de funcionamento.
- Janela com informações de localização.
- Rodapé com navegação e identificação da cafeteria.
- Layout responsivo.
- Recursos básicos de acessibilidade, como HTML semântico, textos alternativos e navegação por teclado.

## Fora do escopo

Para manter o projeto compatível com o objetivo acadêmico e evitar o crescimento não controlado do escopo, não fazem parte desta versão:

- Sistema de pedidos ou delivery.
- Pagamentos on-line.
- Cadastro e autenticação de clientes.
- Banco de dados.
- Painel administrativo.
- Integração com mapas ou localização real.
- Controle de estoque.
- Publicação de preços e informações comerciais reais.

## Organização das sprints

O desenvolvimento foi dividido em três sprints, utilizando uma adaptação do Scrum para trabalho individual.

### Sprint 1 — Planejamento e apresentação

- Definição do escopo inicial.
- Análise do protótipo visual.
- Definição da identidade visual.
- Construção da estrutura HTML.
- Desenvolvimento do cabeçalho, apresentação e navegação.
- Criação da seção sobre a cafeteria.

### Sprint 2 — Cardápio digital

- Criação da seção de cardápio.
- Inclusão das imagens dos produtos.
- Organização dos itens por categorias.
- Inclusão de nomes, descrições e preços ilustrativos.
- Ajuste do enquadramento e da apresentação das imagens.

### Sprint 3 — Informações e validação

- Inclusão da localização e dos horários.
- Desenvolvimento do rodapé.
- Adaptação do layout para diferentes tamanhos de tela.
- Testes de navegação, imagens e responsividade.
- Validação das entregas em relação ao escopo definido.

## Gerenciamento do projeto

O projeto combina práticas de diferentes abordagens de gerenciamento:

- **Scrum adaptado:** organização do trabalho em sprints e acompanhamento incremental das entregas, considerando que o desenvolvimento é individual.
- **Jira:** registro e acompanhamento de tarefas, histórias e atividades relacionadas às sprints.
- **PMBOK:** apoio à definição, planejamento, controle e validação do escopo do projeto.

Essa combinação permite acompanhar o avanço do produto e controlar solicitações de mudança, reduzindo o risco de expansão não planejada do escopo.

## Requisitos funcionais

- RF01 — Apresentar a identidade da Cafeteria Valley.
- RF02 — Permitir a navegação entre as seções da página.
- RF03 — Apresentar a história da cafeteria.
- RF04 — Exibir produtos organizados por categorias.
- RF05 — Exibir imagem, nome, descrição e preço de cada produto.
- RF06 — Apresentar endereço e horários ilustrativos.
- RF07 — Exibir informações de localização ao acionar o botão “Como chegar”.

## Requisitos não funcionais

- RNF01 — Utilizar HTML5, CSS3 e JavaScript.
- RNF02 — Possuir interface responsiva.
- RNF03 — Manter identidade visual consistente com o protótipo.
- RNF04 — Utilizar estrutura de arquivos simples e organizada.
- RNF05 — Possuir navegação compreensível e elementos acessíveis.
- RNF06 — Funcionar em navegadores modernos sem instalação de dependências.

## Tecnologias utilizadas

- **HTML5:** estrutura e semântica da página.
- **CSS3:** identidade visual, layout e responsividade.
- **JavaScript:** interação da janela de localização.
- **Figma:** protótipo e referência visual.
- **Jira:** organização e acompanhamento das atividades.

## Protótipo visual

O layout foi desenvolvido com base no protótipo da Cafeteria Valley criado no Figma:

[Acessar o protótipo no Figma](https://www.figma.com/design/OFkm1uzTJnul0d6jx3x7gz/Cafeteria-Valley?node-id=0-1&m=dev)

## Estrutura do projeto

```text
Valley/
├── assets/
│   └── imagens/       # Fotografias utilizadas na página e no cardápio
├── css/
│   └── style.css      # Estilos, layout e responsividade
├── docs/              # Documentos e evidências do projeto
├── js/
│   └── script.js      # Comportamento da janela de localização
├── index.html         # Estrutura principal da página
└── README.md          # Documentação do projeto
```

## Como executar

O projeto não utiliza bibliotecas externas ou processo de compilação.

1. Baixe ou copie a pasta do projeto.
2. Abra a pasta `Valley`.
3. Abra o arquivo `index.html` em um navegador moderno.

Também é possível utilizar uma extensão de servidor local, como o Live Server do Visual Studio Code, para visualizar as alterações durante o desenvolvimento.

## Validação do escopo

A validação deve confirmar se os itens planejados foram entregues sem incluir funcionalidades externas ao objetivo do projeto. Entre os pontos verificados estão:

- Funcionamento dos links de navegação.
- Exibição correta das imagens.
- Organização dos produtos por categorias.
- Funcionamento da janela de localização.
- Legibilidade dos textos e preços.
- Adaptação do layout a diferentes tamanhos de tela.
- Correspondência entre as entregas e os requisitos definidos.

## Possíveis melhorias futuras

Funcionalidades adicionais podem ser consideradas em uma nova versão, desde que sejam analisadas e aprovadas por meio do processo de controle de mudanças do escopo:

- Integração com um mapa real.
- Filtros interativos no cardápio.
- Formulário de contato.
- Tema com maior contraste.
- Otimização adicional das imagens.
- Testes automatizados de interface.

## Autoria e finalidade

Projeto desenvolvido para fins acadêmicos na disciplina de **Gestão de Projetos**, com foco no estudo do gerenciamento do escopo aplicado ao desenvolvimento de uma página web.
