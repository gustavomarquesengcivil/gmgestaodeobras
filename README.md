# GESTÃO DE OBRAS

Aplicativo de controle de obras da **G M Engenharia e Consultoria LTDA**: estoque, entradas e saídas, obras, RDO (relatório diário de obra, com PDF e fotos), agenda de tarefas e aprovações.

- Funciona no navegador do celular e pode ser instalado na tela inicial.
- Os dados ficam no Firebase (Firestore + Authentication), protegidos por login e pelas regras de `firestore.rules`.
- O usuário mestre aprova cadastros, entradas, saídas, materiais, obras e RDOs dos demais usuários.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | O aplicativo inteiro |
| `firebase-config.js` | Configuração pública do projeto Firebase (não é senha) |
| `firestore.rules` | Regras de segurança do banco |
| `manifest.webmanifest`, `sw.js`, `*.png` | Instalação como aplicativo e ícones |

O repositório é público, mas nenhum dado de obra fica aqui: tudo está no Firebase e só é lido por usuários aprovados.
