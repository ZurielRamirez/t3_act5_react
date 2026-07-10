import { useState } from 'react'
// c) Componente que usa useState para cambiar algo en pantalla.
function InfoToggle() {
  const [visible, setVisible] = useState(false)

  const handleClick = () => {
    setVisible(!visible)
  }

  return (
    <section className="info-toggle">
      <button className="btn btn--ghost" onClick={handleClick}>
        {visible ? 'Ocultar tip 💡' : 'Mostrar tip 💡'}
      </button>

      {visible && (
        <p className="info-toggle__text">
          Tip: puedes marcar una tarea como completada haciendo clic en su
          casilla, y eliminarla con el botón "✕".
        </p>
      )}
    </section>
  )
}

export default InfoToggle
