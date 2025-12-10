import { useState,useEffect } from "react"
import styles from "./Home.module.css"
import Menu from "./Menu"
function Home(){
    
    const userLogado = localStorage.getItem("usuarioLogado")
    const [nomeLoja,setNomeLoja] = useState()
    const dados={
        s_email_usuario:userLogado
    }
    const cab={
      method:"POST",
      headers: {
          "Content-Type": "application/json"
      },
      body:JSON.stringify(dados)
    }
    useEffect(()=>{
        fetch("http://127.0.0.1:5000/nomeloja",cab)
        .then(res=>res.json())
        .then(res=>{    
            console.log(res.s_nome_loja)
            setNomeLoja(res.s_nome_loja)
        })
    },[])
    
    return(
        <div id={styles.containerHome}>
            <Menu/> 
            <div id={styles.main}>
                <h1>Início</h1>
                <h3>Bem-vindo! Logado como: {userLogado}.</h3>
                <div id={styles.opcoesMain}>
                    <button className={styles.btnMain} id={styles.btnMain01} onClick={()=>{window.location.href = "/cadastroprodutos"}}><img src="img/cadastrarproduto.png" alt="" />Cadastro de Produtos</button>
                    <button className={styles.btnMain} id={styles.btnMain02}  onClick={()=>{window.location.href = "/cadastroprodutos"}}><img src="img/realizar-venda.png" alt="" />Realizar Venda</button>
                    <button className={styles.btnMain} id={styles.btnMain03}  onClick={()=>{window.location.href = "/cadastroprodutos"}}><img src="img/relatorio.png" alt="" />Relatório</button>
                    <button className={styles.btnMain} id={styles.btnMain04}  onClick={()=>{window.location.href = "/cadastroprodutos"}}><img src="img/detalhes-de-vendas.png" alt="" />Vendas</button>
                </div>
            </div>
            <footer>
                <p>Victor hugo © 2025</p>
            </footer>
        </div>
    )
}

export default Home