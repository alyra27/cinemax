import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Building2, Facebook, Film,
  Instagram, MonitorPlay, Moon, Play, Search, Sun, Tv, X, Youtube,
} from 'lucide-react';
import { categories, heroSlides, movies } from './data/movies.js';

gsap.registerPlugin(ScrollTrigger);

function Logo({ dark = false }) {
  return (
    <a className="brand" href="#top" aria-label="Cinemax home" style={dark ? { color: '#171a17' } : undefined}>
      <span className="brand-mark" aria-hidden="true" />
      <span>CINEMAX</span>
    </a>
  );
}

function SocialLinks({ footer = false }) {
  return (
    <div className={footer ? 'footer-socials' : 'nav-social'} aria-label="Social media">
      <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
      <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
      <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a>
    </div>
  );
}

function Header({ theme, onThemeToggle, onSearch }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <header className="site-header" id="top">
      <div className="nav-bar">
        <Logo />
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#movies">MOVIES</a>
          <a href="#movies">TV</a>
          <a href="#movies">AT HOME</a>
          <a href="#corporate">CORPORATE</a>
        </nav>
        <div className="nav-actions">
          <button className="nav-action" onClick={onSearch} aria-label="Search movies"><Search /></button>
          <button className="nav-action" onClick={onThemeToggle} aria-label={`Switch to ${nextTheme} mode`}>
            {theme === 'dark' ? <Sun /> : <Moon />}
            <span>{nextTheme === 'dark' ? 'NIGHT MODE' : 'DAY MODE'}</span>
          </button>
          <SocialLinks />
        </div>
      </div>
      <nav className="mobile-navigation" aria-label="Main navigation">
        <a href="#movies"><Film /><span>MOVIES</span></a>
        <a href="#movies"><Tv /><span>TV</span></a>
        <a href="#movies"><MonitorPlay /><span>AT HOME</span></a>
        <a href="#corporate"><Building2 /><span>CORPORATE</span></a>
      </nav>
    </header>
  );
}

function Hero({ onTrailer, onMovie }) {
  const [slide, setSlide] = useState(0);
  const [changing, setChanging] = useState(false);
  const active = heroSlides[slide];
  const film = movies.find((movie) => movie.id === active.filmId);
  const timer = useRef(null);

  const changeSlide = useCallback((next) => {
    setChanging(true);
    window.clearTimeout(timer.current);
    setSlide((next + heroSlides.length) % heroSlides.length);
    timer.current = window.setTimeout(() => setChanging(false), 350);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <section className={`hero${changing ? ' is-changing' : ''}`} style={{ '--hero-image': `url("${active.image}")` }} aria-label="Featured movies">
      <div className="hero-inner">
        <div className="hero-stats" aria-label="Studio awards">
          <div className="stat-item"><div className="stat-number">30</div><div className="stat-label">Academy Awards</div></div>
          <div className="stat-item"><div className="stat-number">122</div><div className="stat-label">Academy Award<br />Nominations</div></div>
        </div>
        <div className="hero-copy">
          <div className="eyebrow">A world of stories</div>
          <h1>{active.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h1>
          <p className="hero-description">{active.description}</p>
        </div>
        <div className="hero-feature">
          <div className="feature-card">
            <img className="feature-poster" src={film.poster} alt={`${film.title} movie poster`} />
            <div className="feature-meta">
              <div className="feature-tag">Featured film</div>
              <h2 className="feature-title">{film.title}</h2>
              <div className="feature-subtitle">{film.year} &nbsp;·&nbsp; {film.genre.split(' · ')[0]}</div>
            </div>
          </div>
          <div className="hero-actions">
            <button className="play-button" onClick={() => onTrailer(film)} aria-label={`Watch ${film.title} trailer`}><Play /></button>
            <button className="watch-label" onClick={() => onTrailer(film)} style={{ border: 0, background: 'none', cursor: 'pointer' }}>WATCH TRAILER</button>
            <span className="movie-duration">{film.duration}</span>
          </div>
          <button className="feature-tag" onClick={() => onMovie(film)} style={{ border: 0, background: 'none', padding: '12px 0 0', cursor: 'pointer' }}>EXPLORE FILM <ArrowUpRight size={12} /></button>
        </div>
      </div>
      <div className="hero-index">CINEMAX ORIGINALS &nbsp; / &nbsp; 0{slide + 1}</div>
      <div className="hero-indicators" aria-label="Choose featured movie">
        {heroSlides.map((item, index) => <button key={item.filmId} className={`hero-indicator${index === slide ? ' active' : ''}`} aria-label={`Show featured slide ${index + 1}`} aria-pressed={index === slide} onClick={() => changeSlide(index)} />)}
      </div>
      <div className="hero-controls">
        <span className="slide-count"><strong>0{slide + 1}</strong> / 0{heroSlides.length}</span>
        <button className="hero-arrow" onClick={() => changeSlide(slide - 1)} aria-label="Previous featured movie"><ArrowLeft /></button>
        <button className="hero-arrow" onClick={() => changeSlide(slide + 1)} aria-label="Next featured movie"><ArrowRight /></button>
      </div>
    </section>
  );
}

function MovieCard({ movie, onClick }) {
  return (
    <article className="movie-card" tabIndex="0" role="button" aria-label={`View details for ${movie.title}`} onClick={() => onClick(movie)} onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onClick(movie); }
    }}>
      <div className="poster-wrap">
        <img className="movie-poster" src={movie.poster} alt={`${movie.title} (${movie.year}) official movie poster`} loading="lazy" />
        <span className="poster-badge">{movie.status}</span>
        <span className="poster-open">VIEW FILM <ArrowUpRight /></span>
      </div>
      <h3 className="movie-title">{movie.title}</h3>
      <div className="movie-meta"><span>{movie.year}</span><span className="movie-status">{movie.genre.split(' · ')[0]}</span></div>
    </article>
  );
}

