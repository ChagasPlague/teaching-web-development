<script setup>
import { reactive, ref } from 'vue'
import { validarSugestao } from '../lib/validacao.js'

const emit = defineEmits(['sugestao'])
const campos = reactive({ titulo: '', descricao: '' })
const erros = reactive({ titulo: '', descricao: '' })
const sucesso = ref('')

function editar(campo) {
  erros[campo] = ''
  sucesso.value = ''
}
function limpar() {
  campos.titulo = ''
  campos.descricao = ''
  erros.titulo = ''
  erros.descricao = ''
  sucesso.value = ''
}
function registrar() {
  const resultado = validarSugestao(campos.titulo, campos.descricao)
  Object.assign(erros, resultado.erros)
  sucesso.value = ''
  if (!resultado.valido) return
  emit('sugestao', resultado.dados)
  limpar()
  sucesso.value = 'Sugestão registrada nesta sessão.'
}
</script>

<template>
  <form data-testid="suggestion-form" @submit.prevent="registrar" novalidate>
    <h2>Sugestões para a Ordem Sith</h2>
    <label for="sugestao-titulo">Título (5 a 60 caracteres)</label>
    <input id="sugestao-titulo" data-testid="title-input" v-model="campos.titulo"
      @input="editar('titulo')" :aria-invalid="!!erros.titulo" aria-describedby="erro-titulo" />
    <p id="erro-titulo" data-testid="title-error" class="erro" aria-live="polite">{{ erros.titulo }}</p>
    <label for="sugestao-descricao">Descrição (15 a 300 caracteres)</label>
    <textarea id="sugestao-descricao" data-testid="description-input" rows="5" v-model="campos.descricao"
      @input="editar('descricao')" :aria-invalid="!!erros.descricao" aria-describedby="erro-descricao"></textarea>
    <p id="erro-descricao" data-testid="description-error" class="erro" aria-live="polite">{{ erros.descricao }}</p>
    <div class="acoes">
      <button data-testid="submit-suggestion" type="submit">Registrar</button>
      <button data-testid="clear-suggestion" type="button" @click="limpar">Limpar</button>
    </div>
    <p data-testid="suggestion-success" role="status">{{ sucesso }}</p>
  </form>
</template>

<style scoped>
form { background: #211d22; border: 1px solid #4c3037; padding: 24px; display: grid; gap: 8px; }
h2 { margin: 0 0 12px; }
label { font-weight: 700; }
input, textarea { width: 100%; padding: 12px; background: #100e12; color: #f1e7e1; font: inherit; border: 1px solid #a28a92; border-radius: 4px; }
textarea { resize: vertical; }
.erro { color: #ff9ba1; min-height: 1.2em; margin: 0 0 8px; }
.acoes { display: flex; gap: 12px; flex-wrap: wrap; }
button { background: #b51222; color: white; border: 1px solid #ff5964; padding: 12px 18px; border-radius: 4px; }
button[type="button"] { background: #342a30; }
:focus-visible { outline: 3px solid #ff9ba1; outline-offset: 3px; }
[role="status"] { color: #b9e7c5; margin: 0; }
</style>
