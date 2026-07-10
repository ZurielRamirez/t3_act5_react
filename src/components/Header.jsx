// a) Componente funcional simple (no recibe props ni maneja estado
// solo devuelve JSX fijo). Es el bloque más básico de React.
function Header() {
  return (
    <header className="header">
      <span className="header__eyebrow">Actividad 5</span>
      <h1 className="header__title">Bitácora de Tareas</h1>
      <p className="header__subtitle">
        Primer proyecto en React — componentes, props, estado y eventos.
      </p>
    </header>
  )
}

export default Header
