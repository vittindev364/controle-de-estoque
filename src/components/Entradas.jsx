import styles from "./Entradas.module.css"
import Menu from "./Menu"
import { useState,useEffect } from "react"
function Entradas(){
    const [todasEntradas,setTodasEntradas] = useState([])
    const [numEntradas,setNumEntradas] = useState(0)
    const [custoTotalEntradas,setCustoTotalEntradas] = useState(0)
    useEffect(()=>{
        const cab={
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            }
        }
        fetch("http://127.0.0.1:5000/todasentradas",cab)
        .then(res=>res.json())
        .then(res=>{
            setTodasEntradas(res)
        })
    },[])
    useEffect(()=>{
        let totCusto = 0
        let totEntradas = 0
        todasEntradas.forEach((el)=>{
            totEntradas+=1
            totCusto+=(parseFloat(el.n_valortotal_entrada)/parseInt(el.n_quantidade_entrada))*el.n_quantidade_entrada
        })
        setNumEntradas(totEntradas)
        setCustoTotalEntradas(totCusto)
    },[todasEntradas])
    return(
        <div id={styles.containerEntradas}>
            <Menu/>
            <div id={styles.mainEntradas}>
                <div id={styles.topoEntradas}>
                    <h1>Entradas</h1>
                    <div id={styles.infoTotal}>
                        <p id={styles.entradasTotais}>Entradas:{numEntradas}</p>
                        <p id={styles.custoTotalEntradas}>Custo Total:{custoTotalEntradas.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                    </div>
                </div>
                <form action="" id={styles.formPesqEntradas}>
                    <input type="date" name="" id="dataInicio" />
                    <input type="date" name="" id="dataFim" />
                    <input type="submit" value="Pesquisar" />
                </form>
                <div id={styles.entradas}>
                    {todasEntradas.map((el)=>(
                        <div className={styles.divEntrada}>
                            <div className={styles.topoEntrada}>
                                <p>{new Date(el.dt_data_entrada).toLocaleDateString("pt-BR")}</p>
                                <p className={styles.totalEntrada}>Custo total:{(parseInt(el.n_quantidade_entrada)*parseFloat(parseFloat(el.n_valortotal_entrada)/parseInt(el.n_quantidade_entrada))).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                            </div>
                            <div className={styles.produtoEntrada}>
                                <h3>{el.s_nome_produto}</h3>
                                <p>Fornecedor:{el.s_fornecedor_entrada}</p>
                                <p>QTD:{el.n_quantidade_entrada}</p>
                                <p>Preço:{(parseFloat(el.n_valortotal_entrada)/parseInt(el.n_quantidade_entrada)).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                            </div>
                        </div>   
                    ))}
                                  
                </div>
            </div>
            
        </div>
    )
}
export default Entradas