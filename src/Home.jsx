// onde mostraremos as tarefas
import React, { useContext, useState } from "react";
import TaskContext from "./TaskContext.jsx";
const Home = () => {
  const { tasks, removeTask, editTask } = useContext(TaskContext);
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const handleTasks = (task) => {
    setEditingId(task.id);
    setNewTitle(task.title);
  };
  const handleSave = (id) => {
    if (newTitle.trim() === "") {
      return alert("O título da tarefa não pode ser vazio.");
    }
    editTask({ id, title: newTitle });
    setEditingId(null);
    setNewTitle("");
  }

  return (
    <>
      <h2>Tarefas adicionadas</h2>
      <div>
        {tasks.length === 0 ? (
          <p>Nenhuma tarefa encontrada.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id}>
              {editingId === task.id ? (
                <>
                  <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                  <button onClick={() => handleSave(task.id)}>Salvar alteração</button>
                </>
              ) : (
                <>
                  <p>{task.title}</p>
                  <button onClick={() => removeTask(task.id)}>Remover</button>
                  <button onClick={() => handleTasks(task)}>Edit</button>
                </>
              )
              }
            </div>
          )
          )
        )
      }
      </div>
    </>
  )
};
export default Home; 