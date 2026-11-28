import logo from './assets/logo-allegro.svg';

function Header({ liczbaProduktow, otworzKoszyk }) {
  return (
    <header className="navbar navbar-light bg-white sticky-top shadow-sm px-3 px-md-4 py-3 gap-3">
      <img src={logo} alt="Allegro" height="40" />

      <form
        className="flex-grow-1"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="input-group input-group-lg border border-2 border-warning rounded overflow-hidden">
          <input
            className="form-control border-0"
            type="search"
            placeholder="czego szukasz?"
            aria-label="Szukaj"
          />

          <button
            className="btn btn-warning px-4"
            type="submit"
            aria-label="Szukaj"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16 16l5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </form>

      <button
        className="btn d-flex flex-column align-items-center lh-1 position-relative"
        type="button"
        onClick={otworzKoszyk}
        aria-label={`Koszyk, ${liczbaProduktow} produktów`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 6h15l-1.5 9h-12L6 6zm0 0L5 3H2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="20" r="1.4" fill="currentColor" />
          <circle cx="18" cy="20" r="1.4" fill="currentColor" />
        </svg>

        {liczbaProduktow > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
            {liczbaProduktow}
          </span>
        )}

        <span className="small mt-1">Koszyk</span>
      </button>
    </header>
  );
}

export default Header;