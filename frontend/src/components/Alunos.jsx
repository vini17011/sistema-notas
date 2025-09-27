import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../App.css'

export default function Alunos({ onAlunoAded }) {
    const [alunos, setAlunos] = useState([])
    const [nome, setNome] = useState('')

    useEffect(() => {
        fetchAlunos()
    }, [])

    function fetchAlunos() {
        axios.get("http://127.0.0.1:8000/alunos")
            .then(res => setAlunos(res.data))
            .catch(err => alert("Erro ao buscar alunos: " + err.message))
    }

    function adicionar() {
        if (!nome.trim()) return alert("Nome inválido")
        axios.post("http://127.0.0.1:8000/alunos", { nome })
            .then(res => {
                setAlunos(prev => [...prev, res.data])
                setNome('')
                if (onAlunoAded) onAlunoAded()
            })
            .catch(err => alert("Erro ao adicionar aluno: " + err.message))
    }

    return (
        <div className='alunos'>
            <h2>Cadastro de aluno</h2>
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder='Nome do aluno'/>
            <button onClick={adicionar}>Adicionar</button>

            <h3>Alunos cadastrados</h3>
            <ul>
                {alunos.map(a => <li key = {a.id}> {a.id} - {a.nome}</li>)}
            </ul>
        </div>
    )

}