function Catalog({ onMovie }) {
  const [category, setCategory] = useState('featured');
  const visibleMovies = useMemo(() => {
    if (category === 'featured') return movies;
    return movies.filter((movie) => movie.category === category);
  }, [category]);
  return (
    <section className="catalog-section" id="movies">
      <div className="catalog-wrap">
        <div className="category-tabs" role="tablist" aria-label="Filter movies by category">
          {categories.map((item) => (
            <button key={item.id} className={`category-tab${category === item.id ? ' active' : ''}`} role="tab" aria-selected={category === item.id} onClick={() => setCategory(item.id)}>{item.label}</button>
          ))}
        </div>
        <div className="catalog-content">
          <div className="catalog-topline">
            <div>
              <div className="section-label">The CINEMAX collection</div>
              <h2 className="section-heading">New &amp; upcoming<br />movies</h2>
              <p className="section-subtitle">Exciting, emotional and unexpected.</p>
            </div>
            <a className="catalog-view-all" href="#movies" onClick={() => setCategory('featured')}>View all films <ArrowUpRight /></a>
          </div>
          <div className="movie-grid" aria-live="polite">
            {visibleMovies.length
              ? visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} onClick={onMovie} />)
              : <div className="empty-state">More stories are on their way. Check back soon.</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

function StudioStrip() {
  return (
    <section className="studio-strip" id="corporate">
      <div className="studio-strip-copy">
        <div className="eyebrow">More than a moment</div>
        <h2>Stories bring us together.</h2>
        <p>For generations, we’ve brought unforgettable stories to the screen. The next chapter starts here.</p>
      </div>
      <a className="outline-button" href="#footer">DISCOVER CINEMAX <ArrowRight /></a>
    </section>
  );
}

function Footer() {
  const [message, setMessage] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setMessage('You’re on the list. Look out for a little movie magic.');
    form.reset();
  };
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div className="footer-brand">
            <Logo dark />
            <p>Making the extraordinary part of every day. Stories for the big screen and beyond.</p>
            <SocialLinks footer />
          </div>
          <div>
            <h3 className="footer-heading">Corporate</h3>
            <div className="footer-links">
              <a href="#corporate">About CINEMAX</a><a href="#corporate">Our leadership</a><a href="#corporate">Careers</a><a href="#corporate">Press room</a>
            </div>
          </div>
          <div>
            <h3 className="footer-heading">Explore</h3>
            <div className="footer-links">
              <a href="#movies">Movies</a><a href="#movies">Coming soon</a><a href="#movies">At home</a><a href="#movies">Awards &amp; honors</a>
            </div>
          </div>
          <div className="footer-newsletter">
            <h3 className="footer-heading">A little more movie magic</h3>
            <p className="newsletter-copy">Get the latest premieres, stories and CINEMAX news in your inbox.</p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input type="email" name="email" placeholder="Your email address" aria-label="Your email address" required />
              <button type="submit" aria-label="Subscribe to newsletter"><ArrowRight /></button>
            </form>
            <div className="newsletter-message" aria-live="polite">{message}</div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CINEMAX. ALL RIGHTS RESERVED.</span>
          <span><a href="#footer">PRIVACY</a> &nbsp; · &nbsp; <a href="#footer">TERMS OF USE</a></span>
          <span>MADE FOR THE LOVE OF STORIES.</span>
        </div>
      </div>
    </footer>
  );
}

