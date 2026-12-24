import { api } from './api-fake.js';

const $ = (id) => document.getElementById(id);
const esc = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

let editando = null;

const formatarCpf = (valor) => valor
  .replace(/\D/g, '')
  .slice(0, 11)
  .replace(/(\d{3})(\d)/, '$1.$2')
  .replace(/(\d{3})(\d)/, '$1.$2')
  .replace(/(\d{3})(\d{1,2})$/, '$1-$2');

function mostrarStatus(mensagem, tipo = 'sucesso') {
  $('status').textContent = mensagem;
  $('status').className = `status ${tipo}`;
}

function limparErroCpf() {
  $('cpf').removeAttribute('aria-invalid');
  $('cpf-erro').textContent = '';
}

function definirModoEdicao(cliente = null) {
  if (!cliente) {
    editando = null;
    $('form-cliente').reset();
    limparErroCpf();
    $('titulo-formulario').textContent = 'Cadastrar cliente';
    $('salvar').textContent = 'Cadastrar';
    $('cancelar').hidden = true;
    return;
  }

  editando = cliente.id;
  $('nome').value = cliente.nome;
  $('cpf').value = formatarCpf(cliente.cpf);
  $('email').value = cliente.email;
  limparErroCpf();
  $('titulo-formulario').textContent = 'Editar cliente';
  $('salvar').textContent = 'Salvar alterações';
  $('cancelar').hidden = false;
  $('nome').focus();
}

async function carregar({ focarLista = false } = {}) {
  $('lista-container').setAttribute('aria-busy', 'true');
  mostrarStatus('Carregando clientes...');

  try {
    const clientes = await api.listar();
    $('lista').innerHTML = clientes.map((c) => `
      <tr>
        <td>${c.id}</td>
        <td>${esc(c.nome)}</td>
        <td>${esc(formatarCpf(c.cpf))}</td>
        <td>${esc(c.email)}</td>
        <td>
          <button type="button" class="acao botao-acao" data-editar="${c.id}">Editar</button>
          <button type="button" class="acao botao-remover" data-remover="${c.id}">Remover</button>
        </td>
      </tr>`).join('');
    if (!focarLista) mostrarStatus(`${clientes.length} cliente${clientes.length === 1 ? '' : 's'} carregado${clientes.length === 1 ? '' : 's'}.`);
  } catch (e) {
    mostrarStatus(e.erro || 'Não foi possível carregar os clientes.', 'erro');
  } finally {
    $('lista-container').setAttribute('aria-busy', 'false');
  }

  if (focarLista) $('titulo-lista').focus();
}

$('cpf').addEventListener('input', (evento) => {
  evento.target.value = formatarCpf(evento.target.value);
  limparErroCpf();
});

$('cancelar').addEventListener('click', () => {
  definirModoEdicao();
  mostrarStatus('Edição cancelada.');
  $('nome').focus();
});

$('form-cliente').addEventListener('submit', async (evento) => {
  evento.preventDefault();
  limparErroCpf();

  if (!$('form-cliente').checkValidity()) {
    $('form-cliente').reportValidity();
    return;
  }

  const dados = {
    nome: $('nome').value,
    cpf: $('cpf').value.replace(/\D/g, ''),
    email: $('email').value,
  };

  $('salvar').disabled = true;
  $('cancelar').disabled = true;
  $('form-cliente').setAttribute('aria-busy', 'true');
  mostrarStatus(editando ? 'Salvando alterações...' : 'Cadastrando cliente...');

  try {
    if (editando) await api.atualizar(editando, dados);
    else await api.criar(dados);

    const mensagem = editando ? 'Alterações salvas.' : 'Cliente cadastrado.';
    definirModoEdicao();
    await carregar();
    mostrarStatus(mensagem);
    $('nome').focus();
  } catch (e) {
    mostrarStatus(e.erro || 'Não foi possível salvar o cliente.', 'erro');
    $('cpf').setAttribute('aria-invalid', 'true');
    $('cpf-erro').textContent = e.erro || 'Revise os dados informados.';
  } finally {
    $('salvar').disabled = false;
    $('cancelar').disabled = false;
    $('form-cliente').setAttribute('aria-busy', 'false');
  }
});

$('lista').addEventListener('click', async (evento) => {
  const botao = evento.target.closest('button');
  if (!botao) return;

  if (botao.dataset.editar) {
    const clientes = await api.listar();
    const cliente = clientes.find((item) => item.id === Number(botao.dataset.editar));
    if (cliente) definirModoEdicao(cliente);
  }

  if (botao.dataset.remover) {
    const clientes = await api.listar();
    const cliente = clientes.find((item) => item.id === Number(botao.dataset.remover));
    if (!cliente) return;

    if (!window.confirm(`Remover o cliente ${cliente.nome}? Esta ação não pode ser desfeita.`)) return;

    botao.disabled = true;
    mostrarStatus('Removendo cliente...');
    try {
      await api.remover(cliente.id);
      await carregar({ focarLista: true });
      mostrarStatus(`${cliente.nome} removido.`);
    } catch (e) {
      botao.disabled = false;
      mostrarStatus(e.erro || 'Não foi possível remover o cliente.', 'erro');
    }
  }
});

carregar();
