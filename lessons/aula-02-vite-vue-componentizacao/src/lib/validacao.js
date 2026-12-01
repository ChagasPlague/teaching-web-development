export function validarSugestao(titulo, descricao) {
  const dados = { titulo: titulo.trim(), descricao: descricao.trim() };
  const erros = { titulo: '', descricao: '' };
  if (!dados.titulo) erros.titulo = 'Informe o título.';
  else if (dados.titulo.length < 5 || dados.titulo.length > 60) erros.titulo = 'Use de 5 a 60 caracteres.';
  if (!dados.descricao) erros.descricao = 'Informe a descrição.';
  else if (dados.descricao.length < 15 || dados.descricao.length > 300) erros.descricao = 'Use de 15 a 300 caracteres.';
  return { dados, erros, valido: !erros.titulo && !erros.descricao };
}
