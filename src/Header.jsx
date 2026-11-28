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
    </header>
  )
}

export default Header
