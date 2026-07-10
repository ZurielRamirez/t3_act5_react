// Componente que representa UNA tarea. 
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task ${task.completed ? 'task--done' : ''}`}>
      <label className="task__check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task__text">{task.text}</span>
      </label>

      <button
        className="task__delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Eliminar tarea: ${task.text}`}
      >
        ✕
      </button>
    </li>
  )
}

export default TaskItem
