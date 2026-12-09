# BarberPro — versão de estudo (HTML, CSS e JavaScript)

Sistema de barbearia e salão de beleza com área do cliente e painel da equipe, escrito **sem
framework**: apenas três arquivos, sem instalar nada. Os dados ficam no `localStorage` do navegador.

## Estrutura da pasta

```
barberpro-estudo/
├── index.html   → estrutura da página
├── styles.css   → cores, tipografia e layout
├── script.js    → telas, contas, agenda e dados
└── README.md    → este guia
```

## Como abrir no VS Code

1. VS Code → **Arquivo → Abrir Pasta…** e escolha a pasta `barberpro-estudo`.
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Botão direito em `index.html` → **Open with Live Server** (ou **Go Live** no canto inferior direito).
   O site abre em `http://127.0.0.1:5500` e recarrega sozinho ao salvar.
4. Sem extensão também funciona: clique duas vezes no `index.html`.

> Os três arquivos precisam ficar **na mesma pasta**, porque o `index.html` chama
> `styles.css` e `script.js` pelo nome.

## Publicar no GitHub (grátis)

```bash
git init
git add .
git commit -m "BarberPro em HTML, CSS e JavaScript"
git branch -M main
git remote add origin https://github.com/seu-usuario/barberpro.git
git push -u origin main
```

Depois: repositório → **Settings → Pages → Source: Deploy from a branch → main / (root)**.
Em alguns minutos: `https://seu-usuario.github.io/barberpro/`.

## Contas de demonstração

**Cliente** — e-mail `marcos@email.com` · senha `123456`
(também existem `rafa@email.com` e `ana@email.com`, mesma senha; a conta da Ana já tem uma criança
cadastrada). Você também pode criar sua própria conta em **Entrar → Criar conta**.

**Equipe** — mesma senha `123456` para todas:

| Pessoa        | Cargo        | E-mail                 | Permissões                            |
| ------------- | ------------ | ---------------------- | ------------------------------------- |
| Diego Alves   | Gerente      | diego@barberpro.app    | tudo                                  |
| Rafael Lima   | Barbeiro     | rafael@barberpro.app   | somente agenda                        |
| Bianca Souza  | Cabeleireira | bianca@barberpro.app   | somente agenda                        |

O gerente cadastra novas pessoas, muda permissões e ativa/desativa contas em **Equipe e acessos**.

## Onde está cada coisa

**index.html** — cabeçalho, o container `#view` (todas as telas são desenhadas nele), rodapé e VLibras.

**styles.css** — variáveis de cor em `:root` (mude ali para trocar o tema), cabeçalho, botões, cartões,
formulários, catálogo, vídeo, permissões e o ajuste para celular (`@media`).

**script.js** — em blocos numerados, para ler de cima para baixo:

1. Catálogo fixo de cortes e imagens
2. Utilidades (datas, moeda, CPF, hash de senha, foto)
3. Banco de dados local (localStorage) e dados de exemplo
4. Estado das telas
5. Roteador (pelo endereço depois do `#`, ex.: `#/cortes`)
6. Telas públicas (início, catálogo, tutorial)
7. Entrada (cliente e equipe)
8. Área do cliente (agendar, meus agendamentos, perfil)
9. Painel da equipe (visão geral, agenda, clientes, serviços, equipe)
10. Ações (cliques, campos e formulários)
11. Início (eventos e primeira renderização)

## Como os dados funcionam

Tudo é salvo no `localStorage` do navegador, na chave `barberpro.estudo.v2`. Na primeira visita o
script cria profissionais, clientes, serviços e agendamentos de exemplo.

Para voltar aos dados de exemplo: DevTools → **Application → Local Storage** → apague a chave
`barberpro.estudo.v2` e recarregue. Pelo console: `localStorage.removeItem("barberpro.estudo.v2")`.

## O que já funciona

- Cadastro de cliente com nome, CPF (validado), data de nascimento, telefone, e-mail e senha.
- Login de cliente e login de gerente/funcionário com e-mail e senha individuais.
- Foto de perfil (a imagem é reduzida antes de salvar) e troca de senha.
- Crianças de 3 a 10 anos cadastradas pelo responsável, com agendamento em nome da criança.
- Catálogo masculino, feminino e infantil, com descrição, valor a partir de e vídeo demonstrativo.
- Agendamento com serviço, profissional, dia e horário; horários ocupados ficam bloqueados.
- Alteração e cancelamento de agendamentos pelo cliente.
- Pagamento opcional: presencial, 50% antecipado ou integral antecipado, com os valores calculados
  antes de confirmar.
- Painel com visão geral, agenda, clientes, serviços e gestão de equipe.
- Permissões por cargo: funcionário vê só a própria agenda; gerente vê tudo.
- Acessibilidade: VLibras, leitura em voz alta, atalho de teclado, textos alternativos e avisos
  anunciados por leitores de tela.

## O que depende de você ou de um servidor

- **Vídeo demonstrativo**: cole o endereço do seu vídeo na constante `VIDEO_DEMO`, no começo do
  `script.js`, e ele aparece na página de cortes.
- **Pagamentos**: nada é cobrado de verdade. Para cobrar, é preciso conectar um meio de pagamento
  (ex.: Stripe) e um backend para confirmar a transação.
- **Segurança**: a senha é guardada como hash no `localStorage`, mas qualquer projeto sem servidor
  pode ser inspecionado pelo próprio navegador. Num sistema real, cadastro, login, permissões e
  senhas ficam no servidor (com bcrypt/Argon2) e o navegador só recebe um token de sessão.

Projeto livre para estudar, alterar e publicar.
