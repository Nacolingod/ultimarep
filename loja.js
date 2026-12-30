{
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const real = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const limpo = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const ativos = PRODUTOS.filter(p => p.ativo), MAX = 20;
const avenda = p => !LOJA.demonstracao && p.preco > 0;
const link = u => /^https:\/\/([\w-]+\.)*mercadolivre\.com(\.br)?\//.test(u) ? u : "";

// ---------- carrinho (fica só no aparelho do cliente) ----------
let carrinho = {};
try { carrinho = JSON.parse(localStorage.getItem("carrinho")) || {}; } catch { }
for (const id in carrinho) if (!ativos.some(p => p.id === id && !link(p.ml) && avenda(p)) || !(Number.isInteger(carrinho[id]) && carrinho[id] > 0 && carrinho[id] <= MAX)) delete carrinho[id];
const itens = () => ativos.filter(p => carrinho[p.id]).map(p => ({ ...p, q: carrinho[p.id] }));
const soma = () => itens().reduce((s, i) => s + Math.round(i.preco * 100) * i.q, 0) / 100;
function muda(id, d) {
  const q = Math.min(MAX, (carrinho[id] || 0) + d);
  if (q > 0) carrinho[id] = q; else delete carrinho[id];
  try { localStorage.setItem("carrinho", JSON.stringify(carrinho)); } catch { }
  mostraCarrinho(); forma();
}
function mostraCarrinho() {
  const l = itens();
  $("#qtd").textContent = l.reduce((s, i) => s + i.q, 0);
  $("#total").textContent = real(soma());
  $("#pedido").hidden = !l.length;
  $("#itens").innerHTML = l.map(i => `<div class="item"><div><b>${esc(i.nome)}</b><br>${esc(i.peso)}, ${real(i.preco)}</div><span><button type="button" data-id="${esc(i.id)}" data-d="-1" aria-label="Tirar um ${esc(i.nome)}">−</button>${i.q}<button type="button" data-id="${esc(i.id)}" data-d="1" aria-label="Somar um ${esc(i.nome)}">+</button></span></div>`).join("") || "<p>Seu carrinho está vazio.</p>";
}

// ---------- vitrine ----------
const pote = p => /cáps/.test(p.peso)
  ? `<svg viewBox="0 0 120 170" aria-hidden="true"><rect x="38" y="8" width="44" height="26" rx="4" fill="#17181b"/><rect x="28" y="38" width="64" height="124" rx="12" fill="#fff"/><path d="M28 66h64v66H28z" fill="${p.cor}"/><path d="M78 38h2a12 12 0 0 1 12 12v100a12 12 0 0 1-12 12h-2z" fill="#0002"/></svg>`
  : /sachê|sache/i.test(p.nome)
  ? `<svg viewBox="0 0 120 170" aria-hidden="true"><path d="M24 20h72v130H24z" fill="${p.cor}"/><path d="M24 20h72v14H24zM24 136h72v14H24z" fill="#fff9"/><path d="M80 34h16v102H80z" fill="#0002"/></svg>`
  : `<svg viewBox="0 0 120 170" aria-hidden="true"><rect x="16" y="14" width="88" height="30" rx="5" fill="#17181b"/><rect x="12" y="46" width="96" height="116" rx="10" fill="#33363d"/><path d="M12 68h96v70H12z" fill="${p.cor}"/><path d="M90 46h8a10 10 0 0 1 10 10v96a10 10 0 0 1-10 10h-8z" fill="#0003"/><rect x="26" y="84" width="46" height="9" fill="#fff"/><rect x="26" y="100" width="30" height="6" fill="#fffb"/></svg>`;
let tipo = "Todos";
function vitrine() {
  const b = limpo($("#busca").value.trim());
  const l = ativos.filter(p => (tipo === "Todos" || p.tipo === tipo) && b.split(/\s+/).every(t => limpo(`${p.nome} ${p.peso} ${p.tipo} ${p.id}`).includes(t)));
  $("#lista").innerHTML = l.map(p => `<article><div class="img">${p.foto ? `<img src="fotos/${encodeURIComponent(p.foto)}" alt="${esc(p.nome)} ${esc(p.peso)}" loading="lazy">` : pote(p)}</div><h3>${esc(p.nome)}</h3><small>${esc(p.peso)}${p.anvisa ? `<br>Anvisa ${esc(p.anvisa)}` : ""}</small>${avenda(p) ? `<div class="preco">${real(p.preco)}</div>` : ""}${!avenda(p) ? `<p class="breve">Em breve</p>` : link(p.ml) ? `<a class="bt" href="${esc(link(p.ml))}" target="_blank" rel="noopener">Comprar no Mercado Livre</a>` : `<button type="button" data-add="${esc(p.id)}">Adicionar</button>`}</article>`).join("");
  $("#vazio").hidden = !!l.length;
}
const botoes = () => $("#tipos").innerHTML = ["Todos", ...new Set(ativos.map(p => p.tipo))].map(t => `<button type="button" aria-pressed="${t === tipo}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
$("#tipos").onclick = e => { const b = e.target.closest("[data-t]"); if (b) { tipo = b.dataset.t; botoes(); vitrine(); } };
$("#busca").oninput = vitrine;
$("#lista").onclick = e => { const b = e.target.closest("[data-add]"); if (b) { muda(b.dataset.add, 1); b.textContent = "Adicionado"; setTimeout(() => b.textContent = "Adicionar", 1200); } };
$("#itens").onclick = e => { const b = e.target.closest("[data-d]"); if (b) muda(b.dataset.id, +b.dataset.d); };
$("#abrir").onclick = () => $("#carrinho").showModal();
$("#fechar").onclick = () => $("#carrinho").close();

// ---------- pedido ----------
const temZap = /^55\d{10,11}$/.test(LOJA.whatsapp), zap = t => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(t)}`;
const via = () => $("[name=via]:checked").value, val = s => $(s).value.trim();
function forma() {
  const s = via() === "site";
  $("#soSite").hidden = !s;
  for (const i of ["#end", "#cid", "#mail"]) $(i).required = s;
  $("#vfrete").textContent = real(LOJA.frete || 0); $("#vtotal").textContent = real(soma() + (LOJA.frete || 0));
  $("#enviar").textContent = s ? "Ir para o pagamento" : "Enviar pedido pelo WhatsApp"; $("#msg").textContent = "";
}
const linhas = () => itens().map(i => `${i.q}x ${i.nome} ${i.peso} (${i.id}): ${real(i.preco * i.q)}`);
$("#pedido").onchange = forma;
$("#pedido").onsubmit = async e => {
  e.preventDefault();
  const aviso = t => $("#msg").textContent = t;
  if (LOJA.demonstracao) return aviso("A loja ainda está em montagem e não recebe pedidos.");
  if (via() === "zap") {
    if (!temZap) return aviso("O WhatsApp da loja ainda não foi configurado.");
    return window.open(zap([`Olá! Quero fazer um pedido na ${LOJA.nome}:`, "", ...linhas(), "", `Total sem frete: ${real(soma())}`, `Nome: ${val("#nome")}`, `CEP: ${val("#cep")}`].join("\n")), "_blank", "noopener");
  }
  $("#enviar").disabled = true; aviso("Abrindo o pagamento...");
  try {
    const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ itens: itens().map(i => ({ id: i.id, q: i.q })), nome: val("#nome"), email: val("#mail"), cep: val("#cep"), endereco: val("#end"), cidade: val("#cid") }) });
    const d = await r.json();
    if (!r.ok || !/^https:\/\/([\w-]+\.)*mercadopago\.com(\.br)?\//.test(d.url)) throw 0;
    try { sessionStorage.setItem("pedido", [`Pedido ${d.pedido} na ${LOJA.nome}, pago pelo site:`, "", ...linhas(), `Frete: ${real(LOJA.frete)}`, `Entrega: ${val("#nome")}, ${val("#end")}, ${val("#cid")}, CEP ${val("#cep")}`].join("\n")); } catch { }
    location.href = d.url;
  } catch { aviso("Não foi possível abrir o pagamento. Tente de novo ou peça pelo WhatsApp."); $("#enviar").disabled = false; }
};
if (!LOJA.pagamentoNoSite && !LOJA.demonstracao || typeof LOJA.frete !== "number") $("[value=site]").closest("label").hidden = true;
const volta = new URLSearchParams(location.search).get("pagamento");
if (volta) {
  let p = ""; try { p = sessionStorage.getItem("pedido") || ""; } catch { }
  $("#volta").hidden = false;
  $("#volta").textContent = volta === "falhou" ? "O pagamento não foi concluído. Seu carrinho continua salvo. " : "Obrigado! Assim que o Mercado Pago confirmar o pagamento, preparamos o envio. ";
  if (volta === "ok") { carrinho = {}; try { localStorage.removeItem("carrinho"); } catch { } }
  if (temZap) { const a = document.createElement("a"); a.href = zap(p || `Olá! Quero falar sobre um pedido na ${LOJA.nome}.`); a.target = "_blank"; a.rel = "noopener"; a.textContent = "Acompanhar pelo WhatsApp"; $("#volta").append(a); }
}

