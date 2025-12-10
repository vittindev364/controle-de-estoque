import styles from "./Menu.module.css"
import { useState,useEffect } from "react"
function Menu(){
    const [nomeLoja,setNomeLoja] = useState("")
    function sairDaConta(){
        localStorage.removeItem("token")
        localStorage.removeItem("usuarioLogado")
        window.location.reload()
    }
    useEffect(()=>{
        const dados={
            s_email_usuario:localStorage.getItem("usuarioLogado")
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type": "application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/nomedaloja",cab)
        .then(res=>res.text())
        .then(res=>{
            setNomeLoja(res)
        })
    },[])
        
    return(
        <div id={styles.menu}>
            <h1 onClick={()=>window.location.href = "/home"}>{nomeLoja}</h1>
            <p id={styles.menuTxt}>MENU</p>
            <div id={styles.optionsMenu}>
                <div className={styles.opcMenu} id={styles.opcMenu01}>
                    <img src="img/cadastrarproduto.png" alt=""/><a href="/cadastroprodutos">Cadastro de Produtos</a>
                </div>
                <div className={styles.opcMenu} id={styles.opcMenu02}>
                    <img src="img/detalhes-de-vendas.png" alt="" /><a href="/vendas">Vendas</a>
                </div>
                <div className={styles.opcMenu} id={styles.opcMenu03}>
                    <img src="img/realizar-venda.png" alt="" /><a href="/realizarvenda">Realizar Venda</a>
                </div>
                <div className={styles.opcMenu} id={styles.opcMenu04}>
                    <img src="img/despesas.png" alt="" /><a href="/despesas">Despesas</a>
                </div>
                <div className={styles.opcMenu} id={styles.opcMenu05}> 
                    <img src="img/relatorio.png" alt="" /><a href="/relatorio">Relatório</a>
                </div>
                <div className={styles.opcMenu} id={styles.opcMenu06}> 
                    <img src="img/estoque.png" alt="" /><a href="/estoque">Estoque</a>
                </div>
            </div>
            <button id={styles.btnSair} onClick={sairDaConta}><img src="img/sair.png" alt="" />Sair</button>
        </div>
    )
}
export default Menu