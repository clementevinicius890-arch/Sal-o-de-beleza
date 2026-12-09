/* =========================================================
   BarberPro — versão de estudo em HTML, CSS e JavaScript puro
   Não existe servidor: os dados ficam no localStorage do navegador.
   Leia de cima para baixo — o arquivo está dividido em blocos.
   ========================================================= */

/* =========================================================
   1. CATÁLOGO FIXO (cortes e imagens)
   ========================================================= */

const IMAGENS = {
  entrada:
    "https://media.base44.com/images/public/6b09caccd29f6c3fb034f0df/7d2edb7a1050e1093c753147e7d6a47c_generated_image.png",
  masculino:
    "https://media.base44.com/images/public/6b09caccd29f6c3fb034f0df/882e0b4295ce4a564f4725bdceb73063_generated_image.png",
  feminino:
    "https://media.base44.com/images/public/6b09caccd29f6c3fb034f0df/a4409377d7f149ea73c6bd4649e78716_generated_image.png",
  infantil:
    "https://media.base44.com/images/public/6b09caccd29f6c3fb034f0df/484fdc931dcdc49f58896a1ac9649d73_generated_image.png",
};

/* Vídeo demonstrativo: cole aqui o endereço do seu vídeo (arquivo .mp4
   ou link do YouTube em formato embed). Enquanto estiver vazio, a página
   mostra onde colocar o link, sem quebrar nada. */
const VIDEO_DEMO = "";

const CATEGORIAS = [
  { id: "masculino", nome: "Masculino", descricao: "Degradê, social, navalhado e barba alinhada." },
  { id: "feminino", nome: "Feminino", descricao: "Bob, camadas, repicado, franja e finalização." },
  { id: "infantil", nome: "Infantil", descricao: "Para crianças de 3 a 10 anos, com paciência extra." },
];

const CORTES = [
  ["Degradê", "masculino", "Máquina nas laterais subindo em degradê suave."],
  ["Corte social", "masculino", "Clássico na tesoura, alinhado e discreto."],
  ["Pompadour", "masculino", "Topo volumoso penteado para trás."],
  ["Undercut", "masculino", "Laterais raspadas e topo mais longo."],
  ["Máquina única", "masculino", "Rápido, uniforme e fácil de manter."],
  ["Lateral marcada", "masculino", "Risco lateral definido com acabamento na navalha."],
  ["Corte + barba", "masculino", "Corte completo com barba desenhada e toalha quente."],
  ["Buzz cut", "masculino", "Bem curtinho, prático para o dia a dia."],
  ["Bob", "feminino", "Comprimento na altura do queixo, reto e elegante."],
  ["Long bob", "feminino", "Bob alongado, moderno e fácil de finalizar."],
  ["Repicado", "feminino", "Pontas trabalhadas para dar leveza e movimento."],
  ["Camadas", "feminino", "Camadas progressivas que dão volume ao cabelo."],
  ["Com franja", "feminino", "Franja desenhada para valorizar o rosto."],
  ["Pixie", "feminino", "Curtinho moderno com nuca trabalhada."],
  ["Longo ondulado", "feminino", "Manutenção de pontas com finalização ondulada."],
  ["Coque e updo", "feminino", "Penteado preso para festas e eventos."],
  ["Degradê infantil", "infantil", "Degradê leve, com máquina silenciosa."],
  ["Social infantil", "infantil", "Tesoura na mão, sem pressa e com conversa."],
  ["Moicano infantil", "infantil", "Topete curto no centro e laterais baixas."],
  ["Spike infantil", "infantil", "Pontas levantadas com gel, estilo divertido."],
  ["Desenho na máquina", "infantil", "Traço simples desenhado na lateral."],
  ["Topete infantil", "infantil", "Topo mais alto e laterais alinhadas."],
  ["Franjinha infantil", "infantil", "Franja reta e curta, prática para a escola."],
  ["Corte na tesoura", "infantil", "Primeiro corte com todo o cuidado."],
].map(([nome, categoria, descricao], indice) => ({ id: indice, nome, categoria, descricao }));

/* =========================================================
   2. UTILIDADES
   ========================================================= */

const uid = () => Math.random().toString(36).slice(2, 10);