function MovieDetails({ movie, onClose, onTrailer, onMovie }) {
  const similar = movies.filter((item) => item.id !== movie.id && (item.genre.split(' · ')[0] === movie.genre.split(' · ')[0] || item.category === movie.category)).slice(0, 3);
  return (
    <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="details-panel" role="dialog" aria-modal="true" aria-label={`${movie.title} details`}>
        <button className="modal-close" onClick={onClose} aria-label="Close movie details"><X /></button>
        <div className="details-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(13,16,14,.32), rgba(13,16,14,.1)), url("${movie.poster.replace('/w500/', '/w1280/')}")` }}>
          <h2 className="details-title">{movie.title}</h2>
        </div>
        <div className="details-content">
          <img className="details-poster" src={movie.poster} alt={`${movie.title} poster`} />
          <div className="details-info">
            <div className="details-meta"><span>{movie.year}</span><span>{movie.genre}</span><span>{movie.duration}</span></div>
            <p className="details-description">{movie.description}</p>
            <p className="details-credit"><strong>Director</strong> &nbsp; {movie.director}<br /><strong>Cast</strong> &nbsp; {movie.cast}</p>
            <div className="details-buttons">
              <button className="outline-button" onClick={() => onTrailer(movie)}><Play fill="currentColor" /> WATCH TRAILER</button>
            </div>
            <h3 className="similar-heading">You may also like</h3>
            <div className="similar-movies">
              {similar.map((item) => <button key={item.id} className="similar-movie" onClick={() => onMovie(item)}><img src={item.poster} alt="" /><span>{item.title}</span></button>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function TrailerModal({ movie, onClose }) {
  return (
    <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="trailer-panel" role="dialog" aria-modal="true" aria-label={`${movie.title} trailer`}>
        <button className="modal-close" onClick={onClose} aria-label="Close trailer"><X /></button>
        <h2 className="trailer-heading">{movie.title} — Official Trailer</h2>
        <iframe
          className="trailer-frame"
          src={`https://www.youtube-nocookie.com/embed/${movie.trailer}?autoplay=1&rel=0`}
          title={`${movie.title} official trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </section>
    </div>
  );
}

function SearchOverlay({ onClose, onMovie }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized ? movies.filter((movie) => movie.title.toLowerCase().includes(normalized)).slice(0, 8) : [];
  }, [query]);
  useEffect(() => { inputRef.current?.focus(); }, []);
  return (
    <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="search-panel" role="dialog" aria-modal="true" aria-label="Search movies">
        <button className="modal-close" onClick={onClose} aria-label="Close search"><X /></button>
        <h2 className="search-heading">Find your next film</h2>
        <label className="search-field"><Search /><input ref={inputRef} aria-label="Search movies by title" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search movies by title..." /></label>
        <div className="search-results" aria-live="polite">
          {!query.trim() && <div className="search-empty">Start typing to discover a story.</div>}
          {query.trim() && results.length === 0 && <div className="search-empty">No films found for “{query}”. Try another title.</div>}
          {results.map((movie) => (
            <button key={movie.id} className="search-result" onClick={() => onMovie(movie)}>
              <img src={movie.poster} alt="" /><span><strong>{movie.title}</strong><span>{movie.year} &nbsp;·&nbsp; {movie.genre}</span></span><ArrowUpRight />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('cinemax-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;

    const telegramTheme = window.Telegram?.WebApp?.colorScheme;
    if (telegramTheme === 'dark' || telegramTheme === 'light') return telegramTheme;

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trailerMovie, setTrailerMovie] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('cinemax-theme', theme);

    const pageColor = theme === 'dark' ? '#101210' : '#f5f5f0';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColor);

    const webApp = window.Telegram?.WebApp;
    if (webApp) {
      webApp.setHeaderColor(pageColor);
      webApp.setBackgroundColor(pageColor);
    }
  }, [theme]);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return undefined;

    webApp.ready();
    webApp.expand();
    webApp.enableClosingConfirmation();

    return () => {
      webApp.disableClosingConfirmation();
    };
  }, []);

  useEffect(() => {
    const open = Boolean(selectedMovie || trailerMovie || searchOpen);
    document.body.classList.toggle('modal-open', open);
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedMovie(null);
        setTrailerMovie(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMovie, trailerMovie, searchOpen]);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.hero-copy > *, .hero-stats .stat-item, .hero-feature', {
        opacity: 0, y: 22, duration: .9, stagger: .11, ease: 'power3.out', delay: .12,
      });
      gsap.from('.catalog-topline > *, .category-tabs', {
        scrollTrigger: { trigger: '.catalog-section', start: 'top 80%' },
        opacity: 0, y: 18, duration: .7, stagger: .1, ease: 'power2.out',
      });
      gsap.from('.movie-card', {
        scrollTrigger: { trigger: '.catalog-content', start: 'top 85%' },
        opacity: 0, y: 24, duration: .65, stagger: .045, ease: 'power2.out',
      });
    });
    return () => context.revert();
  }, []);

  const openMovie = useCallback((movie) => {
    setSearchOpen(false);
    setTrailerMovie(null);
    setSelectedMovie(movie);
  }, []);

  const openTrailer = useCallback((movie) => {
    setSelectedMovie(null);
    setSearchOpen(false);
    setTrailerMovie(movie);
  }, []);

  return (
    <>
      <Header theme={theme} onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} onSearch={() => setSearchOpen(true)} />
      <main>
        <Hero onTrailer={openTrailer} onMovie={openMovie} />
        <Catalog onMovie={openMovie} />
        <StudioStrip />
      </main>
      <Footer />
      {selectedMovie && <MovieDetails movie={selectedMovie} onClose={() => setSelectedMovie(null)} onTrailer={openTrailer} onMovie={openMovie} />}
      {trailerMovie && <TrailerModal movie={trailerMovie} onClose={() => setTrailerMovie(null)} />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} onMovie={openMovie} />}
      <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowDown /></a>
    </>
  );
}
