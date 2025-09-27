import React, { useState } from "react";
import Alunos from "./components/Aluno";
import Professor from "./components/Professor";
import AlunoView from "./components/AlunoView";
import "./App.css";

export default function App() {
  const [view, setView] = useState("alunos");

  return (
    <div className="App">
      <h1>Sistema de Notas Escolares</h1>

      <nav>
        <button onClick={() => setView("alunos")}>Alunos</button>
        <button onClick={() => setView("professor")}>Professor - Lançar Nota</button>
        <button onClick={() => setView("ver")}>Aluno - Ver Notas</button>
      </nav>


      {view === "alunos" && <Alunos />}
      {view === "professor" && <Professor />}
      {view === "ver" && <AlunoView />}
    </div>
  )
}