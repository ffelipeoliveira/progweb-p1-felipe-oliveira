// Faixa de mensagem no topo: resultado das ações (criar, editar, remover).
const caixa = document.querySelector('#aviso');
let temporizador;

function mostrar(tipo, texto) {
  window.clearTimeout(temporizador);
  caixa.className = `alert alert-${tipo}`;
  caixa.textContent = texto; // textContent: nunca interpreta HTML
  temporizador = window.setTimeout(() => {
    caixa.className = 'alert d-none';
    caixa.textContent = '';
  }, 5000);
}

export const aviso = {
  sucesso: (texto) => mostrar('success', texto),
  erro: (texto) => mostrar('danger', texto),
  limpar() {
    window.clearTimeout(temporizador);
    caixa.className = 'alert d-none';
    caixa.textContent = '';
  },
};
