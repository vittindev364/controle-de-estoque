import styles from "./Vendas.module.css"
import Menu from "./Menu"
import { useEffect,useState } from "react"
function Vendas(){
    const [todasVendas,setTodasVendas] = useState([])
    const [vendas,setVendas] = useState(0)
    const [totalArrecadado,setTotalArrecadado] = useState(0)
    function getTodasVendas(){
        const cab={
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            }
        }
        fetch("http://127.0.0.1:5000/todasvendas",cab)
        .then(res=>res.json())
        .then(res=>{
            setTodasVendas(res)
        })
    }
    function filtrarVendas(evt){
        evt.preventDefault()
        const inicio = new Date(evt.target.elements.dataInicio.value)
        const fim = new Date(evt.target.elements.dataFim.value)
        todasVendas.filter(el=>{
            const data=new Date(el.dt_data_venda)
            return data>=inicio && data<=fim
        })
    }
    useEffect(()=>{
        getTodasVendas()
    },[])
    useEffect(()=>{
        let tot = 0
        let totalVendido = 0
        todasVendas.forEach((el)=>{
            tot+=1
            totalVendido+=parseFloat(el.n_valortotal_venda)
        })
        setVendas(tot)
        setTotalArrecadado(totalVendido)
    },[todasVendas])
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.main}>
                <div id={styles.topo}>
                    <h1>Vendas</h1>
                    <p id={styles.vendasTotais}>Vendas:{vendas}</p>
                    <p id={styles.arrecadacao}>Total:{parseFloat(totalArrecadado).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                </div>
                <form action="" id={styles.formPesqVendas} onSubmit={filtrarVendas}>
                    <input type="date" name="" id="dataInicio" />
                    <input type="date" name="" id="dataFim" />
                    <input type="submit" value="Pesquisar" />
                </form>
                <div id={styles.vendas}>
                    {todasVendas.map((el=>(
                        <div className={styles.divVenda}>
                            <div className={styles.topoVenda}>
                                <p>{new Date(el.dt_data_venda+"T00:00:00").toLocaleDateString("pt-BR")}</p>
                                <p className={styles.totalVenda}>Total:{parseFloat(el.n_valortotal_venda).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                            </div>
                            <div className={styles.produtoVenda}>
                                <h3>{el.s_nomeproduto_venda}</h3>
                                <p>QTD:{el.n_quantidadeproduto_venda}</p>
                                <p>Preço:{(parseFloat(el.n_valortotal_venda)/parseInt(el.n_quantidadeproduto_venda)).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                            </div>
                        </div>
                    )))}
                    
                </div>
            </div>
            <footer>
                <p>Victor hugo © 2025</p>
            </footer>
        </div>
    )
}
export default Vendas