// ---------- textos da loja ----------
document.title = `${LOJA.nome} suplementos`; $(".marca").textContent = LOJA.nome;
$("#zap").parentNode.hidden = !temZap; if (temZap) $("#zap").href = zap(`Olá! Vim pelo site da ${LOJA.nome}.`);
$("#aviso").hidden = !LOJA.demonstracao; $("#abrir").hidden = LOJA.demonstracao;
$("#prazo").textContent = LOJA.prazoPostagem ? `Postamos em até ${LOJA.prazoPostagem} após a confirmação do pagamento. O prazo de entrega depende do seu CEP e é informado antes de você pagar.` : "O prazo é informado junto com o frete, antes de você pagar.";
$("#dados").textContent = [LOJA.nome, LOJA.responsavel, LOJA.documento, LOJA.endereco, LOJA.email].filter(Boolean).join(" · ");
$("#anilhas").innerHTML = [[90,470,"#d3202b","#f04a52"],[176,470,"#1f56b5","#4a80dd"],[262,400,"#f2b80c","#ffd95a"],[340,310,"#24824a","#45ad6d"],[408,220,"#f4f5f7","#fff"]].map(([x,h,c,l]) => `<g><rect x="${x + 12}" y="${268 - h / 2}" width="66" height="${h}" rx="16" fill="#0003"/><rect x="${x}" y="${260 - h / 2}" width="70" height="${h}" rx="16" fill="${c}" stroke="#17181b" stroke-width="4"/><rect x="${x + 9}" y="${276 - h / 2}" width="10" height="${h - 32}" rx="5" fill="${l}"/></g>`).join("") + '<rect x="484" y="216" width="34" height="88" rx="6" fill="#17181b"/><rect x="492" y="198" width="12" height="24" fill="#17181b"/>';
botoes(); vitrine(); mostraCarrinho(); forma();
}
