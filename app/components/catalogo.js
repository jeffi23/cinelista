
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import TitleActions from './title-actions';

export default function Catalogo({ titulos }) {
  const [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState('todos');
  const [status, setStatus] = useState('todos');
  const [genero, setGenero] = useState('todos');

  const generos = useMemo(() => {
    return [...new Set(titulos.map((titulo) => titulo.genero))]
      .filter(Boolean)
      .sort();
  }, [titulos]);

  const titulosFiltrados = useMemo(() => {
    return titulos.filter((titulo) => {
      const correspondeBusca = titulo.nome
        .toLowerCase()
        .includes(busca.toLowerCase());

      const correspondeTipo =
        tipo === 'todos' || titulo.tipo === tipo;

      const correspondeStatus =
        status === 'todos' ||
        (status === 'assistidos' && titulo.assistido) ||
        (status === 'pendentes' && !titulo.assistido);

      const correspondeGenero =
        genero === 'todos' || titulo.genero === genero;

      return (
        correspondeBusca &&
        correspondeTipo &&
        correspondeStatus &&
        correspondeGenero
      );
    });
  }, [titulos, busca, tipo, status, genero]);

  const assistidos = titulos.filter((titulo) => titulo.assistido).length;
  const pendentes = titulos.length - assistidos;

  return (
    <main className="premium-container">
      <header className="premium-header">
        <Link href="/" className="premium-logo">
          <span className="logo-icon">C</span>
          <span>Cine<span>Lista</span></span>
        </Link>

        <nav className="header-nav">
          <a href="#catalogo">Meu catálogo</a>
          <a href="#estatisticas">Estatísticas</a>
        </nav>

        <Link href="/titulos/novo" className="premium-add-button">
          <span>＋</span> Novo título
        </Link>
      </header>

      <section className="premium-hero">
        <div className="hero-content">
          <span className="hero-tag">
            <span className="hero-dot"></span>
            SEU UNIVERSO CINEMATOGRÁFICO
          </span>

          <h1>
            Cada história
            <br />
            merece um <span>lugar.</span>
          </h1>

          <p>
            Organize seus filmes e séries favoritos,
            acompanhe suas experiências e monte sua
            própria coleção.
          </p>

          <div className="hero-buttons">
            <a href="#catalogo" className="hero-primary-button">
              Explorar catálogo <span>→</span>
            </a>

            <Link href="/titulos/novo" className="hero-secondary-button">
              + Adicionar título
            </Link>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="hero-clapper">
            <div className="clapper-top"></div>
            <div className="clapper-body">
              <span>CL</span>
              <small>SUA PRÓXIMA HISTÓRIA</small>
              <strong>PLAY</strong>
            </div>
          </div>

          <div className="floating-star star-one">✦</div>
          <div className="floating-star star-two">✧</div>
          <div className="floating-star star-three">✦</div>
        </div>
      </section>

      <section className="premium-stats" id="estatisticas">
        <div className="premium-stat-card">
          <div className="stat-icon purple-icon">▣</div>
          <div>
            <span>Total na coleção</span>
            <strong>{titulos.length}</strong>
          </div>
          <small>TÍTULOS</small>
        </div>

        <div className="premium-stat-card">
          <div className="stat-icon green-icon">✓</div>
          <div>
            <span>Já assistidos</span>
            <strong>{assistidos}</strong>
          </div>
          <small>CONCLUÍDOS</small>
        </div>

        <div className="premium-stat-card">
          <div className="stat-icon gold-icon">◷</div>
          <div>
            <span>Na sua lista</span>
            <strong>{pendentes}</strong>
          </div>
          <small>PENDENTES</small>
        </div>
      </section>

      <section className="premium-catalog" id="catalogo">
        <div className="premium-section-heading">
          <div>
            <span className="section-eyebrow">SUA BIBLIOTECA</span>
            <h2>Minha coleção<span>.</span></h2>
            <p>Todos os seus filmes e séries em um só lugar.</p>
          </div>

          <span className="catalog-count">
            {titulosFiltrados.length} resultado(s)
          </span>
        </div>

        <div className="catalog-tools">
          <div className="premium-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Buscar filme ou série..."
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
            />
            {busca && (
              <button
                type="button"
                onClick={() => setBusca('')}
                aria-label="Limpar pesquisa"
              >
                ×
              </button>
            )}
          </div>

          <select
            className="premium-select"
            value={genero}
            onChange={(event) => setGenero(event.target.value)}
            aria-label="Filtrar por gênero"
          >
            <option value="todos">Todos os gêneros</option>
            {generos.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            className="premium-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filtrar por status"
          >
            <option value="todos">Todos os status</option>
            <option value="assistidos">Assistidos</option>
            <option value="pendentes">Não assistidos</option>
          </select>
        </div>

        <div className="premium-tabs">
          {[
            { valor: 'todos', texto: 'Todos' },
            { valor: 'filme', texto: 'Filmes' },
            { valor: 'serie', texto: 'Séries' },
          ].map((item) => (
            <button
              type="button"
              key={item.valor}
              className={tipo === item.valor ? 'premium-tab active' : 'premium-tab'}
              onClick={() => setTipo(item.valor)}
            >
              {item.texto}
            </button>
          ))}
        </div>

        {titulosFiltrados.length === 0 ? (
          <div className="premium-empty">
            <div className="empty-symbol">✧</div>
            <h3>
              {titulos.length === 0
                ? 'Sua coleção está esperando por você'
                : 'Nenhum título encontrado'}
            </h3>
            <p>
              {titulos.length === 0
                ? 'Adicione seu primeiro filme ou série e comece sua coleção.'
                : 'Experimente mudar a pesquisa ou os filtros.'}
            </p>

            {titulos.length === 0 && (
              <Link href="/titulos/novo" className="premium-add-button">
                ＋ Adicionar primeiro título
              </Link>
            )}
          </div>
        ) : (
          <div className="premium-movie-grid">
            {titulosFiltrados.map((titulo) => (
              <article className="premium-movie-card" key={titulo.id}>
                <Link
                  href={`/titulos/${titulo.id}/editar`}
                  className="poster-area"
                  aria-label={`Editar ${titulo.nome}`}
                >
                  {titulo.imagem_url ? (
                    <img
                      src={titulo.imagem_url}
                      alt={`Capa de ${titulo.nome}`}
                      className="poster-image"
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <span className="poster-symbol">✦</span>
                      <strong>{titulo.nome}</strong>
                      <small>{titulo.tipo === 'filme' ? 'FILME' : 'SÉRIE'}</small>
                    </div>
                  )}

                  <span className="poster-rating">
                    ★ {titulo.nota ?? '—'}
                  </span>

                  <span className="poster-type">
                    {titulo.tipo === 'filme' ? 'FILME' : 'SÉRIE'}
                  </span>
                </Link>

                <div className="premium-movie-info">
                  <h3>{titulo.nome}</h3>
                  <p>{titulo.genero} <span>·</span> {titulo.ano}</p>

                  <div className="movie-card-bottom">
                    <span className={titulo.assistido ? 'premium-watched' : 'premium-pending'}>
                      {titulo.assistido ? '✓ Assistido' : '◷ Pendente'}
                    </span>

                    <Link
                      href={`/titulos/${titulo.id}/editar`}
                      className="premium-edit-link"
                    >
                      Editar →
                    </Link>
                  </div>

                  <TitleActions
                    id={titulo.id}
                    assistido={titulo.assistido}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="premium-footer">
        <Link href="/" className="premium-logo">
          <span className="logo-icon">C</span>
          <span>Cine<span>Lista</span></span>
        </Link>
        <p>Seu universo de filmes e séries.</p>
        <small>Desenvolvido para Web III · 2026</small>
      </footer>
    </main>
  );
}
