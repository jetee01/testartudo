"use client";

import { useEffect, useMemo, useState } from "react";

const CHANNEL_URL = "https://www.twitch.tv/ivachuk";

const commands = [
  { name: "!abraco", category: "Interação" },
  { name: "!peteco", category: "Interação" },
  { name: "!apostar", category: "Jogos e sorteios" },
  { name: "!bonk", category: "Interação" },
  { name: "!chatstats", category: "Canal e informações" },
  { name: "!clip", category: "Canal e informações" },
  { name: "!comandos", category: "Canal e informações" },
  { name: "!competicao", category: "Jogos e sorteios" },
  { name: "!corno", category: "Interação" },
  { name: "!discord", category: "Redes e comunidade" },
  { name: "!doar", category: "Redes e comunidade" },
  { name: "!duo", category: "Jogos e sorteios" },
  { name: "!elolol", category: "Jogos e sorteios" },
  { name: "!elovava", category: "Jogos e sorteios" },
  { name: "!emotes", category: "Canal e informações" },
  { name: "!exitlag", category: "Redes e comunidade" },
  { name: "!followage", category: "Canal e informações" },
  { name: "!gado", category: "Interação" },
  { name: "!genshin", category: "Jogos e sorteios" },
  { name: "!idadedaconta", category: "Canal e informações" },
  { name: "!leaderboard", category: "Jogos e sorteios" },
  { name: "!leitada", category: "Interação" },
  { name: "!lindo", category: "Interação" },
  { name: "!loja", category: "Jogos e sorteios" },
  { name: "!lurk", category: "Interação" },
  { name: "!mentira", category: "Interação" },
  { name: "!mira", category: "Setup e jogos" },
  { name: "!mortes", category: "Interação" },
  { name: "!mouse", category: "Setup e jogos" },
  { name: "!musica", category: "Música" },
  { name: "!musicaerrada", category: "Música" },
  { name: "!pat", category: "Interação" },
  { name: "!pc", category: "Setup e jogos" },
  { name: "!penis", category: "Interação" },
  { name: "!pix", category: "Redes e comunidade" },
  { name: "!pontos", category: "Jogos e sorteios" },
  { name: "!proxima", category: "Música" },
  { name: "!qi", category: "Interação" },
  { name: "!quando", category: "Música" },
  { name: "!quote", category: "Canal e informações" },
  { name: "!resgatar", category: "Jogos e sorteios" },
  { name: "!sociais", category: "Redes e comunidade" },
  { name: "!solicitarmúsica", category: "Música" },
  { name: "!sorteio", category: "Jogos e sorteios" },
  { name: "!ticket", category: "Jogos e sorteios" },
  { name: "!tiktok", category: "Redes e comunidade" },
  { name: "!tinder", category: "Interação" },
  { name: "!top", category: "Jogos e sorteios" },
  { name: "!troll", category: "Interação" },
  { name: "!twitter", category: "Redes e comunidade" },
  { name: "!uptime", category: "Canal e informações" },
  { name: "!vanish", category: "Interação" },
  { name: "!volume", category: "Música" },
  { name: "!voteskip", category: "Música" },
  { name: "!watchtime", category: "Canal e informações" },
].map((command) => ({ ...command, permission: "Everyone" }));

const categories = [
  "Todas",
  ...new Set(commands.map((command) => command.category)),
];

