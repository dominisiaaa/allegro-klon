import logo from './assets/logo-allegro.svg'

function Header() {
  return (
    <header className="border-bottom bg-white">
      <img src={logo} alt="Allegro" height="40" />
    </header>
  )
}

export default Header
