import styles from "./Estoque.module.css"
import Menu from "./Menu"
import { useEffect, useState } from "react"
function Estoque(){
    const [todosProdutos,setTodosProdutos]=useState([])
    function getTodosProdutos(){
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
            const dados={
                n_usuario_usuario:res
            }
            const cab={
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(dados)
            }
            fetch("http://127.0.0.1:5000/todosprodutos",cab)
            .then(res=>res.json())
            .then(res=>{
                setTodosProdutos(res)
            })
            
        })
    }
    useEffect(()=>{
        getTodosProdutos()
    },[])
    function removerProduto(idproduto){
        const confirmarRemocao = window.confirm("Certeza que deseja remover o produto do estoque?")
        if(confirmarRemocao){
            const dados={
                n_produto_produto:idproduto
            }
            const cab={
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(dados)
            }
            fetch("http://127.0.0.1:5000/removerproduto",cab)
            .then(res=>{
                if(res.ok){
                    alert("Produto removido com sucesso!")
                }else{
                    alert("Erro ao remover produto!")
                }
            })
        }
    }
    function pesquisaProduto(evt){
        evt.preventDefault()
        const dados ={
            s_nome_produto:evt.target.elements.txtNome.value
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/pesqproduto",cab)
        .then(res=>res.json())
        .then(res=>{
            setTodosProdutos(res)
        })
    }
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.main}>
                <div id={styles.headMainEstoque}>
                    <h1>Estoque</h1>
                    <form action="" onSubmit={pesquisaProduto}>
                        <input type="text" placeholder="Nome do produto" id="txtNome"/>
                        <button type="submit">Pesquisar</button>
                    </form>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Estoque</th>
                            <th>Preço de Custo unitário</th>
                            <th>Custo total</th>
                            <th>Preço de Venda</th>
                            <th>Data de entrada</th>
                            <th>Vendas</th>
                            <th>Total vendido</th>
                            <th>Lucro Total</th>
                            <th>Ação</th>
                        </tr>
                    </thead>
                    <tbody>
                        {todosProdutos.map((el)=>(
                            <tr>
                                <td>{el.n_produto_produto}</td>
                                <td>{el.s_nome_produto}</td>
                                <td>{el.n_quantidade_produto}</td>
                                <td>{el.n_preco_produto.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                <td>{el.n_custototal_produto.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                <td>{parseFloat(el.n_precovenda_produto).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                <td>{new Date(el.dt_cadastro_produto).toLocaleDateString("pt-BR")}</td>
                                <td>{el.n_vendas_produto}</td>
                                <td>{(el.n_vendas_produto*el.n_precovenda_produto).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                <td>{Math.max((el.n_vendas_produto*el.n_precovenda_produto)-el.n_custototal_produto,0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</td>
                                <td><button onClick={()=>removerProduto(el.n_produto_produto)} className={styles.btnRemoverProduto}>Remover do estoque</button></td>
                            </tr>
                        ))}
                        
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Estoque