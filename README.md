# t3_act5_react — Bitácora de Tareas

Mini aplicación de React creada como primer proyecto con **Vite + React**, siguiendo el video *"CURSO de REACT desde cero 2025 – Aprende React Desde Cero"*.

## 🎯 ¿Qué hace la app?

Es una lista de tareas ("bitácora") en la que se puede:

- Ver una tarjeta de perfil del estudiante (**props**).
- Mostrar/ocultar un tip de ayuda con un botón (**useState**).
- Agregar nuevas tareas escribiendo en un input y enviando el formulario (**evento `onSubmit` + estado**).
- Marcar tareas como completadas con un checkbox (**evento `onChange` + estado**).
- Eliminar tareas (**evento `onClick` + estado**).
- Ver un contador de tareas totales, completadas y pendientes (**props calculadas**).
- La lista completa se renderiza dinámicamente a partir de un arreglo con **`.map()`**.

## 🧩 Componentes del proyecto

| Componente      | Qué demuestra                                              |
|------------------|-------------------------------------------------------------|
| `Header`         | a) Componente funcional simple (sin props ni estado).       |
| `ProfileCard`    | b) Componente que recibe y muestra props.                   |
| `InfoToggle`     | c) Componente con `useState` propio (mostrar/ocultar texto).|
| `TaskCounter`    | Componente que recibe props (números calculados en `App`).  |
| `TaskList`       | d) Lista renderizada dinámicamente con `.map()`.             |
| `TaskItem`       | Un elemento de la lista, recibe `task` y funciones por props.|
| `App`            | Contiene el estado principal (`tasks`, `newTaskText`) y los eventos que lo modifican. |

## 🛠️ Cómo correrlo localmente

```bash
npm install
npm run dev
```

## 🚀 Cómo se desplegó en GitHub Pages

```bash
npm install gh-pages --save-dev   # ya está en package.json
npm run deploy                    # hace build y publica la carpeta dist en la rama gh-pages
```

Luego, en GitHub: **Settings → Pages → Source → rama `gh-pages`**.

---

## ❓ Preguntas de comprensión

**a) ¿Qué diferencia hay entre props y state en React?**

Las **props** son datos que un componente *recibe* desde su componente padre; son de solo lectura, el componente que las recibe no puede modificarlas directamente, solo mostrarlas o usarlas. El **state** (estado), en cambio, es información que un componente *maneja internamente* y que puede cambiar con el tiempo (por ejemplo, al hacer clic en un botón). Cuando el estado cambia con `setState`/`useState`, React vuelve a renderizar el componente. En resumen: las props vienen de "afuera" y no se editan; el state vive "adentro" del componente y sí se edita.

**b) ¿Por qué es importante usar una `key` al renderizar una lista de elementos?**

La `key` le permite a React identificar de forma única cada elemento de una lista entre un render y otro. Gracias a eso, React sabe exactamente qué elemento se agregó, se eliminó o se movió, y solo actualiza esos elementos en el DOM en lugar de volver a dibujar toda la lista completa. Si no se usa una `key` (o se usa el índice del arreglo en listas que cambian), React puede confundir elementos entre sí, lo que provoca errores visuales, pérdida del estado interno de algunos componentes (como inputs) y peor rendimiento.

**c) Explica con tus propias palabras qué hace la función `useState` y da un ejemplo de dónde la usaste en tu mini aplicación.**

`useState` es un *Hook* de React que le permite a un componente funcional "recordar" un valor entre renders y volver a dibujarse automáticamente cada vez que ese valor cambia. Se usa así: `const [valor, setValor] = useState(valorInicial)`, donde `valor` es el dato actual y `setValor` es la función que se usa para actualizarlo (nunca se modifica el valor directamente).

En mi mini aplicación lo usé, por ejemplo, en `InfoToggle.jsx`:

```jsx
const [visible, setVisible] = useState(false)
```

Aquí `visible` empieza en `false` (el tip está oculto). Al hacer clic en el botón se llama `setVisible(!visible)`, lo que cambia el estado y hace que React vuelva a renderizar el componente mostrando u ocultando el texto de ayuda. También usé `useState` en `App.jsx` para guardar el arreglo de tareas (`tasks`) y el texto del input (`newTaskText`).

**d) Enlace del repositorio de GitHub:**

`https://github.com/TU-USUARIO/t3_act5_react`

**e) Enlace del proyecto desplegado en GitHub Pages:**

`https://TU-USUARIO.github.io/t3_act5_react/`
