const botao = document.querySelector('#acao');
const status = document.querySelector('#status');

botao.addEventListener('click', () => {
  status.textContent = 'Seu pedido de ingresso foi enviado ao Conselho Jedi.';
});