const styles = String.raw`:root {
  color-scheme: dark;
  --bg: #0b0b0e;
  --surface: #17171d;
  --surface-2: #22222b;
  --line: #ffffff16;
  --text: #f7f5fa;
  --muted: #aaa6b5;
  --accent: #9147ff;
  --accent-light: #c69bff;
  --green: #39e6a3;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  margin: 0;
  background:
    radial-gradient(ellipse at 50% -20%, #48217a88, transparent 48%),
    radial-gradient(ellipse at 100% 55%, #25153b55, transparent 35%),
    var(--bg);
  color: var(--text);
  font:
    16px/1.5 Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
}

a {
  color: inherit;
}

button,
input,
select {
  font: inherit;
}

.wrap {
  width: min(1160px, calc(100% - 48px));
  margin-inline: auto;
}

.topbar {
  position: sticky;
  z-index: 20;
  top: 0;
  display: flex;
  height: 74px;
  align-items: center;
  border-bottom: 1px solid #ffffff10;
  background: #0b0b0edb;
  backdrop-filter: blur(12px);
}

.topbar-inner {
  display: flex;
  align-items: center;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  font-weight: 800;
  letter-spacing: -0.03em;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 35px;
  height: 35px;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(145deg, #a66bff, #6731c6);
  box-shadow: 0 5px 22px #9147ff55;
  color: #fff;
  font-size: 19px;
}

.brand-name {
  font-size: 18px;
}

.brand-name span,
.footer a {
  color: var(--accent-light);
}

.nav {
  display: flex;
  gap: 22px;
  margin-left: auto;
  color: var(--muted);
  font-size: 14px;
}

.nav a {
  text-decoration: none;
  transition: color 0.18s ease;
}

.nav a:hover {
  color: #fff;
}

.hero {
  padding: 82px 0 58px;
  text-align: center;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid #9147ff55;
  border-radius: 999px;
  background: #9147ff1a;
  color: #dec8ff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a76bff;
  box-shadow: 0 0 12px #a76bff99;
}

.hero h1 {
  margin: 23px 0 12px;
  font-size: clamp(42px, 7vw, 72px);
  letter-spacing: -0.055em;
  line-height: 1.04;
}

.hero h1 span,
.command-name {
  color: var(--accent-light);
}

.hero p {
  margin: 0;
  color: var(--muted);
  font-size: 18px;
}

.hero-cta {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  gap: 9px;
  margin-top: 22px;
  padding: 11px 20px;
  border: 1px solid #ffffff20;
  border-radius: 11px;
  background: linear-gradient(135deg, #a263ff, #7136d3);
  box-shadow: 0 8px 26px #9147ff35;
  font-weight: 750;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.hero-cta:hover {
  transform: translateY(-1px);
  background: linear-gradient(135deg, #b27cff, #8248e3);
}

.player-card {
  position: fixed;
  z-index: 50;
  right: 20px;
  bottom: max(20px, env(safe-area-inset-bottom));
  width: min(320px, calc(100vw - 32px));
  padding: 8px;
  border: 1px solid #a76bff55;
  border-radius: 13px;
  background: #141319f2;
  box-shadow: 0 14px 42px #000b, 0 0 24px #9147ff15;
  backdrop-filter: blur(12px);
  transition:
    width 0.2s ease,
    transform 0.2s ease;
}

.player-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 2px 3px 8px;
}

.player-title {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 750;
}

.player-title .live-dot {
  width: 7px;
  height: 7px;
  flex: none;
}

.player-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.player-action {
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: #ffffff0a;
  color: #ddd;
  font-size: 11px;
  cursor: pointer;
  text-decoration: none;
}

.player-action:hover,
.copy:hover {
  border-color: #a76bff;
  background: #9147ff22;
  color: #fff;
}

.player-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 8px;
  background: #080809;
}

.player-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.player-fallback {
  display: grid;
  height: 100%;
  place-items: center;
  padding: 12px;
  color: var(--muted);
  font-size: 11px;
  text-align: center;
}

.player-fallback strong {
  display: block;
  margin-bottom: 4px;
  color: #fff;
  font-size: 14px;
}

.player-fallback a {
  color: var(--accent-light);
}

.player-card.is-minimized {
  width: auto;
  min-width: 0;
  padding: 7px 9px;
  border-radius: 999px;
}

.player-card.is-minimized .player-topline {
  padding: 0;
}

.player-card.is-minimized .player-title {
  font-size: 11px;
}

.player-card.is-minimized .player-frame {
  display: none;
}

.commands {
  padding: 48px 0 82px;
}

.commands-head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 16px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  margin: 26px 0 14px;
}

.section-heading h2 {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.03em;
}

.section-heading p {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 14px;
}

.total-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid #39e6a344;
  border-radius: 999px;
  background: #39e6a30e;
  color: #a6f5d6;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 10px #39e6a388;
}

.filter-panel {
  margin-top: 24px;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: linear-gradient(145deg, #19181f, #121216);
  box-shadow: 0 18px 48px #0003;
}

.filter-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search {
  position: relative;
  flex: 1;
}

.search input,
.status-select {
  min-height: 48px;
  border: 1px solid #ffffff19;
  border-radius: 12px;
  outline: none;
  background: #0e0e12;
  color: var(--text);
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.search input {
  width: 100%;
  padding: 12px 15px 12px 42px;
}

.search input:focus,
.status-select:focus {
  border-color: #a76bff;
  box-shadow: 0 0 0 3px #9147ff26;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 15px;
  transform: translateY(-50%);
  color: var(--muted);
  font-size: 18px;
}

.status-select {
  padding: 12px 36px 12px 13px;
  cursor: pointer;
}

.filter-label {
  margin: 16px 0 9px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.category-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 14px;
  border: 1px solid #ffffff19;
  border-radius: 999px;
  background: #ffffff06;
  color: #c7c7d0;
  font-size: 13px;
  cursor: pointer;
  transition:
    color 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease,
    transform 0.18s ease;
}

.category-chip:hover {
  transform: translateY(-1px);
  border-color: #a76bff99;
  color: #fff;
}

.category-chip[aria-pressed="true"] {
  border-color: #a76bff;
  background: #9147ff2b;
  color: #eadbff;
  box-shadow: 0 0 20px #9147ff1c;
}

.chip-count {
  color: #9696a2;
  font-size: 11px;
}

.category-chip[aria-pressed="true"] .chip-count {
  color: #dec8ff;
}

.result-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20px 2px 12px;
  color: var(--muted);
  font-size: 13px;
}

.result-row strong {
  color: var(--text);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.command-card {
  display: flex;
  min-height: 92px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 17px;
  border: 1px solid #ffffff14;
  border-radius: 15px;
  background: linear-gradient(145deg, #19191f, #141418);
  transition:
    border-color 0.15s ease,
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.command-card:hover {
  transform: translateY(-2px);
  border-color: #a76bff77;
  box-shadow: 0 12px 30px #0004, 0 0 22px #9147ff12;
}

.command-name {
  font-size: 16px;
  font-weight: 750;
}

.command-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-top: 6px;
}

.category-tag,
.permission-tag {
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.category-tag {
  border: 1px solid #9147ff30;
  background: #9147ff17;
  color: #d7bdff;
}

.permission-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid #39e6a322;
  background: #39e6a30d;
  color: #a5f2d3;
}

.permission-tag::before {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--green);
  content: "";
}

.copy {
  flex: none;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 12px;
  cursor: pointer;
  transition:
    color 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease;
}

.empty {
  grid-column: 1 / -1;
  padding: 40px 20px;
  border: 1px dashed var(--line);
  border-radius: 12px;
  color: var(--muted);
  text-align: center;
}

.tip {
  margin-top: 22px;
  padding: 16px 18px;
  border: 1px solid #9147ff38;
  border-radius: 12px;
  background: #9147ff12;
  color: #d8c6f5;
  font-size: 14px;
}

.tip strong {
  color: #fff;
}

.footer {
  padding: 24px 0;
  border-top: 1px solid #ffffff14;
  color: var(--muted);
  font-size: 13px;
}

.footer .wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
}

.footer a {
  text-decoration: none;
}

@media (max-width: 800px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero {
    padding: 68px 0 48px;
  }

  .commands {
    padding-top: 38px;
  }
}

@media (max-width: 560px) {
  .wrap {
    width: min(100% - 30px, 1160px);
  }

  .topbar {
    height: 66px;
  }

  .nav {
    gap: 12px;
    font-size: 12px;
  }

  .brand-name {
    font-size: 16px;
  }

  .hero {
    padding: 58px 0 38px;
  }

  .hero h1 {
    font-size: clamp(40px, 12vw, 58px);
  }

  .hero p {
    font-size: 15px;
  }

  .grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .commands-head,
  .section-heading {
    align-items: start;
    flex-direction: column;
  }

  .filter-top {
    align-items: stretch;
    flex-direction: column;
  }

  .status-select {
    width: 100%;
  }

  .filter-panel {
    padding: 15px;
    border-radius: 15px;
  }

  .category-list {
    gap: 7px;
  }

  .category-chip {
    padding: 7px 10px;
    font-size: 12px;
  }

  .command-card {
    min-height: 84px;
    padding: 14px;
  }

  .player-card {
    position: relative;
    inset: auto;
    width: 100%;
    max-width: none;
    margin: 0 0 24px;
    padding: 8px;
    border-radius: 13px;
  }

  .player-card.is-minimized {
    width: 100%;
    min-width: 0;
    padding: 8px;
    border-radius: 13px;
  }

  .player-card.is-minimized .player-topline {
    padding: 2px 3px 8px;
  }

  .player-card.is-minimized .player-title {
    font-size: 12px;
  }

  .player-card.is-minimized .player-frame {
    display: block;
  }

  .player-actions button {
    display: none;
  }

  .player-frame {
    aspect-ratio: 16 / 9;
  }

  .player-fallback {
    font-size: 13px;
  }

  .player-fallback strong {
    font-size: 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}`;

