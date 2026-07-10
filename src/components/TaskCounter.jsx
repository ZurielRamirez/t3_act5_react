// Otro ejemplo de componente que recibe props
function TaskCounter({ total, completed }) {
  const pending = total - completed

  return (
    <div className="counter">
      <div className="counter__item">
        <span className="counter__number">{total}</span>
        <span className="counter__label">Totales</span>
      </div>
      <div className="counter__item">
        <span className="counter__number">{completed}</span>
        <span className="counter__label">Completadas</span>
      </div>
      <div className="counter__item">
        <span className="counter__number">{pending}</span>
        <span className="counter__label">Pendientes</span>
      </div>
    </div>
  )
}

export default TaskCounter
