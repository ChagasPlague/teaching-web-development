<script setup>
import { ref } from 'vue'
const props = defineProps({ titulo: String, descricao: String })
const emit = defineEmits(['interesse'])
const marcado = ref(false)
function marcar() {
  if (marcado.value) return
  marcado.value = true
  emit('interesse', props.titulo)
}
</script>

<template>
  <article class="project-card">
    <p class="label">Alerta da galáxia</p>
    <h2>{{ props.titulo }}</h2>
    <p>{{ props.descricao }}</p>
    <button type="button" :disabled="marcado" @click="marcar">
      {{ marcado ? 'Interesse registrado' : 'Marcar interesse' }}
    </button>
  </article>
</template>

<style scoped>
.project-card {
  padding: 28px;
  background: #211d22;
  border: 1px solid #4c3037;
  border-left: 8px solid #d7192a;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
}

.project-card h2 {
  margin: 0;
  color: #f1e7e1;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.55rem, 5vw, 2.2rem);
  line-height: 1.15;
}

.project-card > p:not(.label) {
  margin: 12px 0 20px;
  line-height: 1.6;
}

.label {
  margin: 0 0 8px;
  color: #ff5964;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

button {
  padding: 12px 18px;
  color: #ffffff;
  font-weight: 700;
  background: #b51222;
  border: 1px solid #ff5964;
  border-radius: 4px;
}

button:hover {
  background: #e01c2d;
}

button:focus-visible {
  outline: 3px solid #ff9ba1;
  outline-offset: 3px;
}
button:disabled { opacity: 0.7; cursor: default; }
</style>