export default function Home() {
  const [query, setQuery] = useState("");
  const [permission, setPermission] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [copiedCommand, setCopiedCommand] = useState("");
  const [playerMinimized, setPlayerMinimized] = useState(false);
  const [host, setHost] = useState("");

  useEffect(() => {
    setHost(window.location.hostname);
  }, []);

  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");

    return commands.filter(
      (command) =>
        (!normalizedQuery ||
          command.name.toLocaleLowerCase("pt-BR").includes(normalizedQuery)) &&
        (selectedCategory === "Todas" ||
          command.category === selectedCategory) &&
        (permission === "all" || command.permission === permission),
    );
  }, [permission, query, selectedCategory]);

  async function copyCommand(command) {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(command);
      window.setTimeout(() => setCopiedCommand(""), 1400);
    } catch {
      setCopiedCommand("");
    }
  }

  const twitchPlayerUrl =
    host && host !== "localhost" && host !== "127.0.0.1"
      ? `https://player.twitch.tv/?channel=ivachuk&parent=${encodeURIComponent(host)}&autoplay=false&muted=true`
      : "";

  return (
    <>
      <style>{styles}</style>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#inicio" aria-label="Página inicial Ivachuk">
            <span className="brand-mark" aria-hidden="true">
              ✦
            </span>
            <span className="brand-name">
              IVACHUK<span>.TV</span>
            </span>
          </a>

          <nav className="nav" aria-label="Navegação principal">
            <a href="#live">Ao vivo</a>
            <a href="#comandos">Comandos</a>
            <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
              Twitch ↗
            </a>
          </nav>
        </div>
      </header>

      <main id="inicio" className="wrap">
        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot" aria-hidden="true" />
            Comunidade Ivachuk
          </div>
          <h1>
            O chat tem <span>comando.</span>
          </h1>
          <p>Encontre seu comando favorito e participe da live!</p>
          <a
            className="hero-cta"
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            ▶&nbsp; Abrir canal na Twitch
          </a>
        </section>

        <section id="live" aria-label="Player da live">
          <div
            className={`player-card${playerMinimized ? " is-minimized" : ""}`}
            id="player-card"
          >
            <div className="player-topline">
              <div className="player-title">
                <span className="live-dot" aria-hidden="true" />
                <span>IVACHUK · AO VIVO</span>
              </div>

              <div className="player-actions">
                <a
                  className="player-action"
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir ↗
                </a>
                <button
                  className="player-action"
                  type="button"
                  aria-expanded={!playerMinimized}
                  aria-label={
                    playerMinimized ? "Expandir player" : "Minimizar player"
                  }
                  onClick={() => setPlayerMinimized((value) => !value)}
                >
                  {playerMinimized ? "+" : "−"}
                </button>
              </div>
            </div>

            <div className="player-frame" id="player">
              {twitchPlayerUrl ? (
                <iframe
                  src={twitchPlayerUrl}
                  title="Player ao vivo do canal Ivachuk na Twitch"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="player-fallback">
                  <div>
                    <strong>Player pronto para hospedagem</strong>
                    Publique este site em um domínio para carregar a embed.
                    {" "}
                    <a
                      href={CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Assista diretamente na Twitch
                    </a>
                    .
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section
          id="comandos"
          className="commands"
          aria-labelledby="commands-title"
        >
          <div className="commands-head">
            <div className="section-heading">
              <div>
                <h2 id="commands-title">Explore os comandos</h2>
                <p>
                  Filtre por categoria, disponibilidade ou encontre pelo nome.
                </p>
              </div>
            </div>

            <div className="total-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{commands.length} comandos liberados</span>
            </div>
          </div>

          <div className="filter-panel">
            <div className="filter-top">
              <label className="search">
                <span className="search-icon" aria-hidden="true">
                  ⌕
                </span>
                <input
                  type="search"
                  placeholder="Buscar comando… (ex.: !discord)"
                  autoComplete="off"
                  aria-label="Buscar comando"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>

              <select
                className="status-select"
                aria-label="Filtrar por disponibilidade"
                value={permission}
                onChange={(event) => setPermission(event.target.value)}
              >
                <option value="all">Todos os status</option>
                <option value="Everyone">Liberados para todos</option>
              </select>
            </div>

            <div className="filter-label">Categorias</div>
            <div className="category-list" role="group" aria-label="Filtrar por categoria">
              {categories.map((category) => {
                const categoryCount =
                  category === "Todas"
                    ? commands.length
                    : commands.filter((command) => command.category === category)
                        .length;

                return (
                  <button
                    key={category}
                    className="category-chip"
                    type="button"
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="chip-count">{categoryCount}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="result-row">
            <span aria-live="polite">
              Exibindo <strong>{filteredCommands.length}</strong> de{" "}
              <strong>{commands.length}</strong> comandos
            </span>
            <span>
              Permissão: <strong>Everyone</strong>
            </span>
          </div>

          <div className="grid">
            {filteredCommands.length ? (
              filteredCommands.map((command) => (
                <article className="command-card" key={command.name}>
                  <div>
                    <div className="command-name">{command.name}</div>
                    <div className="command-meta">
                      <span className="category-tag">{command.category}</span>
                      <span className="permission-tag">
                        {command.permission}
                      </span>
                    </div>
                  </div>
                  <button
                    className="copy"
                    type="button"
                    aria-label={`Copiar ${command.name}`}
                    onClick={() => copyCommand(command.name)}
                  >
                    {copiedCommand === command.name ? "Copiado!" : "Copiar"}
                  </button>
                </article>
              ))
            ) : (
              <div className="empty">
                <strong>Nenhum comando encontrado</strong>
                <br />
                Tente outro termo ou escolha uma categoria diferente.
              </div>
            )}
          </div>

          <div className="tip">
            <strong>Dica:</strong> clique em “Copiar” para copiar o comando e
            depois cole no chat da Twitch.
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>Feito para a comunidade do Ivachuk 💜</span>
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            twitch.tv/ivachuk ↗
          </a>
        </div>
      </footer>
    </>
  );
}
