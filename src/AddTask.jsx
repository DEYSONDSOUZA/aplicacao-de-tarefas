import React, {useContext} from "react";
import TaskContext from "./TaskContext";
const AddTask = () => {
  const { addTask } = useContext(TaskContext);
  return (
    <>
      <h2>Adicionar tarefa</h2>
      <form onSubmit={(e) => {
        e.preventDefault();
        const title = e.target.elements.title.value;
        if (title.trim() === "") {
         return alert("O título da tarefa não pode ser vazio.");
        }
        addTask({ id: Date.now(), title });
        e.target.reset();
      }}>
        <input type="text" name="title" placeholder="Digite a tarefa" />
        <button type="submit">Adicionar</button>
      </form>
      
    </>
  );
};  
export default AddTask;