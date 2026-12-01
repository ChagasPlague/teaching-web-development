export const MINIMO_CARACTERES = 7;
export const MAXIMO_CARACTERES = 30;
export function validarTitulo(valor) {
  const texto = valor.trim();
  const tamanho = texto.length;
  const erro = tamanho < MINIMO_CARACTERES
    ? 'Título curto: digite no mínimo ' + MINIMO_CARACTERES + ' caracteres.'
    : tamanho > MAXIMO_CARACTERES
      ? 'Use no máximo ' + MAXIMO_CARACTERES + ' caracteres.' : '';
  return { valido: !erro, texto, erro };
}
export function novoEstado() { return { titulo:'', total:0, ultima:'', erro:'', sucesso:'' }; }
export function editar(estado,titulo) { return {...estado,titulo,erro:'',sucesso:''}; }
export function registrar(estado) {
  const resultado=validarTitulo(estado.titulo);
  if(!resultado.valido) return {...estado,erro:resultado.erro,sucesso:''};
  return {...estado,titulo:'',total:estado.total+1,ultima:resultado.texto,erro:'',sucesso:'Registro validado nesta sessão.'};
}
