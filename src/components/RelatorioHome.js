import styles from "./RelatorioHome.module.css"
import Menu from "./Menu"
function RelatorioHome(){
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.btnDiv}>
                <button id={styles.financeiro} onClick={()=>window.location.href="/gerarrelatorio"}>Relatório Financeiro <img src="img/financeiro.png" alt="" /></button>
                <button id={styles.entradas} onClick={()=>window.location.href="/entradas"}>Relatório De Entradas <img src="img/entradas.png" alt="" /></button>
                <button id={styles.vendas} onClick={()=>window.location.href="/vendas"}>Relatório De Vendas <img src="img/entrada-e-saida.png" alt="" /></button>
            </div>
        </div>
    )
}
export default RelatorioHome