// Efeito colateral acontecer
import { useState, useEffect } from 'react'

const Tarefa = () => {

    //Hook - useState - Manipula o estado da variável
    const [tarefas,setTarefas]=useState(()=>{
        const salvarTarefas = localStorage.getItem("item-tarefa");
        //                   ? - Ternário
        return salvarTarefas ? JSON.parse(salvarTarefas) : [];
    });

    const [campo,setCampo]=useState("");

    // Hook - useEffect - Realiza o efeito colateral, nese exemplo vai mostrar a tarefa adicionada em tempo real
    // useEffect = callback
    useEffect(()=>{
        localStorage.setItem("item-tarefa",JSON.stringify(tarefas))
    },[tarefas])

    return (
        <>

        </>
    )
}

export default Tarefa
