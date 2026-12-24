# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): Francisco Felipe Vieira de Oliveira
- Projeto: 
- O que foi avaliado:
- Navegador:

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: 79 / 100 ![Lighthouse antes](../docs/s6/lighthouse-antes.png)
- Depois das correções: 98 / 100 ![Lighthouse depois](../docs/s6/lighthouse-depois.png)

## Teste do teclado

- Consegui cadastrar um item só com o teclado? sim
- O foco é visível? sim
- Depois de remover um item, o foco foi para: Clientes cadastrados

## Problema 1
- Onde: tela
- O que observei: informações desnecessárias na tela
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 1
- Correção proposta: Remover
- Evidência: ![descrição](../docs/s6/p1.png)

## Problema 2
- Onde: tela
- O que observei: informações desnecessárias na tela
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 1
- Correção proposta: Remover
- Evidência: ![descrição](../docs/s6/p2.png)

## Problema 3
- Onde: tela
- O que observei: descrição pouco intuitiva
- Heurística violada: 2 Correspondência com o mundo real
- Gravidade: 1
- Correção proposta: Reescrever
- Evidência: ![descrição](../docs/s6/p3.png)

## Problema 4
- Onde: tela
- O que observei: descrição pouco intuitiva
- Heurística violada: 2 Correspondência com o mundo real
- Gravidade: 1
- Correção proposta: Sobreescrever
- Evidência: ![descrição](../docs/s6/p4.png)

## Problema 4
- Onde: sistema de validação
- O que observei: Sistema não aceita CPF
- Heurística violada: 3 Controle e liberdade do usuário
- Gravidade: 4
- Correção proposta: Verificar regras e adicionar formatador
- Evidência: ![descrição](../docs/s6/p5.png)

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 2 | Rótulos em todos os campos do formulário | <hash curto> |
| 4 | Região de avisos com role="status" | <hash curto> |

## Resumo

- Total de problemas: 5
- De gravidade 3 ou 4: 1
- De acessibilidade: 4 · Específicos de SPA: 1
