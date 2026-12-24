# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): Francisco Felipe Vieira de Oliveira
- Projeto: Gráfica Impressão 3D
- O que foi avaliado: Usabilidade
- Navegador: Edge

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: 96,5 / 100 ![Lighthouse antes](docs/s6/lighthouse_antes.png)
- Depois das correções: 96,5 / 100 ![Lighthouse depois](docs/rel_heuristica/lighthouse_depois.png)

## Teste do teclado

- Consegui cadastrar um item só com o teclado? sim
- O foco é visível? sim
- Depois de remover um item, o foco foi para: Impressões

## Problema 1
- Onde: Aba Modelos 3D
- O que observei: falta de formatação no tamanho
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 2
- Correção proposta: Reescrever
- Evidência: ![Aba Modelos 3D](docs/rel_heuristica/p1.png)

## Problema 2
- Onde: Aba Impressões
- O que observei: falta de claridade sobre qual modelo impresso
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 1
- Correção proposta: Adicionar
- Evidência: ![Aba Impressões](docs/rel_heuristica/p2.png)

## Problema 3
- Onde: Aba Modelos 3D
- O que observei: falta de consistência na nomenclatura Link e URL
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 1
- Correção proposta: Reescrever
- Evidência: ![Aba Modelos 3D](docs/rel_heuristica/p3.png)

## Problema 4
- Onde: Tela
- O que observei: Aviso de atualização não desaparece depois de um tempo
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 1
- Correção proposta: Reescrever
- Evidência: ![descrição](docs/rel_heuristica/p4.png)

## Problema 5
- Onde: Tela
- O que observei: Não há card com quantidade de materiais cadastrados
- Heurística violada: 8 Design estético e minimalista
- Gravidade: 1
- Correção proposta: Adicionar
- Evidência: ![descrição](docs/rel_heuristica/p5.png)

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 2 | Rótulos em todos os campos do formulário | <hash curto> |
| 4 | Região de avisos com role="status" | <hash curto> |

## Resumo

- Total de problemas: 5
- De gravidade 3 ou 4: 0
- De acessibilidade: 0 · Específicos de SPA: 1
