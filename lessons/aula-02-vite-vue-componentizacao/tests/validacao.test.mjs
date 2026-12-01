import assert from 'node:assert/strict'
import { validarSugestao } from '../src/lib/validacao.js'
for (const [a,b,esperado] of [[4,15,false],[5,15,true],[60,300,true],[61,15,false],[5,14,false],[5,301,false],[0,0,false]]) {
  assert.equal(validarSugestao('a'.repeat(a),'b'.repeat(b)).valido, esperado)
}
assert.equal(validarSugestao('  abc  de  ', '  descrição válida longa  ').dados.titulo, 'abc  de')
assert.equal(validarSugestao('   ', '   ').valido, false)
console.log('Validação: 9 verificações aprovadas.')
