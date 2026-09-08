// Efeito colateral acontecer
import { useState, useEffect } from 'react'
// import Contador from './Contador'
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
        // m - margem horizontal
        // x- margem vertical
        // mt - margim top
        // rounded - arredondar
        <div className="max-w-md mx-auto mt-10 bg-indigo-500 rounded-2xl shadow-lg shadow-amber-200 border-amber-300">
            <h1 className='text-2x1 font-bold text-white mb-6 text-center'>Minha lista de Tarefas</h1>
            <form onSubmit={AdicionarTarefa} className='flex gap-2 mb-6'>
                <input 
                type='text' 
                value={campo} 
                onChange={(e)=>setCampo(e.target.value)}
                placeholder='Digite sua Tarefa'
                // separar textos pra direita e esquerda
                className='flex-1 px-4 py-2 border border-gray-700 rounded-2xl focus:outline-none focus:ring-1 focus:ring-amber-200 focus:border-transparent text-black placeholder:text-gray-700'
                ></input>

                <button type='submit'
                className='bg-indigo-950 hover:bg-indigo-400 text-amber-300 font-medium px-5 py-2 rounded-2xl transition-colors cursor-pointer'
                
                
                >Adicionar</button>
            </form>

            <ul className='space-y-3'>
                {/* .map() -> localizar conteudo, copiar e apresentar na tela pro usuário analisar */}
                {tarefas.map((tarefa)=>(
                    <li key={tarefa.id} className='flex items-center justify-between p-3 bg-indigo-900 border border-amber-300 rounded-2xl shadow-sn hover:bg-indigo-500 transition-colors '>
                        <span>{tarefa.texto}</span>
                        <button onClick={()=>RemoverTarefa(tarefa.id)}
                            className='className="flex items-center justify-between p-3 bg-indigo-900 border border-amber-300 rounded-2xl shadow-sm hover:bg-blue-500 transition-colors'
                            >Excluir</button>
                    </li>
                ))}
            </ul>
            {/* comparação sem utilizar If ou Else */}
            {/* Compara, SE NÃO TIVER TAREFAS DEIXA A MENSAGEM NENHUMA TAREFA SALVA */}
            {tarefas.length === 0 && <p>Nenhuma Tarefa Salva</p>}
            


        </div>
    )
}

export default Tarefa
