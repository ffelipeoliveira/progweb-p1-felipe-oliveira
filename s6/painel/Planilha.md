# Planilha de Avaliação Heurística

**Programação Web · UEPB · 2026.2 · Semana 6 · Mãos à Obra**
**Prof. Rodrigo Alves Costa**

> Use esta planilha duas vezes: na **Parte A**, para inspecionar o painel de clientes; na **Parte B**, para inspecionar o frontend do seu Projeto 1. Percorra a tela **heurística por heurística** e registre cada problema. O modelo do relatório está no fim.

---

## Como avaliar

1. **Use a tela antes de julgar.** Faça as tarefas reais: cadastrar, editar, remover. Provoque um erro de propósito.
2. **Percorra as 10 heurísticas**, uma por vez. Para cada uma: *esta tela respeita este princípio?*
3. **Rode as verificações de acessibilidade** (Lighthouse, teclado, inspeção e os três itens de SPA).
4. **Registre o que aparece na tela**, não a causa no código.
5. **Dê a gravidade** (0 a 4) e proponha a correção.

---

## As 10 heurísticas de Nielsen

| # | Heurística | Pergunte-se… | ☐ |
|---|-----------|--------------|---|
| 1 | **Visibilidade do status do sistema** | Enquanto carrega ou salva, a tela avisa? Depois, confirma o que aconteceu? | ☐ |
| 2 | **Correspondência com o mundo real** | Os textos estão na língua do usuário? Há jargão técnico (nome de campo do banco, verbo HTTP, código de erro)? | ☐ |
| 3 | **Controle e liberdade do usuário** | Dá para cancelar uma edição? Voltar? Desfazer? | ☐ |
| 4 | **Consistência e padrões** | A mesma ação tem o mesmo nome, a mesma cor e o mesmo lugar em todas as telas? As cores seguem a convenção (vermelho para apagar)? | ☐ |
| 5 | **Prevenção de erros** | Os campos impedem valor inválido antes do envio? O botão trava enquanto salva? Há confirmação antes de apagar? | ☐ |
| 6 | **Reconhecer em vez de lembrar** | O usuário precisa decorar algo (um id, um formato, em que modo a tela está)? | ☐ |
| 7 | **Flexibilidade e eficiência de uso** | Enter envia o formulário? O caminho mais comum é curto? Há busca ou filtro quando a lista cresce? | ☐ |
| 8 | **Design estético e minimalista** | Há na tela algo que só interessa ao desenvolvedor (ids, logs, versão)? Algo disputa atenção com o que importa? | ☐ |
| 9 | **Reconhecer, diagnosticar e sair do erro** | A mensagem de erro diz o que houve e o que fazer, em linguagem clara, perto do problema e por tempo suficiente? | ☐ |
| 10 | **Ajuda e documentação** | Onde há um formato esperado (CPF, data, valor), existe uma dica ao lado do campo? | ☐ |

---

## Verificações de acessibilidade

### A) Lighthouse (automático)

1. Janela anônima (Ctrl+Shift+N), para as extensões não interferirem.
2. DevTools (**F12**) → aba **Lighthouse** (se não aparecer, clique em `»`).
3. **Mode:** Navigation · **Device:** Desktop · **Categories:** só *Accessibility*.
4. **Analyze page load**. Anote a nota (0 a 100) e leia cada reprovação.

> Nota 100 **não** quer dizer que a página é acessível. O Lighthouse verifica só o que uma máquina consegue verificar.

### B) Teclado (manual)

Clique uma vez na página e solte o mouse. Navegue com **Tab** e **Shift+Tab**.

- [ ] Consigo alcançar **todos** os botões, links e campos?
- [ ] Vejo **onde está o foco**, o tempo todo?
- [ ] Consigo acionar os botões com **Enter** ou **Espaço**?
- [ ] **Enter** dentro de um campo envia o formulário?
- [ ] A ordem do Tab segue a ordem de leitura?
- [ ] Consigo concluir uma tarefa inteira (cadastrar, editar, remover) sem o mouse?

### C) Inspeção do HTML e do visual

