import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './TaskContext.jsx';
import Home from './Home.jsx';
import AddTask from './AddTask.jsx';
const App = () => {
    return (<>
        <h1>Aplicação de Tarefas</h1>
        <TaskProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<><Home /><AddTask /></>} />
                    <Route path="/add-task" element={<AddTask />} />
                </Routes>
            </Router>
        </TaskProvider>
    </>

    )
}
export default App; 