const moeda = (valor) =>
  Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const hojeISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const somarDias = (quantidade) => {
  const d = new Date();
  d.setDate(d.getDate() + quantidade);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const dataBR = (iso) => (iso ? iso.split("-").reverse().join("/") : "—");

const diaSemana = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");

const esc = (texto) =>
  String(texto ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const gerarCodigo = () => {
  const alfabeto = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let corpo = "";
  for (let i = 0; i < 6; i += 1) corpo += alfabeto[Math.floor(Math.random() * alfabeto.length)];
  return `BP-${corpo.slice(0, 3)}-${corpo.slice(3)}`;
};

/* Senha: guardamos apenas um hash com sal, nunca o texto digitado.
   Num sistema real o hash aconteceria no servidor (ex.: bcrypt). */
function hashSenha(senha) {
  const texto = `barberpro::${String(senha)}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x1000193;
  for (let i = 0; i < texto.length; i += 1) {
    const c = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 + c, 2246822519) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
}

const soDigitos = (valor) => String(valor || "").replace(/\D/g, "");

function cpfValido(cpf) {
  const n = soDigitos(cpf);
  if (n.length !== 11 || /^(\d)\1{10}$/.test(n)) return false;
  const digito = (ate) => {
    let soma = 0;
    for (let i = 0; i < ate; i += 1) soma += Number(n[i]) * (ate + 1 - i);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };
  return digito(9) === Number(n[9]) && digito(10) === Number(n[10]);
}

const idadeEm = (nascimento) => {
  if (!nascimento) return null;
  const [ano, mes, dia] = String(nascimento).split("-").map(Number);
  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  if (hoje.getMonth() + 1 < mes || (hoje.getMonth() + 1 === mes && hoje.getDate() < dia)) idade -= 1;
  return idade;
};

const iniciais = (nome) =>
  String(nome || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

function falar(texto) {
  if (!("speechSynthesis" in window)) {
    aviso("Seu navegador não fala em voz alta.");
    return;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(texto));
}

/* Foto do perfil: reduz a imagem antes de salvar no localStorage. */
function lerFoto(arquivo) {
  return new Promise((resolve, rejeitar) => {
    const leitor = new FileReader();
    leitor.onload = () => {
      const imagem = new Image();
      imagem.onload = () => {
        const lado = 220;
        const canvas = document.createElement("canvas");
        canvas.width = lado;
        canvas.height = lado;
        const ctx = canvas.getContext("2d");
        const menor = Math.min(imagem.width, imagem.height);
        ctx.drawImage(
          imagem,
          (imagem.width - menor) / 2,
          (imagem.height - menor) / 2,
          menor,
          menor,
          0,
          0,
          lado,
          lado
        );
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      imagem.onerror = rejeitar;
      imagem.src = leitor.result;
    };
    leitor.onerror = rejeitar;
    leitor.readAsDataURL(arquivo);
  });
}

function aviso(texto) {
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  el.textContent = texto;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add("visivel"));
  setTimeout(() => el.classList.remove("visivel"), 2300);
  setTimeout(() => el.remove(), 2700);
}

/* =========================================================
   3. BANCO DE DADOS LOCAL (localStorage)
   ========================================================= */

const CHAVE = "barberpro.estudo.v2";
const SENHA_DEMO = "123456";

function criarBanco() {
  const hoje = hojeISO();
  const amanha = somarDias(1);

  const equipe = [
    {
      nome: "Diego Alves",
      cargo: "Gerente",
      especialidade: "Degradê e barba",
      horario: "09:00 – 18:00",
      codigo: "BP-DGA-101",
      email: "diego@barberpro.app",
      permissoes: { agenda: true, clientes: true, servicos: true, equipe: true },
    },
    {
      nome: "Rafael Lima",
      cargo: "Barbeiro",
      especialidade: "Corte social",
      horario: "10:00 – 19:00",
      codigo: "BP-RFL-202",
      email: "rafael@barberpro.app",
      permissoes: { agenda: true, clientes: false, servicos: false, equipe: false },
    },
    {
      nome: "Bianca Souza",
      cargo: "Cabeleireira",
      especialidade: "Cortes femininos",
      horario: "09:00 – 17:00",
      codigo: "BP-BNS-303",
      email: "bianca@barberpro.app",
      permissoes: { agenda: true, clientes: false, servicos: false, equipe: false },
    },
  ].map((p) => ({ id: uid(), ativo: true, senha: hashSenha(SENHA_DEMO), ...p }));

  const servicos = [
    { nome: "Corte clássico", preco: 45, duracao_minutos: 40, categoria: "masculino" },
    { nome: "Degradê", preco: 50, duracao_minutos: 45, categoria: "masculino" },
    { nome: "Corte + barba", preco: 75, duracao_minutos: 60, categoria: "masculino" },
    { nome: "Corte feminino", preco: 60, duracao_minutos: 50, categoria: "feminino" },
    { nome: "Escova e finalização", preco: 55, duracao_minutos: 45, categoria: "feminino" },
    { nome: "Corte infantil", preco: 40, duracao_minutos: 30, categoria: "infantil" },
  ].map((s) => ({ id: uid(), ...s }));

  const clientes = [
    {
      nome: "Marcos Vinícius",
      cpf: "52998224725",
      nascimento: "1994-05-12",
      telefone: "(85) 98888-1122",
      email: "marcos@email.com",
      pagamento: "metade",
    },
    {
      nome: "Rafael Lima",
      cpf: "11144477735",
      nascimento: "1990-09-03",
      telefone: "(85) 97777-3344",
      email: "rafa@email.com",
      pagamento: "na hora",
    },
    {
      nome: "Ana Beatriz",
      cpf: "39053344705",
      nascimento: "1998-02-21",
      telefone: "(85) 96666-5566",
      email: "ana@email.com",
      pagamento: "adiantado",
      dependentes: [{ id: uid(), nome: "Lucas", idade: 7 }],
    },
  ].map((c) => ({ id: uid(), senha: hashSenha(SENHA_DEMO), foto: null, dependentes: [], ...c }));

  const agendamentos = [
    { cliente: 0, profissional: 0, servico: 0, data: hoje, hora: "09:00", status: "confirmado", pagamento: "metade" },
    { cliente: 1, profissional: 1, servico: 1, data: hoje, hora: "10:30", status: "pendente", pagamento: "na hora" },
    { cliente: 2, profissional: 2, servico: 3, data: amanha, hora: "14:00", status: "confirmado", pagamento: "adiantado" },
  ].map((a) => {
    const cliente = clientes[a.cliente];
    const profissional = equipe[a.profissional];
    const servico = servicos[a.servico];
    return {
      id: uid(),
      codigo: Math.floor(1000 + Math.random() * 9000),
      data: a.data,
      hora: a.hora,
      status: a.status,
      pagamento: a.pagamento,
      cliente_id: cliente.id,
      cliente_nome: cliente.nome,
      profissional_id: profissional.id,
      profissional_nome: profissional.nome,
      servico_id: servico.id,
      servico_nome: servico.nome,
      servico_preco: servico.preco,
      duracao_minutos: servico.duracao_minutos,
      observacoes: "",
    };
  });

  return {
    clientes,
    profissionais: equipe,
    servicos,
    agendamentos,
    notificacoes: [
      { id: uid(), mensagem: "Bem-vindo ao BarberPro! Os dados de exemplo já estão carregados.", lida: false, quando: "agora" },
      { id: uid(), mensagem: "Rafael Lima agendou Degradê para hoje às 10:30.", lida: false, quando: "há 1 h" },
    ],
    sessao: null,
  };
}

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) return JSON.parse(bruto);
  } catch (erro) {
    console.warn("Não foi possível ler os dados salvos.", erro);
  }
  const novo = criarBanco();
  localStorage.setItem(CHAVE, JSON.stringify(novo));
  return novo;
}

let db = carregar();

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(db));
}

/* =========================================================
   4. ESTADO DAS TELAS
   ========================================================= */

const estado = {
  categoria: "masculino",
  servicoId: null,
  profissionalId: null,
  data: hojeISO(),
  hora: null,
  pagamento: "na hora",
  filtroCortes: "todos",
  paraQuem: "eu",
  reagendarId: null,
  abaEntrada: "entrar",
};

const HORARIOS = (() => {
  const lista = [];
  for (let h = 9; h < 19; h += 1) {
    lista.push(`${String(h).padStart(2, "0")}:00`);
    lista.push(`${String(h).padStart(2, "0")}:30`);
  }
  return lista;
})();

const horariosOcupados = (profissionalId, data, ignorarId) =>
  db.agendamentos
    .filter(
      (a) =>
        a.profissional_id === profissionalId &&
        a.data === data &&
        a.status !== "cancelado" &&
        a.id !== ignorarId
    )
    .map((a) => a.hora);

const clienteAtual = () => (db.sessao?.tipo === "cliente" ? db.clientes.find((c) => c.id === db.sessao.id) : null);
const profissionalAtual = () =>
  db.sessao?.tipo === "equipe" ? db.profissionais.find((p) => p.id === db.sessao.id) : null;

const ehGerente = (profissional) => !!profissional && profissional.cargo === "Gerente";
const pode = (profissional, secao) => ehGerente(profissional) || !!profissional?.permissoes?.[secao];
const valorAdiantado = (preco, pagamento) =>
  pagamento === "adiantado" ? Number(preco || 0) : pagamento === "metade" ? Number(preco || 0) / 2 : 0;

function notificar(mensagem) {
  db.notificacoes.unshift({ id: uid(), mensagem, lida: false, quando: "agora" });
  db.notificacoes = db.notificacoes.slice(0, 12);
}

/* =========================================================
   5. ROTEADOR (baseado no endereço depois do #)
   ========================================================= */

const rota = () => location.hash.replace(/^#\/?/, "").split("?")[0];

function irPara(caminho) {
  location.hash = `#/${caminho}`;
}

function render() {
  const caminho = rota();
  const partes = caminho.split("/").filter(Boolean);
  const view = document.getElementById("view");

  // Proteção simples de acesso
  if (partes[0] === "cliente" && !clienteAtual()) {
    view.innerHTML = telaEntrarCliente("Entre para agendar seu horário.");
    desenharTopbar();
    return;
  }
  if (partes[0] === "painel" && !profissionalAtual()) {
    view.innerHTML = telaEntrarEquipe("Área exclusiva da equipe.");
    desenharTopbar();
    return;
  }

  // Permissões: cada cargo vê apenas as seções liberadas
  const equipeLogada = profissionalAtual();
  if (partes[0] === "painel" && partes[1] && equipeLogada) {
    const secao = { agenda: "agenda", clientes: "clientes", servicos: "servicos", equipe: "equipe" }[partes[1]];
    if (secao && !pode(equipeLogada, secao)) {
      view.innerHTML = telaSemPermissao(secao);
      desenharTopbar();
      return;
    }
  }

  if (!partes.length) view.innerHTML = telaHome();
  else if (partes[0] === "cortes") view.innerHTML = telaCortes();
  else if (partes[0] === "tutorial") view.innerHTML = telaTutorial();
  else if (partes[0] === "entrar" && !partes[1]) view.innerHTML = telaEscolha();
  else if (partes[0] === "entrar" && partes[1] === "cliente") view.innerHTML = telaEntrarCliente();
  else if (partes[0] === "entrar" && partes[1] === "equipe") view.innerHTML = telaEntrarEquipe();
  else if (partes[0] === "cliente" && partes[1] === "agendamentos") view.innerHTML = telaMeusAgendamentos();
  else if (partes[0] === "cliente" && partes[1] === "perfil") view.innerHTML = telaPerfil();
  else if (partes[0] === "cliente") view.innerHTML = telaAgendar();
  else if (partes[0] === "painel" && partes[1] === "agenda") view.innerHTML = telaPainelAgenda();
  else if (partes[0] === "painel" && partes[1] === "clientes") view.innerHTML = telaPainelClientes();
  else if (partes[0] === "painel" && partes[1] === "servicos") view.innerHTML = telaPainelServicos();
  else if (partes[0] === "painel" && partes[1] === "equipe") view.innerHTML = telaPainelEquipe();
  else if (partes[0] === "painel" && partes[1] === "perfil") view.innerHTML = telaPainelPerfil();
  else if (partes[0] === "painel") view.innerHTML = telaPainelVisao();
  else view.innerHTML = telaHome();

  desenharTopbar();
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function desenharTopbar() {
  const alvo = document.getElementById("topbar-actions");
  const cliente = clienteAtual();
  const profissional = profissionalAtual();

  if (cliente || profissional) {
    const nome = cliente ? cliente.nome : profissional.nome;
    const destino = cliente ? "cliente" : "painel";
    const etiqueta = cliente ? "Cliente" : profissional.cargo || "Equipe";
    alvo.innerHTML = `
      <span class="who">${esc(nome)} · ${esc(etiqueta)}</span>
      <a class="btn btn-outline btn-sm" href="#/${destino}">Minha área</a>
      <button class="btn btn-ghost btn-sm" data-acao="sair">Sair</button>
    `;
    return;
  }

  alvo.innerHTML = `
    <a class="btn btn-ghost btn-sm" href="#/entrar/equipe">Sou da equipe</a>
    <a class="btn btn-primary btn-sm" href="#/entrar/cliente">Entrar</a>
  `;
}

/* =========================================================
   6. TELAS PÚBLICAS
   ========================================================= */

function telaHome() {
  const cliente = clienteAtual();
  const profissional = profissionalAtual();
  const atalho = cliente
    ? `<a class="btn btn-primary" href="#/cliente">Continuar em minha área</a>`
    : profissional
      ? `<a class="btn btn-primary" href="#/painel">Continuar em meu painel</a>`
      : "";

  return `
    <div class="wrap">
      <section class="hero">
        <div>
          <p class="eyebrow">Barbearia · beleza e bem-estar</p>
          <h1>Escolha seu corte e o horário. <em>O resto é com a gente.</em></h1>
          <p class="lead">
            Agende em poucos toques, veja os horários livres de cada profissional e pague
            adiantado, metade ou na hora do corte.
          </p>
          ${atalho ? `<div class="hero-actions">${atalho}</div>` : ""}

          <div class="grid grid-2" style="margin-top:28px">
            <a class="acesso destaque" href="#/entrar/cliente">
              <span class="acesso-icone">👤</span>
              <h3>Sou cliente</h3>
              <p>Agende seu horário e acompanhe tudo em um só lugar.</p>
              <ul>
                <li>Escolher corte e profissional</li>
                <li>Ver horários livres</li>
                <li>Pagar como preferir</li>
              </ul>
              <span class="btn btn-primary btn-sm">Entrar como cliente</span>
            </a>

            <a class="acesso" href="#/entrar/equipe">
              <span class="acesso-icone">✂</span>
              <h3>Sou da equipe</h3>
              <p>Gerente e profissionais com acesso ao painel completo.</p>
              <ul>
                <li>Agenda do dia</li>
                <li>Clientes, serviços e equipe</li>
                <li>Conta individual por pessoa</li>
              </ul>
              <span class="btn btn-outline btn-sm">Acesso profissional</span>
            </a>
          </div>
        </div>

        <div class="hero-media">
          <img src="${IMAGENS.entrada}" alt="Interior da barbearia com barbeiros atendendo">
          <div class="hero-tag">
            <p class="eyebrow">Duas portas de entrada</p>
            <p>A conta de cliente atende só as necessidades do cliente. A conta da equipe abre o painel da barbearia.</p>
          </div>
        </div>
      </section>
    </div>

    <section class="recursos">
      <div class="wrap recursos-grid">
        ${[
          ["🗓", "Horários livres", "A agenda mostra só o que está realmente disponível."],
          ["✂", "Cortes para todos", "Masculino, feminino e infantil (3 a 10 anos)."],
          ["💳", "Pagamento flexível", "Adiantado, metade ou na hora do corte."],
          ["♿", "Acessível", "Tradução em Libras e instruções em voz alta."],
        ]
          .map(
            ([icone, titulo, texto]) => `
          <div class="recurso">
            <span class="recurso-icone">${icone}</span>
            <div><strong>${titulo}</strong><span>${texto}</span></div>
          </div>`
          )
          .join("")}
      </div>
    </section>

    <div class="wrap">
      <section class="chamada">
        <div>
          <p class="eyebrow">Antes de entrar</p>
          <h2>Veja os cortes ou aprenda a usar</h2>
          <p>O catálogo mostra as opções masculinas, femininas e infantis. O tutorial explica cada passo,
          com leitura em voz alta e tradução em Libras.</p>
        </div>
        <div class="chamada-acoes">
          <a class="btn btn-primary" href="#/cortes">Ver catálogo de cortes</a>
          <a class="btn btn-outline" href="#/tutorial">Tutorial</a>
        </div>
      </section>
    </div>
  `;
}

function telaEscolha() {
  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Como você quer entrar?</p>
          <h1>Escolha o seu tipo de acesso</h1>
        </div>
      </div>
      <div class="grid grid-2">
        <a class="acesso destaque" href="#/entrar/cliente">
          <span class="acesso-icone">👤</span>
          <h3>Cliente</h3>
          <p>Agendar cortes, ver horários livres e acompanhar seus atendimentos.</p>
          <span class="btn btn-primary btn-sm">Entrar como cliente</span>
        </a>
        <a class="acesso" href="#/entrar/equipe">
          <span class="acesso-icone">✂</span>
          <h3>Equipe</h3>
          <p>Painel completo da barbearia, com conta individual por pessoa da equipe.</p>
          <span class="btn btn-outline btn-sm">Acesso profissional</span>
        </a>
      </div>
    </div>
  `;
}

function telaCortes() {
  const grupos = estado.filtroCortes === "todos" ? CATEGORIAS : CATEGORIAS.filter((c) => c.id === estado.filtroCortes);
  const menorPreco = (categoria) => {
    const precos = db.servicos.filter((s) => s.categoria === categoria).map((s) => Number(s.preco || 0));
    return precos.length ? Math.min(...precos) : null;
  };

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Catálogo</p>
          <h1>Cortes masculino, feminino e infantil</h1>
          <p>Escolha o estilo e agende com o profissional que preferir.</p>
        </div>
        <a class="btn btn-primary" href="#/entrar/cliente">Agendar um horário</a>
      </div>

      <section class="video-card">
        <div>
          <p class="eyebrow">Demonstração</p>
          <h2>Veja como é o atendimento</h2>
          <p>
            O vídeo mostra o passo a passo do corte — máquina, tesoura e finalização.
            Use também as imagens de cada categoria para escolher o seu estilo.
          </p>
        </div>
        ${
          VIDEO_DEMO
            ? `<video class="video" controls preload="metadata" src="${VIDEO_DEMO}">
                 Seu navegador não reproduz vídeo. <a href="${VIDEO_DEMO}">Abrir o arquivo</a>.
               </video>`
            : `<div class="video-vazio">
                 <strong>Espaço do vídeo demonstrativo</strong>
                 <span>Cole o link do seu vídeo na constante <code>VIDEO_DEMO</code>, no começo do script.js, e ele aparece aqui.</span>
               </div>`
        }
      </section>

      <div class="chips">
        <button class="chip ${estado.filtroCortes === "todos" ? "ativo" : ""}" data-acao="filtro-cortes" data-valor="todos">Todos</button>
        ${CATEGORIAS.map(
          (c) => `<button class="chip ${estado.filtroCortes === c.id ? "ativo" : ""}" data-acao="filtro-cortes" data-valor="${c.id}">${c.nome}</button>`
        ).join("")}
      </div>

      ${grupos
        .map((categoria) => {
          const preco = menorPreco(categoria.id);
          return `
        <section class="catalogo-grupo">
          <h2>${categoria.nome}</h2>
          <p>${categoria.descricao}${preco !== null ? ` · a partir de ${moeda(preco)}` : ""}</p>
          <div class="cortes-grid">
            ${CORTES.filter((c) => c.categoria === categoria.id)
              .map(
                (corte) => `
              <article class="corte">
                <span class="tag">${categoria.nome}</span>
                <strong>${corte.nome}</strong>
                <span>${corte.descricao}</span>
                <a class="corte-link" href="#/entrar/cliente">Agendar este corte</a>
              </article>`
              )
              .join("")}
          </div>
        </section>`;
        })
        .join("")}

      ${
        estado.filtroCortes === "infantil" || estado.filtroCortes === "todos"
          ? `<section class="chamada">
              <div>
                <p class="eyebrow">Atendimento infantil</p>
                <h2>Crianças de 3 a 10 anos</h2>
                <p>O cadastro e o agendamento são feitos pelo responsável legal. O pequeno escolhe o corte
                com você e o pagamento fica sempre com o adulto.</p>
              </div>
              <div class="chamada-acoes">
                <a class="btn btn-primary" href="#/entrar/cliente">Criar conta do responsável</a>
              </div>
            </section>`
          : ""
      }
    </div>
  `;
}

function telaTutorial() {
  const passos = [
    ["Criar a conta", "Cliente: nome, CPF, data de nascimento, telefone, e-mail e senha. A equipe recebe a conta do gerente."],
    ["Entrar no sistema", "Cliente entra com e-mail e senha. Gerente e funcionários usam o e-mail e a senha individual de cada um."],
    ["Escolher o corte", "No catálogo, veja as opções masculinas, femininas e infantis, com descrição e valor a partir de."],
    ["Escolher o profissional", "Cada profissional tem especialidade e horário próprios. A agenda mostra apenas os horários livres dele."],
    ["Definir o pagamento", "Presencial, 50% antecipado ou integral antecipado. É opcional e nenhum valor é cobrado nesta versão."],
    ["Acompanhar ou cancelar", "Em Meus agendamentos o cliente altera ou cancela. A equipe atualiza o status de cada atendimento."],
  ];

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Tutorial</p>
          <h1>Como usar o BarberPro</h1>
          <p>Seis passos para criar a conta, agendar e acompanhar o atendimento.</p>
        </div>
        <button class="btn btn-outline" data-acao="ouvir" data-texto="${esc(passos.map((p, i) => `Passo ${i + 1}: ${p[0]}. ${p[1]}`).join(" "))}">
          🔊 Ouvir tudo
        </button>
      </div>

      <div class="passos">
        ${passos
          .map(
            ([titulo, texto], i) => `
          <div class="passo">
            <span class="passo-num">${i + 1}</span>
            <div>
              <h3>${titulo}</h3>
              <p>${texto}</p>
              <button class="btn btn-ghost btn-sm" data-acao="ouvir" data-texto="Passo ${i + 1}: ${esc(titulo)}. ${esc(texto)}">
                🔊 Ouvir este passo
              </button>
            </div>
          </div>`
          )
          .join("")}
      </div>

      <div class="chamada">
        <div>
          <p class="eyebrow">Acessibilidade</p>
          <h2>Libras e leitura em voz alta</h2>
          <p>Use o botão azul do VLibras no canto da tela para traduzir o conteúdo, ou os botões
          “Ouvir” para escutar cada passo. As imagens têm descrição em texto alternativo.</p>
        </div>
        <div class="chamada-acoes">
          <a class="btn btn-primary" href="#/entrar/cliente">Começar agora</a>
          <a class="btn btn-outline" href="#/cortes">Ver cortes</a>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   7. ENTRADA
   ========================================================= */

function telaEntrarCliente(mensagem) {
  const aba = estado.abaEntrada;

  const entrar = `
    <form class="card card-pad form" data-form="entrar-cliente">
      <h3 style="font-size:17px">Já tenho conta</h3>
      <div class="field">
        <label for="lc-email">E-mail</label>
        <input id="lc-email" name="email" type="email" required placeholder="voce@email.com" autocomplete="email">
      </div>
      <div class="field">
        <label for="lc-senha">Senha</label>
        <input id="lc-senha" name="senha" type="password" required placeholder="Sua senha" autocomplete="current-password">
      </div>
      <button class="btn btn-primary btn-bloco" type="submit">Entrar</button>
      <button type="button" class="btn btn-ghost btn-sm" data-acao="aba-entrada" data-valor="criar">
        Ainda não tenho conta — criar agora
      </button>
      <p class="nota">Conta de demonstração: <strong>marcos@email.com</strong> · senha <strong>${SENHA_DEMO}</strong></p>
    </form>`;

  const criar = `
    <form class="card card-pad form" data-form="criar-conta">
      <h3 style="font-size:17px">Criar minha conta</h3>
      <div class="field">
        <label for="cc-nome">Nome completo</label>
        <input id="cc-nome" name="nome" required placeholder="Como podemos te chamar?">
      </div>
      <div class="linha">
        <div class="field">
          <label for="cc-cpf">CPF</label>
          <input id="cc-cpf" name="cpf" required inputmode="numeric" maxlength="14" placeholder="000.000.000-00">
        </div>
        <div class="field">
          <label for="cc-nascimento">Data de nascimento</label>
          <input id="cc-nascimento" name="nascimento" type="date" required>
        </div>
      </div>
      <div class="linha">
        <div class="field">
          <label for="cc-telefone">Telefone</label>
          <input id="cc-telefone" name="telefone" required placeholder="(85) 99999-0000">
        </div>
        <div class="field">
          <label for="cc-email">E-mail</label>
          <input id="cc-email" name="email" type="email" required placeholder="voce@email.com">
        </div>
      </div>
      <div class="linha">
        <div class="field">
          <label for="cc-senha">Senha</label>
          <input id="cc-senha" name="senha" type="password" required minlength="6" placeholder="Mínimo 6 caracteres">
        </div>
        <div class="field">
          <label for="cc-senha2">Repetir a senha</label>
          <input id="cc-senha2" name="senha2" type="password" required minlength="6">
        </div>
      </div>

      <label class="check">
        <input type="checkbox" data-toggle="menor">
        <span>Também vou agendar para uma criança de 3 a 10 anos</span>
      </label>

      <div class="caixa-menor oculto" id="campos-menor">
        <div class="linha">
          <div class="field">
            <label for="cc-crianca">Nome da criança</label>
            <input id="cc-crianca" name="crianca" placeholder="Nome da criança">
          </div>
          <div class="field">
            <label for="cc-idade">Idade (3 a 10 anos)</label>
            <input id="cc-idade" name="idade" type="number" min="3" max="10" placeholder="Ex.: 6">
          </div>
        </div>
        <label class="check">
          <input type="checkbox" name="monitoramento" checked>
          <span>Sou o responsável e autorizo o acompanhamento durante o atendimento</span>
        </label>
      </div>

      <button class="btn btn-primary btn-bloco" type="submit">Criar conta e entrar</button>
      <button type="button" class="btn btn-ghost btn-sm" data-acao="aba-entrada" data-valor="entrar">Já tenho conta</button>
    </form>`;

  return `
    <div class="wrap">
      <div class="entrar-layout">
        <div class="entrar-info">
          <p class="eyebrow">Login de cliente</p>
          <h1>Entre ou crie sua conta</h1>
          <p>${mensagem || "Sua conta guarda seus dados, seus agendamentos e as crianças sob sua responsabilidade."}</p>
          <ul>
            <li>Escolha o corte e o profissional</li>
            <li>Veja os horários realmente livres</li>
            <li>Pague adiantado, metade ou na hora</li>
            <li>Crianças de 3 a 10 anos com monitoramento dos pais</li>
          </ul>
          <p class="nota">Nesta versão de estudo a conta fica salva apenas neste navegador.</p>
        </div>

        <div class="auth-col">
          <div class="auth-tabs" role="tablist" aria-label="Entrar ou criar conta">
            <button class="auth-tab ${aba === "entrar" ? "ativo" : ""}" data-acao="aba-entrada" data-valor="entrar" role="tab" aria-selected="${aba === "entrar"}">Entrar</button>
            <button class="auth-tab ${aba === "criar" ? "ativo" : ""}" data-acao="aba-entrada" data-valor="criar" role="tab" aria-selected="${aba === "criar"}">Criar conta</button>
          </div>
          ${aba === "criar" ? criar : entrar}
        </div>
      </div>
    </div>
  `;
}

function telaEntrarEquipe(mensagem) {
  return `
    <div class="wrap">
      <div class="entrar-layout">
        <div class="entrar-info">
          <p class="eyebrow">Login de gerente / funcionário</p>
          <h1>Acesso profissional</h1>
          <p>${mensagem || "Cada pessoa da equipe tem o próprio e-mail e senha. O gerente administra a equipe e as permissões."}</p>
          <ul>
            <li>Agenda completa da barbearia</li>
            <li>Clientes, serviços e preços</li>
            <li>Contas e permissões por cargo</li>
          </ul>
          <p class="nota">
            Contas de gerente e funcionário não são criadas por esta tela: só o gerente cadastra
            novas pessoas no painel.
          </p>

          <div class="card card-pad" style="margin-top:18px">
            <p class="eyebrow">Contas de demonstração</p>
            <div class="lista" style="margin-top:10px">
              ${db.profissionais
                .map(
                  (p) => `<div class="demo-linha">
                    <div>
                      <strong>${esc(p.nome)}</strong>
                      <span>${esc(p.cargo || "Equipe")} · ${esc(p.email)}</span>
                    </div>
                    <span class="codigo">${SENHA_DEMO}</span>
                  </div>`
                )
                .join("")}
            </div>
            <p class="nota" style="margin-top:10px">
              Senha de todas as contas de demonstração: <strong>${SENHA_DEMO}</strong>
            </p>
          </div>
        </div>

        <form class="card card-pad form" data-form="entrar-equipe">
          <h3 style="font-size:17px">Entrar no painel</h3>
          <div class="field">
            <label for="e-email">E-mail de acesso</label>
            <input id="e-email" name="email" type="email" required placeholder="nome@barberpro.app" autocomplete="username">
          </div>
          <div class="field">
            <label for="e-senha">Senha individual</label>
            <input id="e-senha" name="senha" type="password" required placeholder="Sua senha" autocomplete="current-password">
          </div>
          <button class="btn btn-primary btn-bloco" type="submit">Entrar no painel</button>
          <p class="nota">
            A senha é guardada como hash. Se esquecer, o gerente define uma nova no painel da equipe.
          </p>
        </form>
      </div>
    </div>
  `;
}

/* =========================================================
   8. ÁREA DO CLIENTE
   ========================================================= */

function abasCliente(ativa) {
  const abas = [
    ["agendar", "Agendar", "cliente"],
    ["agendamentos", "Meus agendamentos", "cliente/agendamentos"],
    ["perfil", "Meu perfil", "cliente/perfil"],
  ];
  return `<nav class="tabs">${abas
    .map(([chave, texto, destino]) => `<a class="tab ${ativa === chave ? "ativo" : ""}" href="#/${destino}">${texto}</a>`)
    .join("")}</nav>`;
}

function telaAgendar() {
  const cliente = clienteAtual();
  const servicos = db.servicos;
  const profissionais = db.profissionais.filter((p) => p.ativo !== false);
  const dependentes = cliente.dependentes || [];

  if (!estado.servicoId || !servicos.some((s) => s.id === estado.servicoId)) estado.servicoId = servicos[0]?.id ?? null;
  if (!estado.profissionalId || !profissionais.some((p) => p.id === estado.profissionalId))
    estado.profissionalId = profissionais[0]?.id ?? null;
  if (estado.paraQuem !== "eu" && !dependentes.some((d) => d.id === estado.paraQuem)) estado.paraQuem = "eu";

  const servico = servicos.find((s) => s.id === estado.servicoId);
  const profissional = profissionais.find((p) => p.id === estado.profissionalId);
  const ocupados = horariosOcupados(estado.profissionalId, estado.data, estado.reagendarId);
  const dias = Array.from({ length: 14 }, (_, i) => somarDias(i));
  const dependente = dependentes.find((d) => d.id === estado.paraQuem);
  const adiantado = valorAdiantado(servico?.preco, estado.pagamento);
  const noLocal = Number(servico?.preco || 0) - adiantado;
  const reagendando = db.agendamentos.find((a) => a.id === estado.reagendarId);

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Olá, ${esc(cliente.nome.split(" ")[0])}</p>
          <h1>${reagendando ? "Alterar meu agendamento" : "Agende seu horário"}</h1>
          <p>Escolha o serviço, o profissional e o horário livre.</p>
        </div>
        ${
          cliente.foto
            ? `<img class="avatar" src="${cliente.foto}" alt="Foto de ${esc(cliente.nome)}">`
            : `<span class="avatar avatar-iniciais">${iniciais(cliente.nome)}</span>`
        }
      </div>

      ${abasCliente("agendar")}

      ${
        reagendando
          ? `<div class="banner">
              Alterando ${esc(reagendando.servico_nome)} de ${dataBR(reagendando.data)} às ${reagendando.hora}.
              <button class="btn btn-ghost btn-sm" data-acao="cancelar-reagendamento">Desistir da alteração</button>
            </div>`
          : ""
      }

      <div class="grid grid-2" style="align-items:start">
        <form class="card card-pad form" data-form="agendar">
          <div class="field">
            <label for="a-servico">Serviço</label>
            <select id="a-servico" data-campo="servicoId">
              ${servicos
                .map(
                  (s) =>
                    `<option value="${s.id}" ${s.id === estado.servicoId ? "selected" : ""}>${esc(s.nome)} — ${moeda(s.preco)} · ${s.duracao_minutos} min</option>`
                )
                .join("")}
            </select>
          </div>

          ${
            dependentes.length
              ? `<div class="field">
                  <label for="a-paraquem">Para quem é o atendimento?</label>
                  <select id="a-paraquem" data-campo="paraQuem">
                    <option value="eu" ${estado.paraQuem === "eu" ? "selected" : ""}>Para mim (${esc(cliente.nome.split(" ")[0])})</option>
                    ${dependentes
                      .map(
                        (d) =>
                          `<option value="${d.id}" ${estado.paraQuem === d.id ? "selected" : ""}>${esc(d.nome)} · ${d.idade} anos (criança)</option>`
                      )
                      .join("")}
                  </select>
                  <small>O agendamento da criança fica registrado na conta do responsável.</small>
                </div>`
              : ""
          }

          <div class="field">
            <label for="a-profissional">Profissional</label>
            <select id="a-profissional" data-campo="profissionalId">
              ${profissionais
                .map(
                  (p) =>
                    `<option value="${p.id}" ${p.id === estado.profissionalId ? "selected" : ""}>${esc(p.nome)} · ${esc(p.especialidade)}</option>`
                )
                .join("")}
            </select>
          </div>

          <div class="field">
            <label>Dia</label>
            <div class="dias">
              ${dias
                .map(
                  (iso) => `
                <button type="button" class="dia ${iso === estado.data ? "ativo" : ""}" data-acao="dia" data-valor="${iso}">
                  <small>${iso === hojeISO() ? "hoje" : diaSemana(iso)}</small>
                  <strong>${iso.slice(8, 10)}/${iso.slice(5, 7)}</strong>
                </button>`
                )
                .join("")}
            </div>
          </div>

          <div class="field">
            <label>Horário livre</label>
            <div class="slots">
              ${HORARIOS.map(
                (hora) => `
                <button type="button" class="slot ${estado.hora === hora ? "ativo" : ""}"
                  data-acao="hora" data-valor="${hora}" ${ocupados.includes(hora) ? "disabled" : ""}>${hora}</button>`
              ).join("")}
            </div>
            <small>Horários riscados já estão ocupados com ${esc(profissional?.nome ?? "este profissional")}.</small>
          </div>

          <div class="field">
            <label for="a-pagamento">Forma de pagamento (opcional)</label>
            <select id="a-pagamento" data-campo="pagamento">
              <option value="na hora" ${estado.pagamento === "na hora" ? "selected" : ""}>Presencial, no dia do atendimento</option>
              <option value="metade" ${estado.pagamento === "metade" ? "selected" : ""}>Antecipado de 50%</option>
              <option value="adiantado" ${estado.pagamento === "adiantado" ? "selected" : ""}>Antecipado integral</option>
            </select>
            <small>Nenhum pagamento é processado nesta versão de estudo — os valores são apenas o previsto.</small>
          </div>

          <div class="field">
            <label for="a-obs">Observações (opcional)</label>
            <textarea id="a-obs" name="observacoes" placeholder="Alguma preferência? Ex.: máquina 1 nas laterais."></textarea>
          </div>

          <button class="btn btn-primary btn-bloco" type="submit">${reagendando ? "Salvar alteração" : "Confirmar agendamento"}</button>
        </form>

        <div class="card card-pad">
          <p class="eyebrow">Resumo</p>
          <h3 style="margin-top:8px">${esc(servico?.nome ?? "Serviço")}</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:4px">
            ${esc(profissional?.nome ?? "Profissional")} · ${dataBR(estado.data)} ${estado.hora ? `às ${estado.hora}` : ""}
          </p>

          <div class="resumo" style="margin-top:18px">
            <span>Para quem</span><strong>${dependente ? esc(dependente.nome) : "Você"}</strong>
          </div>
          <div class="resumo" style="margin-top:10px">
            <span>Duração</span><strong>${servico?.duracao_minutos ?? 0} min</strong>
          </div>
          <div class="resumo" style="margin-top:10px">
            <span>Valor do serviço</span><strong>${moeda(servico?.preco)}</strong>
          </div>
          <div class="resumo" style="margin-top:10px">
            <span>Pagar agora</span><strong>${moeda(adiantado)}</strong>
          </div>
          <div class="resumo" style="margin-top:10px">
            <span>Pagar no local</span><strong>${moeda(noLocal)}</strong>
          </div>

          <p class="nota" style="margin-top:18px">
            A forma de pagamento é opcional. Como não há meio de pagamento conectado, o valor
            antecipado fica apenas combinado com a barbearia.
          </p>
        </div>
      </div>
    </div>
  `;
}

function telaMeusAgendamentos() {
  const cliente = clienteAtual();
  const meus = db.agendamentos
    .filter((a) => a.cliente_id === cliente.id)
    .sort((a, b) => `${a.data}${a.hora}`.localeCompare(`${b.data}${b.hora}`));

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Área do cliente</p>
          <h1>Meus agendamentos</h1>
          <p>${meus.length} ${meus.length === 1 ? "atendimento registrado" : "atendimentos registrados"}.</p>
        </div>
        <a class="btn btn-primary" href="#/cliente">Novo agendamento</a>
      </div>

      ${abasCliente("agendamentos")}

      ${
        meus.length
          ? `<div class="lista">${meus
              .map(
                (a) => `
          <div class="item">
            <span class="item-hora">${a.hora}<br><small style="font-size:9px;color:var(--muted)">${dataBR(a.data)}</small></span>
            <div class="item-info">
              <strong>${esc(a.servico_nome)} · ${esc(a.profissional_nome)}</strong>
              <span>${esc(a.para_quem || a.cliente_nome)} · ${moeda(a.servico_preco)} · pagamento: ${a.pagamento}</span>
            </div>
            <span class="badge ${a.status}">${a.status}</span>
            <div class="item-acoes">
              ${
                a.status === "pendente" || a.status === "confirmado"
                  ? `<button class="btn btn-outline btn-sm" data-acao="reagendar" data-id="${a.id}">Alterar</button>
                     <button class="btn btn-danger btn-sm" data-acao="cancelar-agendamento" data-id="${a.id}">Cancelar</button>`
                  : ""
              }
            </div>
          </div>`
              )
              .join("")}</div>`
          : `<div class="vazio">Você ainda não tem agendamentos. <a href="#/cliente" style="color:var(--primary)">Agende o primeiro</a>.</div>`
      }
    </div>
  `;
}

function telaPerfil() {
  const cliente = clienteAtual();
  const dependentes = cliente.dependentes || [];

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Área do cliente</p>
          <h1>Meu perfil</h1>
          <p>Seus dados, sua foto e as crianças sob sua responsabilidade.</p>
        </div>
      </div>

      ${abasCliente("perfil")}

      <div class="grid grid-2" style="align-items:start">
        <form class="card card-pad form" data-form="perfil">
          <div class="perfil-topo">
            ${
              cliente.foto
                ? `<img class="avatar avatar-g" src="${cliente.foto}" alt="Foto de ${esc(cliente.nome)}">`
                : `<span class="avatar avatar-g avatar-iniciais">${iniciais(cliente.nome)}</span>`
            }
            <div>
              <label class="btn btn-outline btn-sm" for="p-foto">Trocar foto</label>
              <input id="p-foto" class="oculto" type="file" accept="image/*" data-foto="cliente">
              <p class="nota">JPG ou PNG. A imagem é reduzida antes de ser salva.</p>
            </div>
          </div>

          <div class="field">
            <label for="p-nome">Nome completo</label>
            <input id="p-nome" name="nome" value="${esc(cliente.nome)}" required>
          </div>
          <div class="linha">
            <div class="field">
              <label for="p-cpf">CPF</label>
              <input id="p-cpf" name="cpf" inputmode="numeric" maxlength="14" value="${esc(cliente.cpf || "")}">
            </div>
            <div class="field">
              <label for="p-nascimento">Data de nascimento</label>
              <input id="p-nascimento" name="nascimento" type="date" value="${esc(cliente.nascimento || "")}">
            </div>
          </div>
          <div class="linha">
            <div class="field">
              <label for="p-telefone">Telefone</label>
              <input id="p-telefone" name="telefone" value="${esc(cliente.telefone || "")}">
            </div>
            <div class="field">
              <label for="p-email">E-mail</label>
              <input id="p-email" name="email" type="email" value="${esc(cliente.email || "")}">
            </div>
          </div>
          <div class="field">
            <label for="p-pagamento">Forma de pagamento preferida</label>
            <select id="p-pagamento" name="pagamento">
              ${[
                ["na hora", "Presencial, no dia"],
                ["metade", "Antecipado de 50%"],
                ["adiantado", "Antecipado integral"],
              ]
                .map(([v, t]) => `<option value="${v}" ${cliente.pagamento === v ? "selected" : ""}>${t}</option>`)
                .join("")}
            </select>
          </div>
          <button class="btn btn-primary" type="submit">Salvar alterações</button>
        </form>

        <div style="display:grid;gap:16px">
          <form class="card card-pad form" data-form="dependente">
            <div class="card-head"><h3>Crianças (3 a 10 anos)</h3></div>
            ${
              dependentes.length
                ? `<div class="lista">${dependentes
                    .map(
                      (d) => `<div class="item">
                        <div class="item-info">
                          <strong>${esc(d.nome)}</strong>
                          <span>${d.idade} anos · responsável: ${esc(cliente.nome)}</span>
                        </div>
                        <button class="btn btn-ghost btn-sm" data-acao="remover-dependente" data-id="${d.id}">Remover</button>
                      </div>`
                    )
                    .join("")}</div>`
                : `<p class="nota">Nenhuma criança cadastrada. O cadastro e o pagamento são sempre do responsável.</p>`
            }
            <div class="linha">
              <div class="field">
                <label for="d-nome">Nome da criança</label>
                <input id="d-nome" name="nome" required placeholder="Nome">
              </div>
              <div class="field">
                <label for="d-idade">Idade</label>
                <input id="d-idade" name="idade" type="number" min="3" max="10" required placeholder="3 a 10">
              </div>
            </div>
            <label class="check">
              <input type="checkbox" name="monitoramento" checked>
              <span>Autorizo o acompanhamento dos pais durante o atendimento</span>
            </label>
            <button class="btn btn-outline" type="submit">Adicionar criança</button>
          </form>

          <form class="card card-pad form" data-form="senha">
            <div class="card-head"><h3>Trocar senha</h3></div>
            <div class="field">
              <label for="s-atual">Senha atual</label>
              <input id="s-atual" name="atual" type="password" required autocomplete="current-password">
            </div>
            <div class="field">
              <label for="s-nova">Nova senha</label>
              <input id="s-nova" name="nova" type="password" minlength="6" required autocomplete="new-password">
            </div>
            <button class="btn btn-outline" type="submit">Salvar nova senha</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   9. PAINEL DA EQUIPE
   ========================================================= */

function abasPainel(ativa) {
  const profissional = profissionalAtual();
  const abas = [
    ["visao", "Visão geral", "painel", true],
    ["agenda", ehGerente(profissional) ? "Agenda" : "Minha agenda", "painel/agenda", pode(profissional, "agenda")],
    ["clientes", "Clientes", "painel/clientes", pode(profissional, "clientes")],
    ["servicos", "Serviços", "painel/servicos", pode(profissional, "servicos")],
    ["equipe", "Equipe e acessos", "painel/equipe", pode(profissional, "equipe")],
    ["perfil", "Meu acesso", "painel/perfil", true],
  ];
  return `<nav class="tabs">${abas
    .filter((aba) => aba[3])
    .map(([chave, texto, destino]) => `<a class="tab ${ativa === chave ? "ativo" : ""}" href="#/${destino}">${texto}</a>`)
    .join("")}</nav>`;
}

function telaPainelVisao() {
  const profissional = profissionalAtual();
  const gerente = ehGerente(profissional);
  const meus = gerente ? db.agendamentos : db.agendamentos.filter((a) => a.profissional_id === profissional.id);
  const hoje = hojeISO();
  const deHoje = meus.filter((a) => a.data === hoje && a.status !== "cancelado");
  const proximos = meus
    .filter((a) => a.data >= hoje && a.status !== "cancelado")
    .sort((a, b) => `${a.data}${a.hora}`.localeCompare(`${b.data}${b.hora}`))
    .slice(0, 5);

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Painel da equipe · ${esc(profissional.cargo || "Equipe")}</p>
          <h1>Olá, ${esc(profissional.nome.split(" ")[0])}</h1>
          <p>Resumo ${gerente ? "da barbearia" : "da sua agenda"} em ${dataBR(hoje)}.</p>
        </div>
        <a class="btn btn-primary" href="#/painel/agenda">Ver agenda</a>
      </div>

      ${abasPainel("visao")}

      <div class="stats">
        <div class="stat">
          <small>${gerente ? "Clientes" : "Meus atendimentos"}</small>
          <strong>${gerente ? db.clientes.length : meus.length}</strong>
          <span>${gerente ? "contatos cadastrados" : "na sua agenda"}</span>
        </div>
        <div class="stat"><small>Hoje</small><strong>${deHoje.length}</strong><span>atendimentos marcados</span></div>
        <div class="stat">
          <small>Concluídos</small>
          <strong>${meus.filter((a) => a.status === "concluido").length}</strong>
          <span>atendimentos finalizados</span>
        </div>
        <div class="stat">
          <small>${gerente ? "Equipe" : "Serviços"}</small>
          <strong>${gerente ? db.profissionais.length : db.servicos.length}</strong>
          <span>${gerente ? "pessoas com acesso" : "itens no catálogo"}</span>
        </div>
      </div>

      <div class="grid grid-2" style="margin-top:22px;align-items:start">
        <div class="card card-pad">
          <div class="card-head"><h3>Próximos agendamentos</h3><a class="btn btn-ghost btn-sm" href="#/painel/agenda">Ver todos</a></div>
          ${
            proximos.length
              ? `<div class="lista">${proximos
                  .map(
                    (a) => `
                <div class="item">
                  <span class="item-hora">${a.hora}<br><small style="font-size:9px;color:var(--muted)">${a.data === hoje ? "HOJE" : dataBR(a.data)}</small></span>
                  <div class="item-info">
                    <strong>${esc(a.cliente_nome)}</strong>
                    <span>${esc(a.servico_nome)} · ${esc(a.profissional_nome)}</span>
                  </div>
                  <span class="badge ${a.status}">${a.status}</span>
                </div>`
                  )
                  .join("")}</div>`
              : `<div class="vazio">Nenhum agendamento futuro.</div>`
          }
        </div>

        <div class="card card-pad">
          <div class="card-head">
            <h3>Notificações</h3>
            <button class="btn btn-ghost btn-sm" data-acao="marcar-lidas">Marcar como lidas</button>
          </div>
          ${
            db.notificacoes.length
              ? db.notificacoes
                  .map(
                    (n) => `
              <div class="notificacao ${n.lida ? "lida" : ""}">
                <span class="ponto"></span>
                <div><p>${esc(n.mensagem)}</p><span>${esc(n.quando)}</span></div>
              </div>`
                  )
                  .join("")
              : `<div class="vazio">Sem notificações.</div>`
          }
        </div>
      </div>
    </div>
  `;
}

function telaPainelAgenda() {
  const profissional = profissionalAtual();
  const gerente = ehGerente(profissional);
  const hoje = hojeISO();
  const todos = gerente ? db.agendamentos : db.agendamentos.filter((a) => a.profissional_id === profissional.id);
  const lista = [...todos].sort((a, b) => `${b.data}${b.hora}`.localeCompare(`${a.data}${a.hora}`));

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Painel da equipe</p>
          <h1>${gerente ? "Agenda da barbearia" : "Minha agenda"}</h1>
          <p>${todos.filter((a) => a.data === hoje).length} atendimentos hoje · ${lista.length} no total.</p>
        </div>
      </div>

      ${abasPainel("agenda")}

      ${
        lista.length
          ? `<div class="lista">${lista
              .map(
                (a) => `
        <div class="item">
          <span class="item-hora">${a.hora}<br><small style="font-size:9px;color:var(--muted)">${dataBR(a.data)}</small></span>
          <div class="item-info">
            <strong>${esc(a.cliente_nome)}</strong>
            <span>${esc(a.servico_nome)} · ${esc(a.profissional_nome)} · ${moeda(a.servico_preco)} · ${a.pagamento}${a.para_quem && a.para_quem !== a.cliente_nome ? ` · para ${esc(a.para_quem)}` : ""}</span>
          </div>
          <div class="item-acoes">
            <select class="select-status" data-status="${a.id}" aria-label="Status do atendimento">
              ${["pendente", "confirmado", "concluido", "cancelado"]
                .map((s) => `<option value="${s}" ${a.status === s ? "selected" : ""}>${s}</option>`)
                .join("")}
            </select>
            ${
              gerente
                ? `<button class="btn btn-danger btn-sm" data-acao="excluir-agendamento" data-id="${a.id}">Excluir</button>`
                : ""
            }
          </div>
        </div>`
              )
              .join("")}</div>`
          : `<div class="vazio">Nenhum agendamento ainda.</div>`
      }
    </div>
  `;
}

function telaPainelClientes() {
  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Painel da equipe</p>
          <h1>Clientes</h1>
          <p>${db.clientes.length} contatos cadastrados.</p>
        </div>
      </div>

      ${abasPainel("clientes")}

      <div class="grid grid-2" style="align-items:start">
        <div class="card card-pad">
          <div class="card-head"><h3>Lista</h3></div>
          ${
            db.clientes.length
              ? `<div class="lista">${db.clientes
                  .map(
                    (c) => `
                <div class="item">
                  <div class="item-info">
                    <strong>${esc(c.nome)}</strong>
                    <span>${esc(c.telefone || "sem telefone")} · ${esc(c.email || "sem e-mail")}</span>
                  </div>
                  <div class="item-acoes">
                    <button class="btn btn-ghost btn-sm" data-acao="excluir-cliente" data-id="${c.id}">Excluir</button>
                  </div>
                </div>`
                  )
                  .join("")}</div>`
              : `<div class="vazio">Nenhum cliente cadastrado.</div>`
          }
        </div>

        <form class="card card-pad form" data-form="cliente">
          <h3 style="font-size:16px">Novo cliente</h3>
          <div class="field"><label for="nc-nome">Nome</label><input id="nc-nome" name="nome" required></div>
          <div class="field"><label for="nc-telefone">Telefone</label><input id="nc-telefone" name="telefone"></div>
          <div class="field"><label for="nc-email">E-mail</label><input id="nc-email" name="email" type="email"></div>
          <button class="btn btn-primary" type="submit">Cadastrar cliente</button>
        </form>
      </div>
    </div>
  `;
}

function telaPainelServicos() {
  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Painel da equipe</p>
          <h1>Serviços</h1>
          <p>${db.servicos.length} itens no catálogo.</p>
        </div>
      </div>

      ${abasPainel("servicos")}

      <div class="grid grid-2" style="align-items:start">
        <div class="card card-pad">
          <div class="card-head"><h3>Catálogo</h3></div>
          <div class="lista">
            ${db.servicos
              .map(
                (s) => `
              <div class="item">
                <div class="item-info">
                  <strong>${esc(s.nome)}</strong>
                  <span>${moeda(s.preco)} · ${s.duracao_minutos} min · ${s.categoria}</span>
                </div>
                <div class="item-acoes">
                  <button class="btn btn-ghost btn-sm" data-acao="excluir-servico" data-id="${s.id}">Excluir</button>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <form class="card card-pad form" data-form="servico">
          <h3 style="font-size:16px">Novo serviço</h3>
          <div class="field"><label for="ns-nome">Nome</label><input id="ns-nome" name="nome" required></div>
          <div class="linha">
            <div class="field"><label for="ns-preco">Preço (R$)</label><input id="ns-preco" name="preco" type="number" min="0" step="1" required></div>
            <div class="field"><label for="ns-duracao">Duração (min)</label><input id="ns-duracao" name="duracao_minutos" type="number" min="10" step="5" required></div>
          </div>
          <div class="field">
            <label for="ns-categoria">Categoria</label>
            <select id="ns-categoria" name="categoria">
              ${CATEGORIAS.map((c) => `<option value="${c.id}">${c.nome}</option>`).join("")}
            </select>
          </div>
          <button class="btn btn-primary" type="submit">Adicionar serviço</button>
        </form>
      </div>
    </div>
  `;
}

function telaPainelEquipe() {
  const eu = profissionalAtual();

  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Painel da equipe</p>
          <h1>Equipe e acessos</h1>
          <p>${db.profissionais.length} pessoas · cada uma com e-mail, senha e permissões próprias.</p>
        </div>
      </div>

      ${abasPainel("equipe")}

      <div class="grid grid-2" style="align-items:start">
        <div class="card card-pad">
          <div class="card-head"><h3>Pessoas da equipe</h3></div>
          <div class="lista">
            ${db.profissionais
              .map(
                (p) => `
              <div class="membro">
                <div class="membro-topo">
                  <div class="item-info">
                    <strong>${esc(p.nome)} ${p.ativo === false ? `<span class="tag-inativa">inativa</span>` : ""}</strong>
                    <span>${esc(p.cargo || "Equipe")} · ${esc(p.email || "sem e-mail")} · ${esc(p.codigo)}</span>
                  </div>
                  <span class="codigo">${esc(p.horario || "")}</span>
                </div>
                <div class="permissoes">
                  ${[
                    ["agenda", "Agenda"],
                    ["clientes", "Clientes"],
                    ["servicos", "Serviços"],
                    ["equipe", "Equipe"],
                  ]
                    .map(
                      ([chave, texto]) => `<label class="permissao">
                        <input type="checkbox" data-permissao="${p.id}" data-secao="${chave}" ${p.permissoes?.[chave] ? "checked" : ""}>
                        <span>${texto}</span>
                      </label>`
                    )
                    .join("")}
                </div>
                <div class="item-acoes">
                  <button class="btn btn-outline btn-sm" data-acao="alternar-ativo" data-id="${p.id}">
                    ${p.ativo === false ? "Reativar" : "Desativar"}
                  </button>
                  ${
                    p.id === eu.id
                      ? `<span class="nota">sua conta</span>`
                      : `<button class="btn btn-danger btn-sm" data-acao="excluir-profissional" data-id="${p.id}">Excluir</button>`
                  }
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <form class="card card-pad form" data-form="membro-equipe">
          <h3 style="font-size:16px">Cadastrar pessoa da equipe</h3>
          <p class="nota">A conta é criada pelo gerente. A pessoa entra com o e-mail e a senha definidos aqui.</p>
          <div class="field"><label for="ne-nome">Nome completo</label><input id="ne-nome" name="nome" required></div>
          <div class="linha">
            <div class="field">
              <label for="ne-cargo">Cargo</label>
              <select id="ne-cargo" name="cargo">
                <option>Barbeiro</option>
                <option>Cabeleireira</option>
                <option>Recepcionista</option>
                <option>Gerente</option>
              </select>
            </div>
            <div class="field">
              <label for="ne-especialidade">Especialidade</label>
              <input id="ne-especialidade" name="especialidade" placeholder="Ex.: Degradê e barba">
            </div>
          </div>
          <div class="linha">
            <div class="field">
              <label for="ne-email">E-mail de acesso</label>
              <input id="ne-email" name="email" type="email" required placeholder="nome@barberpro.app">
            </div>
            <div class="field">
              <label for="ne-senha">Senha individual</label>
              <input id="ne-senha" name="senha" type="password" minlength="6" required>
            </div>
          </div>
          <div class="field">
            <label for="ne-horario">Horário de trabalho</label>
            <input id="ne-horario" name="horario" placeholder="Ex.: 09:00 – 18:00">
          </div>
          <button class="btn btn-primary" type="submit">Criar conta da equipe</button>
        </form>
      </div>
    </div>
  `;
}

function telaSemPermissao(secao) {
  const nomes = { agenda: "Agenda", clientes: "Clientes", servicos: "Serviços", equipe: "Equipe e acessos" };
  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Acesso restrito</p>
          <h1>Esta área é do gerente</h1>
          <p>Seu cargo não tem permissão para ${esc(nomes[secao] || "esta seção")}. Fale com o gerente se precisar de acesso.</p>
        </div>
      </div>
      <div class="vazio">
        Use o menu para voltar à sua agenda.
        <a href="#/painel/agenda" style="color:var(--primary)">Ir para a agenda</a>.
      </div>
    </div>
  `;
}

function telaPainelPerfil() {
  const profissional = profissionalAtual();
  return `
    <div class="wrap">
      <div class="area-head">
        <div>
          <p class="eyebrow">Painel da equipe</p>
          <h1>Meu acesso</h1>
          <p>${esc(profissional.cargo || "Equipe")} · ${esc(profissional.email || "")} · código ${esc(profissional.codigo)}</p>
        </div>
      </div>

      ${abasPainel("perfil")}

      <div class="grid grid-2" style="align-items:start">
        <div class="card card-pad">
          <div class="card-head"><h3>Permissões do meu cargo</h3></div>
          <div class="permissoes">
            ${[
              ["agenda", "Agenda"],
              ["clientes", "Clientes"],
              ["servicos", "Serviços"],
              ["equipe", "Equipe"],
            ]
              .map(
                ([chave, texto]) =>
                  `<span class="permissao ${pode(profissional, chave) ? "ligada" : ""}">${texto}: ${pode(profissional, chave) ? "liberado" : "bloqueado"}</span>`
              )
              .join("")}
          </div>
          <p class="nota" style="margin-top:14px">Somente o gerente altera permissões.</p>
        </div>

        <form class="card card-pad form" data-form="senha-equipe">
          <div class="card-head"><h3>Trocar minha senha</h3></div>
          <div class="field">
            <label for="se-atual">Senha atual</label>
            <input id="se-atual" name="atual" type="password" required autocomplete="current-password">
          </div>
          <div class="field">
            <label for="se-nova">Nova senha</label>
            <input id="se-nova" name="nova" type="password" minlength="6" required autocomplete="new-password">
          </div>
          <button class="btn btn-outline" type="submit">Salvar nova senha</button>
        </form>
      </div>
    </div>
  `;
}

/* =========================================================
   10. AÇÕES (cliques e formulários)
   ========================================================= */

document.addEventListener("click", (evento) => {
  const alvo = evento.target.closest("[data-acao]");
  if (!alvo) return;
  const acao = alvo.dataset.acao;
  const valor = alvo.dataset.valor;
  const id = alvo.dataset.id;

  if (acao === "sair") {
    db.sessao = null;
    estado.reagendarId = null;
    estado.abaEntrada = "entrar";
    salvar();
    irPara("");
    render();
    return;
  }

  if (acao === "aba-entrada") {
    estado.abaEntrada = valor;
    render();
    return;
  }

  if (acao === "filtro-cortes") {
    estado.filtroCortes = valor;
    render();
    return;
  }

  if (acao === "dia") {
    estado.data = valor;
    estado.hora = null;
    render();
    return;
  }

  if (acao === "hora") {
    estado.hora = valor;
    render();
    return;
  }

  if (acao === "ouvir") {
    falar(
      alvo.dataset.texto ||
        "Cliente entra com e-mail e senha, escolhe o corte, o profissional e o horário livre. A equipe acompanha tudo pelo painel."
    );
    return;
  }

  if (acao === "reagendar") {
    const agendamento = db.agendamentos.find((a) => a.id === id);
    if (!agendamento) return;
    estado.reagendarId = agendamento.id;
    estado.servicoId = agendamento.servico_id;
    estado.profissionalId = agendamento.profissional_id;
    estado.data = agendamento.data >= hojeISO() ? agendamento.data : hojeISO();
    estado.hora = null;
    estado.pagamento = agendamento.pagamento;
    irPara("cliente");
    render();
    aviso("Escolha o novo dia e horário.");
    return;
  }

  if (acao === "cancelar-reagendamento") {
    estado.reagendarId = null;
    estado.hora = null;
    render();
    return;
  }

  if (acao === "cancelar-agendamento") {
    const agendamento = db.agendamentos.find((a) => a.id === id);
    if (!agendamento) return;
    agendamento.status = "cancelado";
    notificar(`Agendamento de ${agendamento.cliente_nome} foi cancelado.`);
    salvar();
    render();
    aviso("Agendamento cancelado.");
    return;
  }

  if (acao === "excluir-agendamento") {
    db.agendamentos = db.agendamentos.filter((a) => a.id !== id);
    salvar();
    render();
    aviso("Agendamento excluído.");
    return;
  }

  if (acao === "marcar-lidas") {
    db.notificacoes = db.notificacoes.map((n) => ({ ...n, lida: true }));
    salvar();
    render();
    return;
  }

  if (acao === "remover-dependente") {
    const cliente = clienteAtual();
    if (!cliente) return;
    cliente.dependentes = (cliente.dependentes || []).filter((d) => d.id !== id);
    if (estado.paraQuem === id) estado.paraQuem = "eu";
    salvar();
    render();
    aviso("Criança removida da conta.");
    return;
  }

  if (acao === "alternar-ativo") {
    const membro = db.profissionais.find((p) => p.id === id);
    const eu = profissionalAtual();
    if (!membro) return;
    if (eu && membro.id === eu.id) {
      aviso("Você não pode desativar a própria conta.");
      return;
    }
    membro.ativo = membro.ativo === false;
    salvar();
    render();
    aviso(membro.ativo ? "Conta reativada." : "Conta desativada.");
    return;
  }

  if (acao === "excluir-cliente") {
    db.clientes = db.clientes.filter((c) => c.id !== id);
    salvar();
    render();
    aviso("Cliente removido.");
    return;
  }

  if (acao === "excluir-servico") {
    db.servicos = db.servicos.filter((s) => s.id !== id);
    salvar();
    render();
    aviso("Serviço removido.");
    return;
  }

  if (acao === "excluir-profissional") {
    const eu = profissionalAtual();
    if (eu && id === eu.id) {
      aviso("Você não pode excluir a própria conta.");
      return;
    }
    db.profissionais = db.profissionais.filter((p) => p.id !== id);
    salvar();
    render();
    aviso("Conta da equipe removida.");
  }
});

document.addEventListener("change", (evento) => {
  const alvo = evento.target;

  if (alvo.dataset.toggle === "menor") {
    document.getElementById("campos-menor")?.classList.toggle("oculto", !alvo.checked);
    return;
  }

  if (alvo.dataset.foto === "cliente" && alvo.files && alvo.files[0]) {
    lerFoto(alvo.files[0])
      .then((dataUrl) => {
        const cliente = clienteAtual();
        if (!cliente) return;
        cliente.foto = dataUrl;
        salvar();
        render();
        aviso("Foto atualizada.");
      })
      .catch(() => aviso("Não foi possível ler a imagem."));
    return;
  }

  if (alvo.dataset.permissao) {
    const eu = profissionalAtual();
    if (!ehGerente(eu)) return aviso("Só o gerente altera permissões.");
    const membro = db.profissionais.find((p) => p.id === alvo.dataset.permissao);
    if (!membro) return;
    if (membro.id === eu.id && alvo.dataset.secao === "equipe") {
      alvo.checked = true;
      return aviso("O gerente não pode remover o próprio acesso à equipe.");
    }
    membro.permissoes = { ...(membro.permissoes || {}), [alvo.dataset.secao]: alvo.checked };
    salvar();
    render();
    aviso("Permissão atualizada.");
    return;
  }

  if (alvo.dataset.campo) {
    estado[alvo.dataset.campo] = alvo.value;
    render();
    return;
  }

  if (alvo.dataset.status) {
    const agendamento = db.agendamentos.find((a) => a.id === alvo.dataset.status);
    if (!agendamento) return;
    agendamento.status = alvo.value;
    salvar();
    render();
    aviso(`Status atualizado para ${alvo.value}.`);
  }
});

document.addEventListener("submit", (evento) => {
  const form = evento.target.closest("[data-form]");
  if (!form) return;
  evento.preventDefault();
  const dados = Object.fromEntries(new FormData(form).entries());
  const tipo = form.dataset.form;

  if (tipo === "entrar-cliente") {
    const email = String(dados.email || "").trim().toLowerCase();
    const cliente = db.clientes.find((c) => String(c.email || "").toLowerCase() === email);
    if (!cliente || cliente.senha !== hashSenha(dados.senha)) {
      aviso("E-mail ou senha incorretos.");
      return;
    }
    db.sessao = { tipo: "cliente", id: cliente.id };
    estado.pagamento = cliente.pagamento || "na hora";
    salvar();
    irPara("cliente");
    render();
    aviso(`Bem-vindo, ${cliente.nome.split(" ")[0]}!`);
    return;
  }

  if (tipo === "criar-conta") {
    const email = String(dados.email || "").trim().toLowerCase();
    if (!cpfValido(dados.cpf)) {
      aviso("CPF inválido. Confira os números.");
      return;
    }
    if (String(dados.senha || "").length < 6) {
      aviso("A senha precisa de pelo menos 6 caracteres.");
      return;
    }
    if (dados.senha !== dados.senha2) {
      aviso("As senhas não conferem.");
      return;
    }
    if (db.clientes.some((c) => String(c.email || "").toLowerCase() === email)) {
      aviso("Já existe conta com este e-mail. Use a aba Entrar.");
      return;
    }
    const idade = idadeEm(dados.nascimento);
    if (idade !== null && idade < 13) {
      aviso("A conta deve ser criada por um responsável maior de idade.");
      return;
    }

    const dependentes = [];
    if (dados.crianca && dados.idade) {
      const idadeCrianca = Number(dados.idade);
      if (idadeCrianca < 3 || idadeCrianca > 10) {
        aviso("O atendimento infantil é para crianças de 3 a 10 anos.");
        return;
      }
      dependentes.push({ id: uid(), nome: String(dados.crianca).trim(), idade: idadeCrianca });
    }

    const cliente = {
      id: uid(),
      nome: String(dados.nome || "").trim(),
      cpf: soDigitos(dados.cpf),
      nascimento: dados.nascimento,
      telefone: dados.telefone,
      email: dados.email,
      senha: hashSenha(dados.senha),
      pagamento: "na hora",
      foto: null,
      dependentes,
    };
    db.clientes.push(cliente);
    db.sessao = { tipo: "cliente", id: cliente.id };
    notificar(`Nova conta de cliente: ${cliente.nome}.`);
    salvar();
    irPara("cliente");
    render();
    aviso("Conta criada com sucesso. Bem-vindo!");
    return;
  }

  if (tipo === "entrar-equipe") {
    const email = String(dados.email || "").trim().toLowerCase();
    const profissional = db.profissionais.find((p) => String(p.email || "").toLowerCase() === email);
    if (!profissional || profissional.senha !== hashSenha(dados.senha)) {
      aviso("E-mail ou senha incorretos.");
      return;
    }
    if (profissional.ativo === false) {
      aviso("Esta conta está desativada. Fale com o gerente.");
      return;
    }
    db.sessao = { tipo: "equipe", id: profissional.id };
    salvar();
    irPara("painel");
    render();
    aviso(`Bem-vindo, ${profissional.nome.split(" ")[0]}!`);
    return;
  }

  if (tipo === "agendar") {
    const cliente = clienteAtual();
    if (!cliente) return;
    if (!estado.hora) {
      aviso("Escolha um horário livre.");
      return;
    }

    const servico = db.servicos.find((s) => s.id === estado.servicoId);
    const profissional = db.profissionais.find((p) => p.id === estado.profissionalId);
    if (!servico || !profissional) {
      aviso("Escolha o serviço e o profissional.");
      return;
    }

    const ocupados = horariosOcupados(estado.profissionalId, estado.data, estado.reagendarId);
    if (ocupados.includes(estado.hora)) {
      aviso("Esse horário acabou de ser ocupado. Escolha outro.");
      estado.hora = null;
      render();
      return;
    }

    const dependente = (cliente.dependentes || []).find((d) => d.id === estado.paraQuem);
    const paraQuem = dependente ? dependente.nome : cliente.nome;
    const adiantado = valorAdiantado(servico.preco, estado.pagamento);

    if (estado.reagendarId) {
      const agendamento = db.agendamentos.find((a) => a.id === estado.reagendarId);
      if (agendamento) {
        agendamento.data = estado.data;
        agendamento.hora = estado.hora;
        agendamento.profissional_id = profissional.id;
        agendamento.profissional_nome = profissional.nome;
        agendamento.servico_id = servico.id;
        agendamento.servico_nome = servico.nome;
        agendamento.servico_preco = servico.preco;
        agendamento.duracao_minutos = servico.duracao_minutos;
        agendamento.pagamento = estado.pagamento;
        agendamento.valor_adiantado = adiantado;
        agendamento.para_quem = paraQuem;
        agendamento.status = "pendente";
        if (dados.observacoes) agendamento.observacoes = dados.observacoes;
        notificar(`${cliente.nome} alterou o agendamento para ${dataBR(estado.data)} às ${estado.hora}.`);
      }
      estado.reagendarId = null;
      estado.hora = null;
      salvar();
      irPara("cliente/agendamentos");
      render();
      aviso("Agendamento alterado.");
      return;
    }

    db.agendamentos.push({
      id: uid(),
      codigo: Math.floor(1000 + Math.random() * 9000),
      data: estado.data,
      hora: estado.hora,
      status: "pendente",
      pagamento: estado.pagamento,
      valor_adiantado: adiantado,
      para_quem: paraQuem,
      cliente_id: cliente.id,
      cliente_nome: cliente.nome,
      profissional_id: profissional.id,
      profissional_nome: profissional.nome,
      servico_id: servico.id,
      servico_nome: servico.nome,
      servico_preco: servico.preco,
      duracao_minutos: servico.duracao_minutos,
      observacoes: dados.observacoes || "",
    });

    notificar(`${cliente.nome} agendou ${servico.nome} para ${dataBR(estado.data)} às ${estado.hora}.`);
    salvar();
    estado.hora = null;
    irPara("cliente/agendamentos");
    render();
    aviso("Agendamento confirmado!");
    return;
  }

  if (tipo === "perfil") {
    const cliente = clienteAtual();
    if (!cliente) return;
    if (dados.cpf && !cpfValido(dados.cpf)) {
      aviso("CPF inválido. Confira os números.");
      return;
    }
    cliente.nome = dados.nome;
    cliente.cpf = soDigitos(dados.cpf);
    cliente.nascimento = dados.nascimento;
    cliente.telefone = dados.telefone;
    cliente.email = dados.email;
    cliente.pagamento = dados.pagamento;
    salvar();
    render();
    aviso("Perfil atualizado.");
    return;
  }

  if (tipo === "senha") {
    const cliente = clienteAtual();
    if (!cliente) return;
    if (cliente.senha !== hashSenha(dados.atual)) {
      aviso("Senha atual incorreta.");
      return;
    }
    if (String(dados.nova || "").length < 6) {
      aviso("A nova senha precisa de 6 caracteres.");
      return;
    }
    cliente.senha = hashSenha(dados.nova);
    salvar();
    render();
    aviso("Senha atualizada.");
    return;
  }

  if (tipo === "senha-equipe") {
    const profissional = profissionalAtual();
    if (!profissional) return;
    if (profissional.senha !== hashSenha(dados.atual)) {
      aviso("Senha atual incorreta.");
      return;
    }
    if (String(dados.nova || "").length < 6) {
      aviso("A nova senha precisa de 6 caracteres.");
      return;
    }
    profissional.senha = hashSenha(dados.nova);
    salvar();
    render();
    aviso("Senha atualizada.");
    return;
  }

  if (tipo === "dependente") {
    const cliente = clienteAtual();
    if (!cliente) return;
    const idade = Number(dados.idade);
    if (idade < 3 || idade > 10) {
      aviso("O atendimento infantil é para crianças de 3 a 10 anos.");
      return;
    }
    cliente.dependentes = [...(cliente.dependentes || []), { id: uid(), nome: String(dados.nome).trim(), idade }];
    salvar();
    render();
    aviso("Criança adicionada à sua conta.");
    return;
  }

  if (tipo === "cliente") {
    db.clientes.push({
      id: uid(),
      nome: dados.nome,
      cpf: "",
      nascimento: "",
      telefone: dados.telefone || "",
      email: dados.email || "",
      senha: hashSenha(SENHA_DEMO),
      pagamento: "na hora",
      foto: null,
      dependentes: [],
    });
    salvar();
    render();
    aviso("Cliente cadastrado.");
    return;
  }

  if (tipo === "servico") {
    db.servicos.push({
      id: uid(),
      nome: dados.nome,
      preco: Number(dados.preco || 0),
      duracao_minutos: Number(dados.duracao_minutos || 30),
      categoria: dados.categoria || "masculino",
    });
    salvar();
    render();
    aviso("Serviço adicionado.");
    return;
  }

  if (tipo === "membro-equipe") {
    const gerente = profissionalAtual();
    if (!ehGerente(gerente)) {
      aviso("Só o gerente cadastra a equipe.");
      return;
    }
    const email = String(dados.email || "").trim().toLowerCase();
    if (db.profissionais.some((p) => String(p.email || "").toLowerCase() === email)) {
      aviso("Já existe alguém com este e-mail.");
      return;
    }
    if (String(dados.senha || "").length < 6) {
      aviso("A senha precisa de 6 caracteres.");
      return;
    }
    const cargo = dados.cargo || "Barbeiro";
    const membro = {
      id: uid(),
      nome: String(dados.nome || "").trim(),
      cargo,
      especialidade: dados.especialidade || "Atendimento geral",
      horario: dados.horario || "09:00 – 18:00",
      codigo: gerarCodigo(),
      email,
      senha: hashSenha(dados.senha),
      ativo: true,
      permissoes:
        cargo === "Gerente"
          ? { agenda: true, clientes: true, servicos: true, equipe: true }
          : { agenda: true, clientes: false, servicos: false, equipe: false },
    };
    db.profissionais.push(membro);
    notificar(`Nova conta de equipe: ${membro.nome} (${cargo}).`);
    salvar();
    render();
    aviso(`Conta criada para ${membro.nome.split(" ")[0]}.`);
    return;
  }
});

/* =========================================================
   11. INÍCIO
   ========================================================= */

window.addEventListener("hashchange", render);

if (!location.hash) location.hash = "#/";
render();