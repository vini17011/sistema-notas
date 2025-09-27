import React, { useState, useEffect } from "react";
import axios from "axios";
import '../App.css'


export default function AlunoView() {
    const [alunos, setAlunos] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [notas, setNotas] = useState([]);

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/alunos")
            .then(res => setAlunos(res.data))
            .catch(err => alert("Erro: " + err.message));
    }, [])

    function buscarNotas(alunoId) {
        if (!alunoId) return setNotas([]);
        axios.get(`http://127.0.0.1:8000/notas/aluno/${alunoId}`)
            .then(res => setNotas(res.data))
            .catch(err => alert("Erro ao buscar notas: " + err.message));
    }

    function onChange(e){
        const id = e.target.value;
        setSelectedId(id);
        buscarNotas(id);
    }

    return(
        <div className="alunoView">
            <h2>Ver sua Nota</h2>
            <>
                <label>Aluno:</label>{""}
                <select value={selectedId} onChange={onChange}>
                    <option value="">-- Selecione --</option>
                    {alunos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
                </select>
            </>

            <h3>Notas</h3>
            {notas.length === 0 ? (
                <p>Nenhuma nota disponível</p>
            ) : (
                <table border={'1'}>
                    <thead>
                        <tr><th>Matéria</th><th>Nota</th></tr>
                    </thead>
                    <tbody>
                        {notas.map((n) => (
                            <tr key={n.id}>
                                <td>{n.materia}</td>
                                <td>{n.nota}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}