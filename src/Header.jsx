import logo from './assets/logo-allegro.svg'

function Header() {
  return (
    <header className="border-bottom bg-white">
      <img src={logo} alt="Allegro" height="40" />
      <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
        <input
          className="form-control"
          type="search"
          placeholder="czego szukasz?"
          aria-label="Szukaj"
        />
        <button className="btn btn-warning" type="submit">
          Szukaj
        </button>
      </form>
      <button className="btn" type="button" aria-label="Koszyk">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
        Koszyk
      </button>
    </header>
  )
}

export default Header
