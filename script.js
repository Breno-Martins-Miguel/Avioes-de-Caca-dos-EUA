const cacas = [
  { nome: "F-4 Phantom II", geracao: "3ª", forca: "USAF / US Navy", funcao: "Interceptação", imagem: "img/f4.jpg", credito: "USAF / Domínio público (ajustar)", resumo: "Clássico bimotor da Guerra Fria, marcado pelo uso intensivo de radar e mísseis.", destaque: "Aposentado da linha de frente nos EUA." },
  { nome: "F-14 Tomcat", geracao: "4ª", forca: "US Navy", funcao: "Interceptação", imagem: "img/f14.jpg", credito: "US Navy / Domínio público (ajustar)", resumo: "Caça embarcado de asa de geometria variável feito para defender porta-aviões.", destaque: "Aposentado pela Marinha dos EUA em 2006." },
  { nome: "F-15C Eagle", geracao: "4ª", forca: "USAF", funcao: "Superioridade aérea", imagem: "img/f15c.jpg", credito: "USAF / Domínio público (ajustar)", resumo: "Projetado com foco em combate ar-ar, grande alcance e subida rápida.", destaque: "Vem sendo substituído gradualmente na frota." },
  { nome: "F-16 Fighting Falcon", geracao: "4ª", forca: "USAF", funcao: "Multifunção", imagem: "img/f16.jpg", credito: "USAF / Domínio público (ajustar)", resumo: "Monomotor ágil e versátil, base de grande parte da aviação tática.", destaque: "Recebeu pacotes de modernização de radar e aviônica." },
  { nome: "F/A-18E/F Super Hornet", geracao: "4.5ª", forca: "US Navy", funcao: "Multifunção", imagem: "img/fa18ef.jpg", credito: "US Navy / Domínio público (ajustar)", resumo: "Espinha dorsal embarcada da Marinha, em versões de um ou dois assentos.", destaque: "Entradas de ar retangulares ajudam a diferenciá-lo do Hornet antigo." },
  { nome: "F-15EX Eagle II", geracao: "4.5ª", forca: "USAF", funcao: "Superioridade aérea", imagem: "img/f15ex.jpg", credito: "USAF / Domínio público (ajustar)", resumo: "Versão atualizada da família F-15 voltada a alta carga de armas.", destaque: "Aposta em sensores e mísseis, sem desenho furtivo." },
  { nome: "F-22 Raptor", geracao: "5ª", forca: "USAF", funcao: "Superioridade aérea", imagem: "img/f22.jpg", credito: "USAF / Domínio público (ajustar)", resumo: "Combina baixa assinatura de radar, sensores integrados e alta agilidade.", destaque: "Não foi exportado; produção encerrada." },
  { nome: "F-35A Lightning II", geracao: "5ª", forca: "USAF", funcao: "Multifunção", imagem: "img/f35a.jpg", credito: "USAF / Domínio público (ajustar)", resumo: "Variante de pista convencional focada em furtividade e fusão de sensores.", destaque: "F-35B e F-35C atendem Fuzileiros e Marinha." }
];

const geracoes = ["Todas", "3ª", "4ª", "4.5ª", "5ª"];
let geracaoAtiva = "Todas";
let termoBusca = "";

const elBusca = document.getElementById("busca");
const elFiltros = document.getElementById("filtros");
const elLista = document.getElementById("lista");
const elContador = document.getElementById("contador");
const elLimpar = document.getElementById("limpar");
const elVazio = document.getElementById("vazio");
const elModalTitulo = document.getElementById("modalTitulo");
const elModalCorpo = document.getElementById("modalCorpo");
const modalEl = document.getElementById("modalFicha");
const modal = window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;

function renderizarFiltros() {
  elFiltros.innerHTML = "";
  geracoes.forEach((ger) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = ger === "Todas" ? "Todas" : `${ger} geração`;
    btn.className = ger === geracaoAtiva ? "btn btn-sm btn-dark" : "btn btn-sm btn-outline-dark";
    btn.addEventListener("click", () => {
      geracaoAtiva = ger;
      renderizarFiltros();
      renderizarLista();
    });
    elFiltros.appendChild(btn);
  });
}

