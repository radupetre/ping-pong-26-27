/* Radu joacă ping-pong — builds the whole page from data/season.json and data/photos.json */
(function () {
  "use strict";

  const T = {
    ro: {
      skip: "Sari la conținut",
      title: "Radu joacă ping-pong",
      subtitle: "Joc în liga Central London, Divizia 6, pentru echipa Flick TTC 6.",
      loading: "Se încarcă…",
      cardsHeading: "Pe scurt",
      timelineHeading: "Sezonul, meci cu meci",
      nightsHeading: "Serile de meci",
      chartHeading: "Puncte de clasament",
      tableHeading: "Clasamentul Diviziei 6",
      linksHeading: "Pe site-ul ligii",
      close: "Închide",
      potmTitle: "Jucătorul meciului",
      potmInfo: "După fiecare meci se alege „Jucătorul meciului”: cel mai bun jucător al serii. Radu a primit premiul de {n} ori în cele {nights} seri în care a jucat.",
      potmInfoBtn: "Ce înseamnă „Jucătorul meciului”?",
      streakBig: "Neînvins de {n} meciuri",
      streakSub: "victorii la rând",
      straightLabel: "{n} victorii fără set pierdut",
      straightSub: "din {w} victorii",
      potmLabel: "Jucătorul meciului",
      potmLine: "Jucătorul meciului de {n} ori",
      rankLine: "Locul {pos} în clasamentul ligii",
      potmSub: "în {nights} seri jucate",
      teamLabel: "Locul {pos} în Divizia 6",
      teamUnbeaten: "neînvinși ({w} victorii, {d} egal)",
      teamRecord: "{w} victorii, {d} egal, {l} înfrângeri",
      rankLabel: "Locul în clasamentul ligii",
      rankSub: "↑ {n} locuri (de la {prev})",
      rankSubDown: "↓ {n} locuri (de la {prev})",
      recordLabel: "Meciuri câștigate",
      recordSub: "din {p} jucate",
      home: "Acasă", away: "În deplasare",
      res: { W: "W", D: "D", L: "L" },
      resLong: { W: "Victorie", D: "Egal", L: "Înfrângere" },
      reserve: "rezervă",
      reserveLong: "Radu a fost rezervă în această seară.",
      next: "Următorul",
      rematch: "Revanșa!",
      legendWin: "Radu a câștigat",
      legendLoss: "Radu a pierdut",
      legendStreak: "în seria actuală",
      legendPotm: "jucătorul meciului",
      legendPhoto: "atinge poza ca s-o mărești",
      vs: "cu {o}",
      teamResult: "Echipa: {r} {s}",
      potmIs: "Jucătorul meciului: {p}",
      raduGames: "Meciurile lui Radu",
      matchCard: "Foaia de meci",
      photoOf: "Vezi poza: {c}",
      raduDots: "Radu: {w} victorii, {l} înfrângeri",
      chartSub: "Câte puncte a câștigat Radu în fiecare seară. Total în sezon: {t}.",
      chartAria: "Grafic: punctele de clasament ale lui Radu cresc de la 0 la {t} în {n} seri.",
      start: "Start",
      thPos: "Loc", thTeam: "Echipa", thP: "J", thW: "W", thD: "D", thL: "L", thPts: "Pct",
      thPAbbr: "Jucate", thWAbbr: "Victorii", thDAbbr: "Egaluri", thLAbbr: "Înfrângeri", thPtsAbbr: "Puncte",
      linkMe: "Rezultatele mele", linkH2H: "Meci cu meci (puncte)", linkRank: "Profilul de clasament",
      linkTeam: "Echipa Flick TTC 6", linkTables: "Tabelul diviziilor", linkRanking: "Clasamentul ligii",
      updated: "Actualizat: {d} · Datele vin de pe tabletennis365.com",
      nextOn: "{d}, ora {t}",
      won: "câștigat", lost: "pierdut"
    },
    en: {
      skip: "Skip to content",
      title: "Radu plays ping-pong",
      subtitle: "I play in the Central London league, Division 6, for Flick TTC 6.",
      loading: "Loading…",
      cardsHeading: "At a glance",
      timelineHeading: "The season, match by match",
      nightsHeading: "Match nights",
      chartHeading: "Ranking points",
      tableHeading: "Division 6 table",
      linksHeading: "On the league website",
      close: "Close",
      potmTitle: "Player of the Match",
      potmInfo: "After each match a “Player of the Match” is chosen: the best player of the evening. Radu has won it {n} times in the {nights} evenings he played.",
      potmInfoBtn: "What does “Player of the Match” mean?",
      streakBig: "Unbeaten in {n} matches",
      streakSub: "wins in a row",
      straightLabel: "{n} wins without dropping a set",
      straightSub: "out of {w} wins",
      potmLabel: "Player of the Match",
      potmLine: "Player of the Match {n} times",
      rankLine: "No. {pos} in the league ranking",
      potmSub: "in {nights} evenings played",
      teamLabel: "{ord} in Division 6",
      teamUnbeaten: "unbeaten ({w} wins, {d} draw)",
      teamRecord: "{w} wins, {d} draws, {l} losses",
      rankLabel: "League ranking position",
      rankSub: "↑ {n} places (from {prev})",
      rankSubDown: "↓ {n} places (from {prev})",
      recordLabel: "Matches won",
      recordSub: "out of {p} played",
      home: "Home", away: "Away",
      res: { W: "W", D: "D", L: "L" },
      resLong: { W: "Win", D: "Draw", L: "Loss" },
      reserve: "reserve",
      reserveLong: "Radu was a reserve this evening.",
      next: "Next",
      rematch: "Rematch!",
      legendWin: "Radu won",
      legendLoss: "Radu lost",
      legendStreak: "in the current streak",
      legendPotm: "Player of the Match",
      legendPhoto: "tap a photo to enlarge it",
      vs: "vs {o}",
      teamResult: "Team: {r} {s}",
      potmIs: "Player of the Match: {p}",
      raduGames: "Radu's matches",
      matchCard: "Match card",
      photoOf: "View photo: {c}",
      raduDots: "Radu: {w} wins, {l} losses",
      chartSub: "Points Radu earned each evening. Season total: {t}.",
      chartAria: "Chart: Radu's ranking points rise from 0 to {t} over {n} evenings.",
      start: "Start",
      thPos: "Pos", thTeam: "Team", thP: "P", thW: "W", thD: "D", thL: "L", thPts: "Pts",
      thPAbbr: "Played", thWAbbr: "Won", thDAbbr: "Drawn", thLAbbr: "Lost", thPtsAbbr: "Points",
      linkMe: "My results", linkH2H: "Match by match (points)", linkRank: "Ranking profile",
      linkTeam: "Flick TTC 6 team", linkTables: "Division tables", linkRanking: "League ranking",
      updated: "Updated: {d} · Data from tabletennis365.com",
      nextOn: "{d}, {t}",
      won: "won", lost: "lost"
    }
  };

  // English is kept in the code but switched off for now. Set SHOW_EN = true to bring back the RO/EN switch.
  const SHOW_EN = false;
  let lang = "ro";
  if (SHOW_EN) { try { lang = localStorage.getItem("lang") === "en" ? "en" : "ro"; } catch (e) { /* storage unavailable */ } }
  else { const sw = document.querySelector(".lang"); if (sw) sw.hidden = true; }

  let DATA = null, PHOTOS = [], selected = null;

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (key, vars) => {
    let s = T[lang][key];
    if (s === undefined) s = T.ro[key] || key;
    if (vars) Object.keys(vars).forEach(k => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  };
  const locale = () => (lang === "ro" ? "ro-RO" : "en-GB");
  const fmtDate = (iso, opts) => new Intl.DateTimeFormat(locale(), opts || { day: "numeric", month: "short" }).format(new Date(iso + (iso.length === 10 ? "T12:00" : "")));
  const ordinal = n => n + ({ 1: "st", 2: "nd", 3: "rd" }[(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || "th");
  const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n);
  const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.6l2.75 5.72 6.25.86-4.55 4.36 1.12 6.2L12 16.77l-5.57 2.97 1.12-6.2L3 9.18l6.25-.86z"/></svg>';
  const parseSets = s => s.trim().split(/\s+/).map(x => x.split("-").map(Number));

  /* ---------- statistics ---------- */
  function stats() {
    const d = DATA;
    const played = d.nights.filter(n => n.games.length);
    const games = [];
    played.forEach(n => n.games.forEach(g => games.push(Object.assign({ night: n }, g))));
    let streak = 0;
    for (let i = games.length - 1; i >= 0 && games[i].result === "W"; i--) streak++;
    const streakSet = new Set(games.slice(games.length - streak));
    const wins = games.filter(g => g.result === "W");
    const straight = wins.filter(g => parseSets(g.sets).every(([a, b]) => a > b)).length;
    const potm = d.nights.filter(n => n.potm === d.player.name).length;
    const total = games.reduce((s, g) => s + (g.points || 0), 0);
    const teamRow = d.table.find(r => r.team === d.player.team) || {};
    return { played, games, streak, streakSet, wins: wins.length, straight, potm, total, teamRow };
  }

  /* ---------- rendering ---------- */
  function renderStatic() {
    document.documentElement.lang = lang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (k === "potmInfo") return;
      el.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))));
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  function renderCards(S) {
    const r = DATA.ranking, tr = S.teamRow;
    const moved = r.previousPosition - r.position;
    const teamSub = tr.l === 0 ? t("teamUnbeaten", { w: tr.w, d: tr.d }) : t("teamRecord", { w: tr.w, d: tr.d, l: tr.l });
    const big = (key, vars, numKey) => esc(t(key, vars)).replace(String(vars[numKey]), `<span class="num">${vars[numKey]}</span>`);
    $("#cards").innerHTML = `
      <div class="card hero"><span class="line">${big("streakBig", { n: S.streak }, "n")}</span><span class="streak-dots" aria-hidden="true">${'<span class="dot W streak"></span>'.repeat(S.streak)}</span></div>
      <div class="card"><span class="line">${big("straightLabel", { n: S.straight }, "n")}</span><span class="sub">${esc(t("straightSub", { w: S.wins }))}</span></div>
      <div class="card"><button type="button" class="info-btn" id="potm-info" aria-label="${esc(t("potmInfoBtn"))}">i</button>
        <span class="line">${big("potmLine", { n: S.potm }, "n")} ${STAR}</span><span class="sub">${esc(t("potmSub", { nights: S.played.length }))}</span></div>
      <div class="card"><span class="line">${lang === "en" ? esc(t("teamLabel", { ord: ordinal(tr.pos) })).replace(ordinal(tr.pos), `<span class="num">${ordinal(tr.pos)}</span>`) : big("teamLabel", { pos: tr.pos }, "pos")}</span><span class="sub">${esc(teamSub)}</span></div>
      <div class="card"><span class="line">${big("rankLine", { pos: r.position }, "pos")}</span><span class="sub ${moved >= 0 ? "up" : ""}">${esc(t(moved >= 0 ? "rankSub" : "rankSubDown", { n: Math.abs(moved), prev: r.previousPosition }))}</span></div>`;
    $("#potm-info").addEventListener("click", () => {
      $("#info-dialog p").textContent = t("potmInfo", { n: S.potm, nights: S.played.length });
      $("#info-dialog").showModal();
    });
  }

  function renderLegend() {
    $("#legend").innerHTML = `
      <li><span class="dot W" aria-hidden="true"></span>${esc(t("legendWin"))}</li>
      <li><span class="dot L" aria-hidden="true"></span>${esc(t("legendLoss"))}</li>
      <li><span class="dot W streak" aria-hidden="true"></span>${esc(t("legendStreak"))}</li>
      <li>${STAR}${esc(t("legendPotm"))}</li>
      <li>📷 ${esc(t("legendPhoto"))}</li>`;
  }

  const photoFor = date => PHOTOS.find(p => p.date === date);

  function renderTimeline(S) {
    const lostTo = new Set();
    DATA.nights.forEach(n => { if (n.games.some(g => g.result === "L")) lostTo.add(n.opponent); });
    const items = DATA.nights.map((n, i) => {
      const ph = photoFor(n.date);
      const w = n.games.filter(g => g.result === "W").length, l = n.games.length - w;
      const dots = n.games.length
        ? n.games.map(g => `<span class="dot ${g.result}${S.streakSet.has(S.games.find(x => x.night === n && x.opponent === g.opponent)) ? " streak" : ""}" aria-hidden="true"></span>`).join("") +
          `<span class="visually-hidden">${esc(t("raduDots", { w, l }))}</span>`
        : `<span class="reserve">${esc(t("reserve"))}</span>`;
      const star = n.potm === DATA.player.name ? `${STAR}<span class="visually-hidden"> ${esc(t("legendPotm"))}</span>` : "";
      const thumb = ph ? `<button type="button" class="thumb" data-photo="${esc(n.date)}" aria-label="${esc(t("photoOf", { c: ph[lang] || ph.ro }))}"><img src="${esc(ph.thumb || ph.image)}" alt=""></button>` : "";
      return `<li class="stop${ph ? " has-thumb" : ""}">${thumb}
        <button type="button" class="stop-btn" data-i="${i}" aria-pressed="${selected === i}">
          <span class="date">${esc(fmtDate(n.date))}</span>
          <span class="opp">${esc(t("vs", { o: n.opponent }))}</span>
          <span class="pill ${n.result}"><span class="visually-hidden">${esc(t("resLong")[n.result])} </span><span aria-hidden="true">${t("res")[n.result]}</span> ${esc(n.score.replace("-", "–"))}</span>
          <span class="ha">${esc(n.homeAway === "H" ? t("home") : t("away"))}</span>
          <span class="radu-row">${dots}${star}</span>
        </button></li>`;
    });
    const nx = DATA.next;
    if (nx) {
      const [dPart, tPart] = nx.date.split("T");
      items.push(`<li class="stop next"><div class="stop-btn">
        <span class="tag">${esc(t("next"))}</span>
        <span class="date">${esc(fmtDate(dPart))}</span>
        <span class="opp">${esc(t("vs", { o: nx.opponent }))}</span>
        <span class="ha">${esc(nx.homeAway === "H" ? t("home") : t("away"))}${tPart ? " · " + esc(tPart) : ""}</span>
        ${lostTo.has(nx.opponent) ? `<span class="tag">${esc(t("rematch"))}</span>` : ""}
      </div></li>`);
    }
    $("#timeline").innerHTML = items.join("");
    $("#timeline").querySelectorAll(".stop-btn[data-i]").forEach(b => b.addEventListener("click", () => {
      selected = Number(b.dataset.i);
      $("#timeline").querySelectorAll(".stop-btn[data-i]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      const d = document.getElementById("night-" + DATA.nights[selected].date);
      if (d) { d.open = true; d.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); d.querySelector("summary").focus({ preventScroll: true }); }
    }));
    $("#timeline").querySelectorAll(".thumb").forEach(b => b.addEventListener("click", () => openPhoto(b.dataset.photo)));
    const sc = $(".timeline-scroller"), cur = $("#timeline .stop-btn[aria-pressed=true]");
    if (sc && cur) { const li = cur.parentElement; sc.scrollLeft = Math.max(0, li.offsetLeft + li.offsetWidth + 140 - sc.clientWidth); }
  }

  function nightBody(n) {
    const ph = photoFor(n.date);
    const meta = [
      n.homeAway === "H" ? `${t("home")}${DATA.homeVenue ? " · " + DATA.homeVenue : ""}` : t("away"),
      t("teamResult", { r: t("resLong")[n.result], s: n.score.replace("-", "–") }),
      n.potm ? t("potmIs", { p: n.potm === DATA.player.name ? "Radu" : n.potm }) : ""
    ].filter(Boolean).map(esc).join(" · ");
    const card = n.matchId ? ` · <a href="${DATA.source}/Results/MatchCard?matchId=${n.matchId}" target="_blank" rel="noopener">${esc(t("matchCard"))} ↗</a>` : "";
    const games = n.games.length
      ? `<ul class="games" aria-label="${esc(t("raduGames"))}">${n.games.map(g => {
          const sets = parseSets(g.sets).map(([a, b]) => `<span class="set ${a > b ? "won" : "lost"}">${a}–${b}</span>`).join("");
          const pts = g.points || 0;
          return `<li class="game ${g.result}"><span class="res pill ${g.result}"><span aria-hidden="true">${t("res")[g.result]}</span><span class="visually-hidden">${esc(g.result === "W" ? t("won") : t("lost"))}</span></span>
            <span class="who">${esc(g.opponent)}</span><span class="sets">${sets}</span>
            <span class="pts ${pts > 0 ? "pos" : pts < 0 ? "neg" : ""}">${signed(pts)}</span></li>`;
        }).join("")}</ul>`
      : `<p class="muted reserve-note">${esc(t("reserveLong"))}</p>`;
    const photo = ph ? `<button type="button" class="detail-photo" data-photo="${esc(n.date)}" aria-label="${esc(t("photoOf", { c: ph[lang] || ph.ro }))}"><img src="${esc(ph.thumb || ph.image)}" alt=""></button>` : "";
    return `<div class="night-body${ph ? " has-photo" : ""}"><div><p class="detail-meta">${meta}${card}</p>${games}</div>${photo}</div>`;
  }

  function renderNights() {
    const openNow = new Set([...document.querySelectorAll("#nights details[open]")].map(d => d.id));
    const first = !document.querySelector("#nights details");
    const list = DATA.nights.map((n, i) => ({ n, i })).reverse();
    $("#nights").innerHTML = list.map(({ n, i }) => {
      const id = "night-" + n.date;
      const isOpen = first ? (i === selected || !!photoFor(n.date)) : openNow.has(id);
      const w = n.games.filter(g => g.result === "W").length, l = n.games.length - w;
      const mine = n.games.length ? `<span class="mini">${n.games.map(g => `<span class="dot ${g.result}" aria-hidden="true"></span>`).join("")}<span class="visually-hidden">${esc(t("raduDots", { w, l }))}</span></span>` : `<span class="reserve">${esc(t("reserve"))}</span>`;
      const star = n.potm === DATA.player.name ? `${STAR}<span class="visually-hidden"> ${esc(t("legendPotm"))}</span>` : "";
      const cam = photoFor(n.date) ? `<span class="cam" aria-hidden="true">📷</span>` : "";
      return `<details class="night" id="${id}"${isOpen ? " open" : ""}>
        <summary><span class="s-date">${esc(fmtDate(n.date, { weekday: "short", day: "numeric", month: "short" }))}</span>
          <span class="s-opp">${esc(n.opponent)} <span class="s-ha">· ${esc(n.homeAway === "H" ? t("home") : t("away"))}</span></span>
          <span class="s-res"><span class="pill ${n.result}"><span class="visually-hidden">${esc(t("resLong")[n.result])} </span><span aria-hidden="true">${t("res")[n.result]}</span> ${esc(n.score.replace("-", "–"))}</span>${mine}${star}${cam}</span>
        </summary>${nightBody(n)}</details>`;
    }).join("");
    $("#nights").querySelectorAll(".detail-photo").forEach(b => b.addEventListener("click", () => openPhoto(b.dataset.photo)));
  }

  function openPhoto(date) {
    const ph = photoFor(date);
    if (!ph) return;
    const cap = ph[lang] || ph.ro;
    $("#photo-img").src = ph.image;
    $("#photo-img").alt = cap;
    $("#photo-cap").textContent = `${fmtDate(date, { day: "numeric", month: "long", year: "numeric" })} · ${cap}`;
    $("#photo-dialog").showModal();
  }

  function renderChart(S) {
    const pts = [{ label: t("start"), v: 0 }];
    let run = 0;
    S.played.forEach(n => { const g = n.games.reduce((s, x) => s + (x.points || 0), 0); run += g; pts.push({ label: fmtDate(n.date), v: run, gain: g }); });
    $("#chart-sub").textContent = t("chartSub", { t: signed(S.total) });
    const W = Math.max(300, Math.round($("#chart").clientWidth || 600)), H = W < 500 ? 230 : Math.round(W * 0.68), L = 22, R = 30, Tp = 34, B = 36;
    const max = Math.max(10, ...pts.map(p => p.v)), min = Math.min(0, ...pts.map(p => p.v));
    const x = i => L + (i * (W - L - R)) / (pts.length - 1);
    const y = v => Tp + ((max - v) * (H - Tp - B)) / (max - min || 1);
    const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
    const area = `${line} L${x(pts.length - 1)},${y(min)} L${x(0)},${y(min)} Z`;
    $("#chart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t("chartAria", { t: signed(S.total), n: S.played.length }))}">
      <line class="chart-axis" x1="${L}" x2="${W - R}" y1="${y(min)}" y2="${y(min)}"/>
      <path class="chart-area" d="${area}"/>
      <path class="chart-line" d="${line}"/>
      ${pts.map((p, i) => `<circle class="chart-dot" cx="${x(i)}" cy="${y(p.v)}" r="${i ? 6 : 4}"/>
        ${i ? `<text class="chart-label" x="${x(i)}" y="${y(p.v) - 14}" text-anchor="middle">${signed(p.gain)}</text>` : ""}
        <text class="chart-x" x="${x(i)}" y="${H - 10}" text-anchor="middle">${esc(p.label)}</text>`).join("")}
    </svg>`;
  }

  function renderTable() {
    const th = (k, abbr) => `<th scope="col"><abbr title="${esc(t(abbr))}">${esc(t(k))}</abbr></th>`;
    $("#table").innerHTML = `<table class="league"><caption class="visually-hidden">${esc(t("tableHeading"))}</caption>
      <thead><tr><th scope="col">${esc(t("thPos"))}</th><th scope="col" class="team">${esc(t("thTeam"))}</th>
      ${th("thP", "thPAbbr")}${th("thW", "thWAbbr")}${th("thD", "thDAbbr")}${th("thL", "thLAbbr")}${th("thPts", "thPtsAbbr")}</tr></thead>
      <tbody>${DATA.table.map(r => `<tr class="${r.team === DATA.player.team ? "us" : ""}"><td class="num">${r.pos}</td><td class="team">${esc(r.team)}</td>
        <td class="num">${r.p}</td><td class="num">${r.w}</td><td class="num">${r.d}</td><td class="num">${r.l}</td><td class="num">${r.pts}</td></tr>`).join("")}</tbody></table>`;
  }

  function renderLinks() {
    const s = DATA.source, p = DATA.player, season = encodeURIComponent(DATA.season);
    const links = [
      ["linkMe", `${s}/Results/Player?leagueName=${season}&playerName=${encodeURIComponent(p.name)}&id=${p.resultsId}`],
      ["linkH2H", `${s}/Ranking/HeadToHead?id=${p.rankingId}`],
      ["linkRank", `${s}/Ranking/Member?id=${p.rankingId}`],
      ["linkTeam", `${s}/Results/Team?leagueName=${season}&divisionName=${encodeURIComponent(p.division)}&teamName=${encodeURIComponent(p.team)}`],
      ["linkTables", `${s}/Tables?leagueName=${season}`],
      ["linkRanking", `${s}/Ranking`]
    ];
    $("#links").innerHTML = links.map(([k, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t(k))} ↗</a></li>`).join("");
    $("#updated").textContent = t("updated", { d: fmtDate(DATA.updated, { day: "numeric", month: "long", year: "numeric" }) });
  }

  function renderAll() {
    renderStatic();
    if (!DATA) return;
    const S = stats();
    renderCards(S);
    renderLegend();
    renderTimeline(S);
    renderChart(S);
    renderTable();
    renderNights();
    renderLinks();
  }

  /* ---------- events ---------- */
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
    renderAll();
  }));
  let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (DATA) renderChart(stats()); }, 150); });
  document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

  renderStatic();
  Promise.all([
    fetch("data/season.json", { cache: "no-cache" }).then(r => r.json()),
    fetch("data/photos.json", { cache: "no-cache" }).then(r => r.json()).catch(() => [])
  ]).then(([season, photos]) => {
    DATA = season; PHOTOS = Array.isArray(photos) ? photos : [];
    const lastPlayed = DATA.nights.map((n, i) => (n.games.length ? i : -1)).filter(i => i >= 0).pop();
    selected = lastPlayed !== undefined ? lastPlayed : DATA.nights.length - 1;
    $("#loading").remove();
    renderAll();
  }).catch(err => {
    $("#loading").textContent = "Nu s-au putut încărca datele / Could not load the data.";
    console.error(err);
  });
})();
