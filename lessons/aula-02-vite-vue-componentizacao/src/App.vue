<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import AppFooter from './components/AppFooter.vue'
import SuggestionForm from './components/SuggestionForm.vue'

const projetos = [
  { id: 1, titulo: 'O lado sombrio da força precisa de você!', descricao: 'Venha para o lado vencedor, filho. A galaxia não vai se escurecer sozinha!' },
  { id: 2, titulo: 'Crônicas do Lado Sombrio', descricao: 'Explore os arquivos da galáxia e as histórias da Ordem Sith.' }
]
const interesses = ref(0)
const ultimoInteresse = ref('')
const totalSugestoes = ref(0)
const ultimaSugestao = ref(null)
function registrarInteresse(titulo) {
  interesses.value++
  ultimoInteresse.value = titulo
}
function registrarSugestao(dados) {
  totalSugestoes.value++
  ultimaSugestao.value = dados
}
</script>

<template>
  <div class="page-shell">
    <AppHeader />
    <main class="conteudo">
      <ProjectCard v-for="projeto in projetos" :key="projeto.id"
        :titulo="projeto.titulo" :descricao="projeto.descricao" @interesse="registrarInteresse" />
      <section class="resumo" aria-live="polite">
        <h2>Interesses</h2>
        <p>Total: <strong data-testid="interest-total">{{ interesses }}</strong></p>
        <p v-if="ultimoInteresse">Último: {{ ultimoInteresse }}</p>
      </section>
      <SuggestionForm @sugestao="registrarSugestao" />
      <section class="resumo" aria-live="polite">
        <h2>Sugestões desta sessão</h2>
        <p>Total: <strong data-testid="suggestion-total">{{ totalSugestoes }}</strong></p>
        <template v-if="ultimaSugestao">
          <h3 data-testid="suggestion-last-title">{{ ultimaSugestao.titulo }}</h3>
          <p class="descricao" data-testid="suggestion-last-description">{{ ultimaSugestao.descricao }}</p>
        </template>
        <p v-else>Nenhuma sugestão registrada.</p>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.conteudo { display: grid; gap: 20px; }
.resumo { padding: 16px 24px; border: 1px solid #4c3037; background: #211d22; }
.resumo h2 { margin-top: 0; }
.descricao { white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
