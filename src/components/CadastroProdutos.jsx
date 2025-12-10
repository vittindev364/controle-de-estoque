import styles from "./CadastroProdutos.module.css"
import Menu from "./Menu"
import { useState } from "react"
function CadastroProdutos(){
    function criarProduto(evt){
        evt.preventDefault()
        const user = localStorage.getItem("usuarioLogado")
        const dados={
            s_email_usuario:user,
        }
        const cab={
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/idusuariologado",cab)
        .then(res=>res.json())
        .then(res=>{
            const hoje = new Date()
            const dia = String(hoje.getDate()).padStart(2, '0');
            const mes = String(hoje.getMonth() + 1).padStart(2, '0');
            const ano = hoje.getFullYear();
            const dataDB = `${ano}-${mes}-${dia}`
            const dados={
                n_usuario_usuario:res,
                s_nome_produto:evt.target.elements.nome_produto.value,
                n_preco_produto:evt.target.elements.preco_produto.value,
                n_precovenda_produto:evt.target.elements.preco_venda_produto.value,
                n_quantidade_produto:evt.target.elements.quantidade_produto.value,
                dt_cadastro_produto:dataDB
            }
            const cab={
                method:"POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body:JSON.stringify(dados)
            }
            const precoCompra = parseFloat(evt.target.elements.preco_produto.value);
            const precoVenda = parseFloat(evt.target.elements.preco_venda_produto.value);

            const mgLucro = ((precoVenda-precoCompra)/precoVenda)*100
            let custoCompraTotal = precoCompra*parseFloat(dados.n_quantidade_produto)
            let custoCompraTotalFormat = custoCompraTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            let receitaVendaTotal = precoVenda*parseFloat(dados.n_quantidade_produto)
            let receitaVendaTotalFormat =  receitaVendaTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            let lucroTotal = parseFloat(receitaVendaTotal-custoCompraTotal)
            lucroTotal =  lucroTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            const confirmar = window.confirm(`Certeza que deseja cadastrar o produto?
Margem de lucro: ${mgLucro.toFixed(2)}%
Custo total de compra: ${custoCompraTotalFormat}
Receita de venda total: ${receitaVendaTotalFormat}
Lucro Total: ${lucroTotal}`)

            if(confirmar){
                fetch("http://127.0.0.1:5000/cadastrarproduto",cab)
                .then(res=>{
                    if(!res.ok){
                        alert("Erro ao cadastrar produto!")
                        // throw new Error("Erro ao cadastrar produto!")
                    }
                    return res.json()
                })
                .then(res=>{
                    const dados={
                        n_produto_produto:res,
                        s_nome_produto:evt.target.elements.nome_produto.value,
                        n_valortotal_entrada:parseFloat(evt.target.elements.preco_produto.value)*parseInt(evt.target.elements.quantidade_produto.value),
                        n_quantidade_entrada:evt.target.elements.quantidade_produto.value,
                        s_fornecedor_entrada:evt.target.elements.fornecedor_produto.value
                    }
                    const cab={
                        method:"POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body:JSON.stringify(dados)
                    }
                    fetch("http://127.0.0.1:5000/registrarentrada",cab)
                    .then(res=>{
                        if(res.ok){
                            alert("Produto cadastrado com sucesso!")
                            evt.target.reset()
                        }else{
                            alert("Erro ao cadastrar produto")
                        }
                    })
                })
            }else{
                return null
            }
            
        })
        
        
        
    }
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.mainCadastroProdutos}>
                <h1>Cadastro de Produtos</h1>
                <form action="" id={styles.formCadastrarProduto} onSubmit={criarProduto}>
                    <div className={styles.inputBox}>
                        <label htmlFor="nome_produto">Nome do Produto</label>
                        <input type="text" name="nome_produto"/>
                    </div>
                    <div className={styles.inputBox}>
                        <label htmlFor="preco_produto">Custo/Preço de Compra</label>
                        <input type="number" name="preco_produto"/>
                    </div>
                    <div className={styles.inputBox}>
                        <label htmlFor="preco_venda_produto">Preço de Venda</label>
                        <input type="number" name="preco_venda_produto"/>
                    </div>
                    <div className={styles.inputBox}>
                        <label htmlFor="quantidade_produto">Quantidade</label>
                        <input type="number" name="quantidade_produto"/>
                    </div>
                    <div className={styles.inputBox}>
                        <label htmlFor="fornecedor_produto">Fornecedor</label>
                        <input type="text" name="fornecedor_produto"/>
                    </div>
                    <input type="submit" value="Cadastrar" />
                </form>
            </div>
            
        </div>
        
        
    )
}
export default CadastroProdutos