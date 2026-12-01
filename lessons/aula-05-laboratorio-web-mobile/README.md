# Aula 05 — Laboratório Web e Mobile

Implementação de estudo do componente universal para as configurações finais das missões. O mesmo TSX é renderizado duas vezes por React Native Web; cada instância mantém seu próprio estado. A regra de negócio está separada em shared/regra.mjs. O código pode ser integrado a um aplicativo Expo compatível.

## Executar

Node >=22.13. Execute npm ci, npm test, npm run build e npm run preview. Abra http://127.0.0.1:8080. As duas prévias são aplicações no navegador, não um emulador. Nenhuma informação é enviada ao professor.

## Conferência das missões

- Configurações: título Memórias do IFMA; dica Biblioteca escolar; mínimo 7 e máximo 30; novo nome do botão; mensagem de erro e sucesso; azul escuro.
- Regras: validação inclusiva, trim sem remover espaços internos, contador e última memória, edição remove feedback antigo e registro inválido não soma.
- Conceitos para revisar: useState mantém estado da instância; onChangeText atualiza a entrada; React Native Web renderiza o TSX no navegador; Expo permite execução nativa em ambiente compatível.
- Para reproduzir o roteiro oficial, visite o [laboratório do professor](https://thalesvalente.github.io/teaching-web-development/lessons/aula-05-laboratorio-web-mobile/). Esta implementação não substitui a ficha, os quizzes, o placar oficial nem o teste presencial das duas prévias.

Os testes de lógica publicados foram executados em JavaScript: cinco grupos e 15 verificações passaram. O build, o teste visual e conferência de XP no portal permanecem sem verificação. Não foram criados relatórios de evidências fictícias.