function abrirFicha(item) {
  elModalTitulo.textContent = item.nome;
  elModalCorpo.innerHTML = "";

  const dados = [
    ["Geração", item.geracao],
    ["Força", item.forca],
    ["Função", item.funcao],
    ["Observação", item.destaque],
    ["Crédito da foto", item.credito]
  ];

  const dl = document.createElement("dl");
  dl.className = "row mb-0";

  dados.forEach(([rotulo, valor]) => {
    const dt = document.createElement("dt");
    dt.className = "col-4 text-secondary";
    dt.textContent = rotulo;

    const dd = document.createElement("dd");
    dd.className = "col-8";
    dd.textContent = valor;

    dl.append(dt, dd);
  });

  elModalCorpo.appendChild(dl);
  if (modal) modal.show();
}

function criarCard(item) {
  const col = document.createElement("div");
  col.className = "col";

  const card = document.createElement("article");
  card.className = "card h-100 shadow-sm";

  const media = document.createElement("div");
  media.className = "ratio ratio-16x9 bg-body-secondary overflow-hidden rounded-top";

  const img = document.createElement("img");
  img.src = item.imagem;
  img.alt = `${item.nome} (${item.forca})`;
  img.loading = "lazy";
  img.className = "w-100 h-100 object-fit-cover";
  img.addEventListener("error", () => {
    img.remove();
    media.classList.add("d-flex", "align-items-center", "justify-content-center", "text-secondary", "small");
    media.textContent = "Sem foto";
  }, { once: true });

  media.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column";

  const topo = document.createElement("div");
  topo.className = "d-flex justify-content-between align-items-start gap-2 mb-2";

  const titulo = document.createElement("h2");
  titulo.className = "h5 card-title mb-0";
  titulo.textContent = item.nome;

  const badge = document.createElement("span");
  badge.className = "badge text-bg-dark";
  badge.textContent = item.geracao;

  const meta = document.createElement("p");
  meta.className = "small text-body-secondary mb-2";
  meta.textContent = `${item.forca} • ${item.funcao}`;

  const resumo = document.createElement("p");
  resumo.className = "card-text small mb-3";
  resumo.textContent = item.resumo;

  const rodape = document.createElement("div");
  rodape.className = "mt-auto text-end";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-sm btn-outline-primary";
  btn.textContent = "Ver ficha";
  btn.addEventListener("click", () => abrirFicha(item));

  topo.append(titulo, badge);
  rodape.appendChild(btn);
  body.append(topo, meta, resumo, rodape);
  card.append(media, body);
  col.appendChild(card);
  return col;
}

function renderizarLista() {
  const termo = termoBusca.trim().toLowerCase();
  const filtrados = cacas.filter((item) => {
    const bateGeracao = geracaoAtiva === "Todas" || item.geracao === geracaoAtiva;
    const texto = `${item.nome} ${item.forca} ${item.funcao} ${item.resumo} ${item.destaque}`.toLowerCase();
    return bateGeracao && texto.includes(termo);
  });

  elLista.innerHTML = "";
  filtrados.forEach((item) => elLista.appendChild(criarCard(item)));

  elContador.textContent = `Mostrando ${filtrados.length} de ${cacas.length} caças`;
  elVazio.classList.toggle("d-none", filtrados.length > 0);
  elLimpar.classList.toggle("d-none", geracaoAtiva === "Todas" && termo === "");
}

elBusca.addEventListener("input", (e) => {
  termoBusca = e.target.value;
  renderizarLista();
});

elLimpar.addEventListener("click", () => {
  geracaoAtiva = "Todas";
  termoBusca = "";
  elBusca.value = "";
  renderizarFiltros();
  renderizarLista();
});

renderizarFiltros();
renderizarLista();