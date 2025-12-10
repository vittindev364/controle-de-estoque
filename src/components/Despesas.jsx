import styles from "./Despesas.module.css"
import Menu from "./Menu"
import { useState,useEffect } from "react"
function Despesas(){
    const [despesasPendentes,setDespesasPendentes] = useState([])
    const [despesasPagas,setDespesasPagas] = useState([])
    const [totalPagar,setTotalPagar] = useState("0")
    const [totalPago,setTotalPago] = useState("0")
    function cadastrarDespesa(evt){
        evt.preventDefault()
        const dados={
            s_email_usuario:localStorage.getItem("usuarioLogado")
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/idusuariologado",cab)
        .then(res=>res.json())
        .then(res=>{
            const hoje = new Date();
            const ano = hoje.getFullYear();
            const mes = String(hoje.getMonth() + 1).padStart(2, "0"); // mês começa em 0
            const dia = String(hoje.getDate()).padStart(2, "0");

            const dataBanco = `${ano}-${mes}-${dia}`;
            const dados={
                n_usuario_usuario:res,
                s_nome_despesa:evt.target.elements.txtNome.value,
                n_valor_despesa:evt.target.elements.txtValor.value,
                s_status_despesa:"Pendente",
                dt_datacadastro_despesa:dataBanco
            }
            const cab={
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(dados)
            }
            fetch("http://127.0.0.1:5000/cadastrardespesa",cab)
            .then(res=>{
                if(res.ok){
                    alert("Despesa cadastrada com sucesso!")
                }else{
                    alert("Erro ao cadastrar despesa!")
                    console.log(res)
                }
            })
        })
    }
    useEffect(()=>{
        const cab={
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            },
        }
        fetch("http://127.0.0.1:5000/despesaspendentes",cab)
        .then(res=>res.json())
        .then(res=>{
            setDespesasPendentes(res)
        })
    },[])
    useEffect(()=>{
        let totalPg = 0
        despesasPendentes.forEach(el=>{
            totalPg+=el.n_valor_despesa
        })
        setTotalPagar(totalPg)
    },[despesasPendentes])
    useEffect(()=>{
        const cab={
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            },
        }
        fetch("http://127.0.0.1:5000/despesaspagas",cab)
        .then(res=>res.json())
        .then(res=>{
            setDespesasPagas(res)
        })
    },[])
    useEffect(()=>{
        let totalAPg = 0
        despesasPagas.forEach(el=>{
            totalAPg+=el.n_valor_despesa
        })
        setTotalPago(totalAPg)
    },[despesasPagas])
    function pagarDespesa(n_despesa_despesa){
        const dados={
            n_despesa_despesa:n_despesa_despesa
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/pagardespesa",cab)
        .then(res=>{
            if(res.ok){
                alert("Despesa paga!")
            }else{
                alert("Erro ao pagar despesa!")
            }
        })
    }
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.main}>
                <form action="" id={styles.novaDespesa} onSubmit={cadastrarDespesa}>
                    <h2>Cadastro de Despesas</h2>
                    <div id={styles.divCampos}>
                        <div className={styles.inputBox}>
                            <label htmlFor="txtNome">Nome da despesa</label>
                            <input type="text" id="txtNome"/>
                        </div>
                        <div className={styles.inputBox}>
                            <label htmlFor="txtValor">Valor da despesa</label>
                            <input type="number" id="txtValor"/>
                        </div>
                        <input type="submit" value="Cadastrar Despesa"/>
                    </div>
                    
                </form>
                <div id={styles.listagemDespesas}>
                    <div id={styles.despesasPendentes}>
                        <div id={styles.headDespesasPendentes}>
                            <h2>Despesas Pendentes</h2>
                            <p>Total a pagar:{totalPagar.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nome</th>
                                    <th>Valor</th>
                                    <th>Data de Cadastro</th>
                                    <th>Ação</th>
                                </tr>
                            </thead>
                            <tbody>
                                {despesasPendentes.map((el)=>(
                                    <tr>
                                        <td>{el.n_despesa_despesa}</td>
                                        <td>{el.s_nome_despesa}</td>
                                        <td>{parseFloat(el.n_valor_despesa).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                        <td>{new Date(el.dt_datacadastro_despesa).toLocaleDateString("pt-BR")}</td>
                                        <td><button onClick={()=>pagarDespesa(el.n_despesa_despesa)}>Pagar despesa</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div id={styles.despesasPagas}>
                        <div id={styles.headDespesasPagas}>
                            <h2>Despesas Pagas</h2>
                            <p>Total Pago:{parseFloat(totalPago).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                        </div>  
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nome</th>
                                    <th>Valor</th>
                                    <th>Data de cadastro</th>
                                    <th>Data de pagamento</th>
                                </tr>
                            </thead>
                            <tbody>
                                {despesasPagas.map((el)=>(
                                    <tr>
                                        <td>{el.n_despesa_despesa}</td>
                                        <td>{el.s_nome_despesa}</td>
                                        <td>{parseFloat(el.n_valor_despesa).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                        <td>{new Date(el.dt_datacadastro_despesa).toLocaleDateString("pt-BR")}</td>
                                        <td>{new Date(el.dt_datapagamento_despesa).toLocaleDateString("pt-BR")}</td>
                                    </tr>
                                ))}
                                
                            </tbody>
                        </table>
                    </div>
                </div>
                
            </div>
        </div>
    )
}
export default Despesas