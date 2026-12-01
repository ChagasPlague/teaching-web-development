import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validarTitulo,novoEstado,editar,registrar} from '../shared/regra.mjs';
test('limites 6/7 e 30/31',()=>{for(const [n,esperado] of [[6,false],[7,true],[30,true],[31,false]])assert.equal(validarTitulo('x'.repeat(n)).valido,esperado)});
test('trim externo preserva espaços internos',()=>assert.equal(validarTitulo('  Memória  coletiva  ').texto,'Memória  coletiva'));
test('inválido não incrementa e editar limpa erro',()=>{let e=registrar(editar(novoEstado(),'   '));assert.equal(e.total,0);assert.ok(e.erro);e=editar(e,'Biblioteca');assert.equal(e.erro,'');e=registrar(e);assert.equal(e.total,1);assert.equal(e.titulo,'');assert.ok(e.sucesso)});
test('duas instâncias mantêm estados independentes',()=>{let a=novoEstado(),b=novoEstado();a=registrar(editar(a,'Biblioteca'));assert.equal(b.total,0);b=registrar(editar(b,'Feira escolar'));assert.equal(a.ultima,'Biblioteca');assert.equal(b.ultima,'Feira escolar')});
test('submissão vazia após salvar não duplica',()=>{const e=registrar(editar(novoEstado(),'Biblioteca'));assert.equal(registrar(e).total,1)});
