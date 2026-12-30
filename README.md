# GESTÃO DE OBRAS

Aplicativo de controle de obras da **G M Engenharia e Consultoria LTDA**: estoque, entradas e saídas, solicitações de compra, obras, cronograma, relatórios em PDF, RDO (relatório diário de obra, com PDF e fotos), agenda de tarefas e aprovações.

- Funciona no navegador do celular e pode ser instalado na tela inicial.
- Adapta-se sozinho ao aparelho: no celular usa o menu em pílula na parte de baixo (Agenda, RDO, Estoque, Movimentações, Obras, Aprovações); no computador (janela com 900 px ou mais) usa um menu lateral, conteúdo mais largo e listas em colunas.
- A obra vista fica no botão **Obra**, no cabeçalho, ao lado de **Sair**.
- Os dados ficam no Firebase (Firestore + Authentication), protegidos por login e pelas regras de `firestore.rules`.
- O usuário mestre aprova cadastros, entradas, saídas, materiais, obras, RDOs, cronograma e recebimentos dos demais usuários, e conduz as solicitações de compra.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | O aplicativo inteiro |
| `firebase-config.js` | Configuração pública do projeto Firebase (não é senha) |
| `firestore.rules` | Regras de segurança do banco (o UID do administrador é colocado só na cópia publicada no Firebase) |
| `manifest.webmanifest`, `sw.js`, `*.png` | Instalação como aplicativo e ícones |

O repositório é público, mas nenhum dado de obra fica aqui: tudo está no Firebase e só é lido por usuários aprovados.

## Coleções do banco (Firestore)

| Coleção | O que guarda | Quem grava |
|---|---|---|
| `usuarios`, `pessoas` | Cadastro, tipo (equipe ou cliente) e obras liberadas | Administrador |
| `obras`, `materiais`, `movimentos` | Obras, materiais e entradas/saídas do estoque | Administrador (os demais enviam pedidos) |
| `rdos`, `fotos` | Relatórios diários e fotos (RDO, anexos de compras e de tarefas) | Administrador; fotos também a equipe |
| `topicos`, `atividades` | Cronograma da obra e as alimentações de avanço | Administrador |
| `pedidos` | Pedidos de aprovação da equipe (inclui `receb`, o recebimento de material) | Quem pede; o administrador decide |
| `solicitacoes` | Solicitações de compra, com itens, anexos, histórico e recebimentos | Solicitante (rascunho e devolvida); administrador decide o resto |
| `contadores/solicitacao` | Último número usado (SC-0001, SC-0002…) | Aumenta de 1 em 1, dentro de transação |
| `config/unidades` | Unidades de medida acrescentadas pelo administrador | Administrador |
| `tarefas`, `listas` | Agenda | Cada pessoa nas suas |

## Solicitações de compra (etapa 1 do ERP)

Fica em **Estoque > Compras**. O fluxo é:

`Rascunho` → `Aguardando aprovação` → `Em análise` → (`Devolvida para correção` ou `Reprovada`) ou `Aprovada` → `Em cotação` → `Aguardando autorização de compra` → `Pedido realizado` → `Parcialmente entregue` → `Entregue`. Também existe `Cancelada`.

- A equipe cria e acompanha só as próprias solicitações. O administrador vê todas e decide cada passo. Devolver, reprovar e cancelar exigem motivo.
- Todo passo fica no histórico (quem, quando, de qual situação para qual).
- Se o administrador aprova uma solicitação que ele mesmo criou, o app pede confirmação e registra isso.
- O **recebimento** confere o que chegou item a item (aceito, recusado ou avariado, nota fiscal, fornecedor, local). A quantidade aceita entra no estoque como entrada, dentro de uma transação do banco que também atualiza a solicitação. O mesmo recebimento não pode ser aplicado duas vezes. Se a equipe registra o recebimento, ele vai para a aprovação do administrador antes de entrar no estoque.
- Item sem material no estoque é cadastrado como material novo no recebimento. Se já existe material com o mesmo nome, ele é reaproveitado.
- Materiais abaixo do mínimo ganham o atalho **Solicitar compra** no Estoque.

## Backup

Em **Configurações > Backup dos dados** o administrador baixa um arquivo `.json` com todas as coleções que ele lê, as fotos referenciadas e os contadores. O arquivo é só para guardar: o aplicativo ainda não tem tela de restauração. **Faça o backup antes de mudanças grandes.**

## Plano de evolução (ERP de obras)

O objetivo é um ERP completo de obras, em etapas, sem perder dados nem funções já em uso. Cada etapa só avança depois de testada.

1. **Base operacional.** Concluídos: solicitações de compra com aprovação, histórico, recebimento com entrada no estoque, selo de novidades, backup. Falta: perfis de acesso detalhados (gestor, mestre de obras, compras, almoxarife), registro de auditoria das ações, transferências e ajustes de estoque, bloqueio de saldo negativo com justificativa.
2. **Suprimentos.** Fornecedores, cotações e comparação de preços, pedidos de compra, histórico de preços.
3. **Administrativo e financeiro.** Centros de custo, contas a pagar, orçamento previsto contra realizado.
4. **Execução.** Equipes e colaboradores, planejamento integrado ao cronograma, diário de obra.
5. **Inteligência gerencial.** Painel com indicadores, alertas, relatórios em PDF e Excel de compras e estoque, QR code e documentos.

## Como atualizar

1. Publique primeiro as regras novas: copie `firestore.rules`, troque `COLE_AQUI_O_UID_DO_ADMINISTRADOR` pelo UID do administrador e publique em Firestore > Regras.
2. Depois envie `index.html` (e os demais arquivos alterados) para este repositório. A publicação leva cerca de 2 minutos.
3. Em cada aparelho, feche e abra o aplicativo. A versão aparece em Configurações, e uma faixa avisa quando há versão nova.
