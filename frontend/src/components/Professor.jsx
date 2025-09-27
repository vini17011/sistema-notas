import React, { useState, useEffect } from "react";
import axios from "axios";
import '../App.css'


export default function Professor() {
    const [alunos, setAlunos] = useState([]);
    const [alunoId, setAlunoId] = useState("");
    const [nota, setNota] = useState("");
    const [materia, setMateria] = useState("");

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/alunos")
            .then(res => setAlunos(res.data))
            .catch(err => alert("Erro ao buscar alunos: " + err.message));
    }, [])



    function enviarNota() {
        if (!alunoId) return alert("Selecione um aluno");
        if (!materia.trim()) return alert("Matéria inválida");
        if (!nota === '') return alert("Digite a nota")

        axios.post("http://127.0.0.1:8000/notas", {
            aluno_id: Number(alunoId),
            materia,
            nota: Number(nota)
        }).then(() => {
            alert("Nota lançada com sucesso")
            setMateria('')
            setNota('')
        }
        ).catch(err => {
            const detail = err.response?.data?.detail
            alert('Erro ao lançar nota: ' + (detail || err.message))
        })
    }

    return (
        <div className="professor">
            <>
                <label >Aluno:</label>
                <select value={alunoId} onChange={(e) => setAlunoId(e.target.value)}>
                    <option value="">-- Selecione --</option>
                    {alunos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}

                </select>
            </>

            <>
                <label>Matéria:</label>{" "}
                <input value={materia} onChange={(e) => setMateria(e.target.value)} placeholder="Ex: Matemática" />
            </>

            <>
                <div>
                    <label>Nota:</label>{" "}
                    <input type="number" value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Ex: 7.5" />
                </div>
            </>

            <button onClick={enviarNota}>Lançar Nota</button>


        </div>
    )
}