import styles from "./RelatorioFinanceiro.module.css"
import Menu from "./Menu"
function RelatorioFinanceiro(){
    function gerarRelatorio(evt){
        evt.preventDefault()
        const selecionado = evt.target.elements.tipoRelatorio.value
        if(selecionado==""){
            alert("Selecione uma opção!")
        }else{
            if(selecionado=="Mensal"){
                window.location.href="/relatoriofinancmensal"
            }else if(selecionado=="Trimestral"){
                window.location.href="/relatoriofinanctrimestral"
            }else if(selecionado=="Semestral"){
                window.location.href="/relatoriofinancsemestral"
            }else if(selecionado=="Anual"){
                window.location.href="/relatoriofinancanual"
            }else{
                alert("Erro!")
            }
        }
    }
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.main}>
                <h1>Gerar Relatório</h1>
                <form action="" onSubmit={gerarRelatorio}>
                    <select name="" id="tipoRelatorio">
                        <option value="" selected disabled>Selecione o tipo de relatório</option>
                        <option value="Mensal">Mensal</option>
                        <option value="Trimestral">Trimestral</option>
                        <option value="Semestral">Semestral</option>
                        <option value="Anual">Anual</option>
                    </select>
                    <input type="submit" value="Gerar Relatório" />
                </form>
            </div>
        </div>
    )
}   
export default RelatorioFinanceiro