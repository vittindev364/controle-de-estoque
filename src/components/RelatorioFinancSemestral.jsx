import styles from "./RelatorioFinancSemestral.module.css"
import Menu from "./Menu"
import LucroLiquidoChart from "./graphics/semestral/GraficoLinhaLucro"
import ReceitaCMVChart from "./graphics/semestral/GraficoReceitaXcmv"
import DespesasChart from "./graphics/semestral/GraficoEstrDespesas"
import MargemBrutaChart from "./graphics/semestral/GraficoMargemBruta"
import CurvaABCChart from "./graphics/semestral/CurvaABCProduto"
import GiroEstoqueChart from "./graphics/semestral/GraficoGiroEstoque"

import { useEffect, useState } from "react"
function RelatorioFinanceiroSemestral(){ 
    const [receitaBruta,setReceitaBruta] = useState(0)
    const [cmv,setCmv] = useState(0)
    const [lucroBruto,setLucroBruto] = useState(0)
    const [totalDespesas,setTotalDespesas] = useState(0)
    const [nomeDoMes, setNomeDoMes] = useState("")
    useEffect(()=>{
        const dataAtual = new Date(); 

        const nomeDoMes = dataAtual.toLocaleDateString('pt-BR', { month: 'long' }); 
        const primLetra = String(nomeDoMes).charAt(0).toUpperCase()
        const resto = String(nomeDoMes).slice(1)
        const nomeDoMesCorreto = primLetra+resto
        setNomeDoMes(nomeDoMesCorreto);
    })
    useEffect(()=>{
        const data = new Date()
        const data2 = new Date(2025,data.getMonth()-5,1)
        const dataFim = new Date(data.getFullYear(),parseInt(data.getMonth())+1,0).getDate()
        const inicio=`${data2.getFullYear()}-${String(data2.getMonth()).padStart(2,"0")}-01`
        const fim=`${data.getFullYear()}-${String(data.getMonth()).padStart(2,"0")}-${dataFim}`
        console.log(fim,inicio)
        const dados={
            dataInicio:inicio,
            dataFim:fim
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/pegardadosvendas",cab)
        .then(res=>res.json())
        .then(res=>{
            setReceitaBruta(res.receita_bruta_total)
            setCmv(res.cmv)
            setLucroBruto(res.lucro_bruto_total)
        })
    },[])
    useEffect(()=>{
        const data = new Date()
        const data2 = new Date(2025,data.getMonth()-5,1)
        const dataFim = new Date(data.getFullYear(),parseInt(data.getMonth())+1,0).getDate()
        const inicio=`${data2.getFullYear()}-${String(data2.getMonth()).padStart(2,"0")}-01`
        const fim=`${data.getFullYear()}-${String(parseInt(data.getMonth())+1).padStart(2,"0")}-${dataFim}`
        const dados={
            dataInicio:inicio,
            dataFim:fim
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/pegartotaldespesas",cab)
        .then(res=>res.json())
        .then(res=>{
            setTotalDespesas(res.total_despesas)
        })
    },[])
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.main}>
                <div id={styles.topo}>
                    <h1>Relatório Financeiro do Semestre {new Date(2025,new Date().getMonth()-5,1).toLocaleString("pt-BR",{month:"short"})} até {new Date().toLocaleDateString("pt-BR",{month:"short"})}</h1>
                </div>
                <div id={styles.divRelatorio}>
                    
                    <div id={styles.topoRelatorio}>
                        <div id={styles.totalArrecadadoDiv}>
                            <div alt="sfa">
                                <p>Receita Bruta:</p>
                                <h3>{receitaBruta.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</h3>
                            </div>
                            <img src="img/arrecadacao.svg" alt="" />
                        </div>
                        <div id={styles.cmvDiv}>
                            <div>
                                <p>Custo das Mercadorias:</p>
                                <h3>{cmv.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</h3>
                            </div>
                            <img src="img/cmv.svg" alt="" />
                        </div>
                        <div id={styles.despesasCorrentesDiv}>
                            <div>
                                <p>Despesas Correntes:</p>
                                <h3>{totalDespesas.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</h3>
                            </div>
                            <img src="img/despesascorrentes.svg" alt="" />
                        </div>
                        <div id={styles.lucroBrutoDiv}>
                            <div>
                                <p>Lucro Bruto:</p>
                                <h3>{lucroBruto.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</h3>
                            </div>
                            <img src="img/lucrobruto.svg" alt="" />
                        </div>
                        <div id={styles.lucroLiquidoDiv}>
                            <div>
                                <p>Lucro Líquido:</p>
                                <h3>{(parseFloat(lucroBruto)-parseFloat(totalDespesas)).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</h3>
                            </div>
                            <img src="img/lucroliquido.svg" alt="" />
                        </div>
                    </div>
                    <div id={styles.graficos}>
                        <LucroLiquidoChart/>
                        <ReceitaCMVChart/>
                        <DespesasChart/>
                        <MargemBrutaChart/>
                        <CurvaABCChart/>                    
                    </div>
                </div>
                
            </div>
        </div>
    )
}
export default RelatorioFinanceiroSemestral