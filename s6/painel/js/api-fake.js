// API de mentira, em memória. NÃO faz parte da avaliação e NÃO precisa ser alterada.
// Ela imita a banco-api da S3: demora para responder e devolve erros no formato
// { status, erro: "mensagem" }. Assim a tela funciona sem backend ligado.

const ATRASO_MS = 900;

let proximoId = 4;
let clientes = [
  { id: 1, nome: 'Ana Lima', cpf: '11122233344', email: 'ana@exemplo.com' },
  { id: 2, nome: 'Bruno Souza', cpf: '55566677788', email: 'bruno@exemplo.com' },
  { id: 3, nome: 'Carla Dias', cpf: '99900011122', email: 'carla@exemplo.com' },
];

const esperar = () => new Promise((ok) => setTimeout(ok, ATRASO_MS));

function falhar(status, erro) {
  const e = new Error(erro);
  e.status = status;
  e.erro = erro;
  throw e;
}

function validar({ nome, cpf, email }, idAtual = null) {
  if (!nome || nome.trim().length < 3) falhar(422, 'Informe o nome completo (mínimo de 3 letras).');
  if (!/^\d{11}$/.test(cpf ?? '')) falhar(422, 'O CPF deve ter 11 números, sem pontos nem traço.');
  if (!/^\S+@\S+\.\S+$/.test(email ?? '')) falhar(422, 'Informe um e-mail válido, como nome@exemplo.com.');
  if (clientes.some((c) => c.cpf === cpf && c.id !== idAtual)) {
    falhar(409, 'Já existe um cliente com este CPF.');
  }
}

export const api = {
  requisicoes: 0,

  async listar() {
    this.requisicoes++;
    await esperar();
    return clientes.map((c) => ({ ...c }));
  },

  async criar(dados) {
    this.requisicoes++;
    await esperar();
    validar(dados);
    const novo = { id: proximoId++, nome: dados.nome.trim(), cpf: dados.cpf, email: dados.email };
    clientes.push(novo);
    return { ...novo };
  },

  async atualizar(id, dados) {
    this.requisicoes++;
    await esperar();
    const cliente = clientes.find((c) => c.id === id);
    if (!cliente) falhar(404, 'Cliente não encontrado.');
    validar(dados, id);
    Object.assign(cliente, { nome: dados.nome.trim(), cpf: dados.cpf, email: dados.email });
    return { ...cliente };
  },

  async remover(id) {
    this.requisicoes++;
    await esperar();
    if (!clientes.some((c) => c.id === id)) falhar(404, 'Cliente não encontrado.');
    clientes = clientes.filter((c) => c.id !== id);
  },
};
