# Revisão das aulas 01 a 04

## Aula 01
A página personalizada, o backlog e o ticket de saída existem. Revise as lacunas do mapa individual conforme sua própria experiência. Confirme execução HTTP, Network, clique e Console.

## Aula 02 — roteiro para explicar o ticket
- Vue é o framework da interface; Vite fornece o servidor de desenvolvimento, HMR e build.
- Um componente encapsula uma parte da interface, com responsabilidades e estilo próprios; AppHeader representa o cabeçalho.
- É possível observar a organização pelos imports e tags de AppHeader, ProjectCard e AppFooter no App.vue, além da interface em execução.
- A rota usada e suas limitações precisam ser confirmadas pela dupla; npm permite HMR, Python serve o build pronto, sem recompilar Vue.

## Aula 03
O App envia título e descrição aos cartões por props; cada cartão mantém seu estado com ref e emite interesse uma única vez. O App soma os eventos. A interface ainda precisa de demonstração no navegador.

## Aula 04
O formulário usa reactive e ref, valida por uma função pura e emite o objeto normalizado para o App. O total de sugestões é independente dos interesses. Os 9 testes próprios de lógica passaram na revisão. O checker oficial continua intacto em course/; mantenha o Vite aberto e execute node course/runner.mjs check 04. O relatório ficará em docs/entregas/missao-04/checker-04.json.

## Evidências que faltam
Registre apenas testes executados: rota, commit, ambiente, entrada, esperado, observado, evidência, limitações e auxílio utilizado conforme a ficha oficial. Não assinale revisão por pares ou execução visual sem realizá-las.
