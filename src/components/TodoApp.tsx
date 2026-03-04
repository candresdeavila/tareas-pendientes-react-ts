import { ListaTareas } from './ListaTareas'
import { useState } from 'react'
export const TodoApp = () => {

    const [nuevaTarea, setNuevaTarea] = useState<string>('')
    const [listaTareas, setListaTareas] = useState<string[]>([])
    
    const handleAddTask = () => {
       if (nuevaTarea.trim() === '') return
       setListaTareas(tareasAnteriores => [...tareasAnteriores, nuevaTarea])
       setNuevaTarea('')
    }

    const handleBorrarTarea = (index: number) => {
        setListaTareas(tareasAnteriores => tareasAnteriores.filter((_, i) => i !== index))
    }
    
    return (
        <div className="app-container">
            <h1>Lista de tareas</h1>
            <div className="add-task">
                <input 
                  type="text" 
                  value={nuevaTarea} 
                  onChange={(e) => setNuevaTarea(e.target.value)} 
                  placeholder="Nueva tarea"/>
                  <button onClick={handleAddTask}>Agregar</button>
            </div>
            <ListaTareas listaTareas={listaTareas} borrarTarea={handleBorrarTarea}></ListaTareas>
        </div>
    )
}
