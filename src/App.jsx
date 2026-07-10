import { useState } from 'react'
import Header from './components/Header.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import InfoToggle from './components/InfoToggle.jsx'
import TaskCounter from './components/TaskCounter.jsx'
import TaskList from './components/TaskList.jsx'
import './App.css'

const initialTasks = [
  { id: 1, text: 'Ver el video ', completed: false },
  { id: 2, text: 'Configurar el proyecto con Vite', completed: false },
  { id: 3, text: 'Practicar props, estado y listas', completed: false },
  { id: 4, text: 'GitHub Pages', completed: false },
]

function App() {
  // Estado: el arreglo de tareas. Cada vez que lo actualizamos con
  // setTasks, React vuelve a renderizar App y todos sus hijos.
  const [tasks, setTasks] = useState(initialTasks)

  // Estado: el texto que el usuario está escribiendo en el input.
  const [newTaskText, setNewTaskText] = useState('')

  const completedCount = tasks.filter((t) => t.completed).length

  // Evento: se dispara al enviar el formulario (submit).
  const handleAddTask = (event) => {
    event.preventDefault()

    const trimmed = newTaskText.trim()
    if (trimmed === '') return

    const newTask = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setNewTaskText('')
  }

  // Evento: marca/desmarca una tarea como completada.
  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Evento: elimina una tarea del arreglo.
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div className="app">
      <Header />

      <main className="app__main">
        <ProfileCard
          name="Zuriel Ramirez"
          role="Estudiante de Desarrollo Web"
          avatar="🧑‍💻"
          bio="Aprendiendo React desde cero: componentes, props, estado y eventos."
        />

        <InfoToggle />

        <section className="card">
          <h2 className="card__title">Nueva tarea</h2>
          <form className="task-form" onSubmit={handleAddTask}>
            <input
              type="text"
              className="task-form__input"
              placeholder="Ej. Practicar useState..."
              value={newTaskText}
              onChange={(event) => setNewTaskText(event.target.value)}
            />
            <button type="submit" className="btn btn--primary">
              Agregar
            </button>
          </form>
        </section>

        <section className="card">
          <h2 className="card__title">Mis tareas</h2>
          <TaskCounter total={tasks.length} completed={completedCount} />
          <TaskList
            tasks={tasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />
        </section>
      </main>

      <footer className="app__footer">
        Hecho con React + Vite 
      </footer>
    </div>
  )
}

export default App
