// Efeito colateral acontecer
import { useState, useEffect } from 'react'
import COntador from './Contador'
import '../css/estilo.css'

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

    // FUNÇÃO ADICIONAR TAREFA  | =(e) -> traz todas as funcionaliaddes nativas javascript
    const AdicionarTarefa =(e)=>{
        // Previne que o site nesse momento recarregue e aja o risco de perder os dados naquele momento
        // Previne que a página carregue automaticamente.
        e.preventDefault();
        // metodo .trim() - retira espaços em brancos -> Função para ganhar tempo e espaço
        // Valida se o campo estiver vazio
        if(!campo.trim()) return;

        // Novo objeto -> estudar sobre.
        const novaTarefa={
            id: Date.now(),
            texto: campo,
        }
        //          ... -> Spread - Resgatar comandos/funções para criar novos elementos
        setTarefas([...tarefas,novaTarefa]);
        // Depois de aplicar a função, setCampo('') - limpa a tela
        setCampo('');
    }
    // função remover tarefa
    const RemoverTarefa=(id)=>{
        // VERIFICA SE O ID DA TAREFA ATUAL É DIFERENTE DO ID QUE DESEJA APAGAR
        // SE O ID FOR IGUAL (TAREFA QUE DESEJA APAGAR) A CONDIÇÃO RETORNA FALSO
        // E O ITEM É EXCLUIDO
        //                          .filter() faz uma cópia da lista e a organiza/filtra
        const apagarTarefa = tarefas.filter((tarefa)=> tarefa.id !== id);
        // MAP, FILTER, REDUCE => Muito utilizando por empresas de APP como Shopee,
        setTarefas(apagarTarefa);
    }


    return (
        <div className='todo-container'>
            <h1>Minha lista de Tarefas</h1>
            <form onSubmit={AdicionarTarefa}>
                <input 
                type='text' 
                value={campo} 
                onChange={(e)=>setCampo(e.target.value)}
                placeholder='Digite sua Tarefa'
                className='todo-input'
                ></input>

                <button type='submit'>Adicionar</button>
            </form>

            <ul>
                {/* .map() -> localizar conteudo, copiar e apresentar na tela pro usuário analisar */}
                {tarefas.map((tarefa)=>(
                    <li key={tarefa.id}>
                        <span>{tarefa.texto}</span>
                        <button onClick={()=>RemoverTarefa(tarefa.id)}>Excluir</button>
                    </li>
                ))}
            </ul>
            {/* comparação sem utilizar If ou Else */}
            {/* Compara, SE NÃO TIVER TAREFAS DEIXA A MENSAGEM NENHUMA TAREFA SALVA */}
            {tarefas.length === 0 && <p>Nenhuma Tarefa Salva</p>}
            <Contador/>


        </div>
    )
}

export default Tarefa
