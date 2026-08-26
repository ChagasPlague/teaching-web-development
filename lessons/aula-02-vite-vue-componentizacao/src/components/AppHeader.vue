<template>
  <header class="app-header">
    <p class="eyebrow">Ordem Sith ` Projeto Integrador</p>
    <h1>Lado Sombrio da força</h1>
    <p>Um protótipo em Vue 3 para organizar a ascensão de um novo Lorde Sith, muito maligno.</p>
  </header>
</template>

<style scoped>
.app-header {
  padding: 28px 0 24px;
  border-bottom: 2px solid #8f101b;
}

.app-header h1 {
  margin: 0;
  color: #f1e7e1;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2rem, 7vw, 3.5rem);
  line-height: 1.05;
}

.app-header > p:last-child {
  margin: 12px 0 0;
  line-height: 1.6;
}

.eyebrow {
  margin: 0 0 8px;
  color: #e52b38;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
</style>