- [ ] `<html lang="pt-BR">` e um `<title>` que descreve a página?
- [ ] Toda imagem tem `alt` (descritivo, ou vazio se for enfeite)?
- [ ] Todo campo tem `<label>` ligado por `for`/`id` (e não só `placeholder`)?
- [ ] O que é clicável é `<button>` ou `<a>` de verdade (não `<div>` ou `<span>`)?
- [ ] O contraste do texto é suficiente (4,5:1)? Confira no DevTools ou em webaim.org/resources/contrastchecker.
- [ ] Erro e sucesso são indicados por **texto**, não só por cor?
- [ ] Os títulos seguem a hierarquia (`h1` → `h2` → `h3`), sem pular nível?
- [ ] A tabela tem `<th>`?
- [ ] Os alvos de clique têm pelo menos 24 × 24 px e não estão colados uns nos outros?

### D) Específico de SPA

Em uma SPA, o navegador não recarrega a página. Avisar, anunciar e cuidar do foco passam a ser trabalho do seu código. **O Lighthouse não detecta nenhum destes itens.**

- [ ] **Estado de carregamento:** ao listar, criar, editar ou remover, aparece um aviso ("Carregando…", "Salvando…", botão desabilitado) enquanto a requisição não volta?
- [ ] **Anúncio (`aria-live`):** a região onde os avisos aparecem tem `role="status"` ou `aria-live="polite"`, para o leitor de tela ler a mudança?
- [ ] **Foco depois da ação:** depois de remover um item ou salvar, o foco vai para um lugar que faz sentido, ou cai no início da página?
- [ ] **Erro sem recarregar:** quando a API devolve erro, a mensagem aparece na tela, legível, sem depender do Console?

---

## Escala de gravidade (Nielsen)

| Nota | Significado | O que fazer |
|------|-------------|-------------|
| 0 | Não é problema de usabilidade | Nada |
| 1 | Cosmético | Corrigir se sobrar tempo |
| 2 | Menor | Baixa prioridade |
| 3 | **Maior** | **Prioridade: entra no protótipo do Projeto 2** |
| 4 | **Catastrófico** (impede a tarefa) | **Corrigir antes de qualquer outra coisa** |

Para decidir, pergunte: o problema **impede** a tarefa, **atrasa** ou só **incomoda**? Atinge todos os usuários ou poucos? Acontece sempre ou raramente?

---

## Modelo do `REL_HEURISTICA.md` (entregável da Parte B)

Crie o arquivo na **raiz** do repositório. Copie o modelo e preencha.

```markdown
# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): <seu nome>
- Projeto: <nome do seu sistema, em uma linha>
- O que foi avaliado: <frontend local | endereço do deploy | s4/banco-frontend>
- Navegador: <Chrome ou Edge, com a versão>

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: __ / 100 ![Lighthouse antes](docs/s6/lighthouse-antes.png)
- Depois das correções: __ / 100 ![Lighthouse depois](docs/s6/lighthouse-depois.png)

## Teste do teclado

- Consegui cadastrar um item só com o teclado? <sim | não, porque…>
- O foco é visível? <sim | não>
- Depois de remover um item, o foco foi para: <onde>

## Problema 1
- Onde: <tela / componente>
- O que observei: <o que aparece na tela>
- Heurística violada: <número e nome> (ou princípio da WCAG: P, O, U, R)
- Gravidade: <0 a 4>
- Correção proposta: <o que fazer>
- Evidência: ![descrição](docs/s6/p1.png)

## Problema 2
...

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 2 | Rótulos em todos os campos do formulário | <hash curto> |
| 4 | Região de avisos com role="status" | <hash curto> |

## Resumo

- Total de problemas: __
- De gravidade 3 ou 4: __
- De acessibilidade: __ · Específicos de SPA: __
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana):
  1. Problema __: <por quê>
  2. Problema __: <por quê>
  3. Problema __: <por quê>
```

**Mínimo exigido:** 5 problemas, sendo pelo menos **2 de acessibilidade** e **1 específico de SPA**; gravidade em todos; pelo menos um print por problema de gravidade 3 ou 4; **2 correções** feitas no `frontend/`, um commit para cada; nota do Lighthouse antes e depois.

Para pegar o hash curto de um commit: `git log --oneline`.