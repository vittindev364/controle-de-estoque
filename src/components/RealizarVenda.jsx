import styles from "./RealizarVenda.module.css"
import Menu from "./Menu"
import { useEffect,useState } from "react"
function RealizarVenda(){
    
    
    const [produtosAdicionadosAtual,setProdutosAdicionadosAtual] = useState([])
    const [resultadoPesq,setResultadoPesq] = useState([])
    const [valorTotalAdd,setValorTotalAdd] = useState("0")
    const [mensagem,setMensagem] = useState()
    useEffect(()=>{
        let total = 0
        produtosAdicionadosAtual.map((el)=>{
            total+=(el.n_quantidade_add*el.n_precovenda_produto)
        })
        total = total.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})
        setValorTotalAdd(total)
    },[produtosAdicionadosAtual])
    function pesquisa(evt){
        evt.preventDefault()
        const nome={
            s_nome_produto:evt.target.elements.txtNome.value
        }
        const cab={
            method:"POST",  
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(nome)
        }
        fetch("http://127.0.0.1:5000/pesqproduto",cab)
        .then(res=>res.json())
        .then(res=>{
            setResultadoPesq(res)
        })
    }
    function adicionarProdutoNaVendaAtual(n_produto_produto,s_nome_produto,n_preco_produto,n_precovenda_produto,n_quantidade_produto){
        if(n_quantidade_produto<=0){
            alert("O produto está esgotado!")
        }else{
            const produto={
                n_produto_produto:n_produto_produto,
                s_nome_produto:s_nome_produto,
                n_preco_produto:n_preco_produto,
                n_precovenda_produto:n_precovenda_produto,
                n_estoque_produto:n_quantidade_produto,
                n_quantidade_add:1
            }
            let jaEstaAdd = false
            produtosAdicionadosAtual.map((el)=>{
                if(el.n_produto_produto==n_produto_produto){
                    jaEstaAdd=true
                }
            })
            if(!jaEstaAdd){
                setProdutosAdicionadosAtual((prev)=>[...prev,produto])
                setResultadoPesq((prev)=>{
                    return prev.filter((produto)=>produto.n_produto_produto!=n_produto_produto)
                })
            }else{
                setMensagem("O Produto já está adicionado!")
            }
        }
        
        
    }
    function removerProduto(id){
        setProdutosAdicionadosAtual((prev) =>
            prev.filter((produto) => produto.n_produto_produto !== id)
        );
    }
    function mudarQuantidadeAdd(tipo,produto){
        if(tipo=="+"){
            setProdutosAdicionadosAtual((prev)=>{
                return prev.map(el=>{
                    if(el.n_quantidade_add<el.n_estoque_produto){
                        if(el.n_quantidade_add>=1){
                            return el.n_produto_produto==produto ? {...el, n_quantidade_add: el.n_quantidade_add+1} : el
                        }else{
                            setMensagem("O produto precisa de no mínimo 1 unidade!")
                        }
                    }else{
                        setMensagem("Você adicionou o estoque inteiro do produto!Não é possivel adicionar mais.")
                    }
                    return el
                })
            })
        }else if(tipo=="-"){
            setProdutosAdicionadosAtual((prev)=>{
                return prev.map(el=>{
                    if(el.n_quantidade_add>1){
                        return el.n_produto_produto==produto ? {...el, n_quantidade_add: el.n_quantidade_add-1} : el
                    }else{
                        setMensagem("O produto precisa de no mínimo 1 unidade!")
                    }
                    return el
                })
            })
        }else{
            alert("Erro")
        }
    }
    async function realizarVenda(){
        const confimarVenda = window.confirm(`Certeza que deseja realizar a venda?
Valor total:${valorTotalAdd}`)
        if(confimarVenda){
            let idUsuarioLogado=null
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
            await fetch("http://127.0.0.1:5000/idusuariologado",cab)
            .then(res=>res.json())
            .then(res=>{
                idUsuarioLogado=res
            })
            const hoje = new Date()
            const dia = String(hoje.getDate()).padStart(2, '0');
            const mes = String(hoje.getMonth() + 1).padStart(2, '0');
            const ano = hoje.getFullYear();
            const dataDB = `${ano}-${mes}-${dia}`
            for(const el of produtosAdicionadosAtual){
                const dados={
                    n_produto_produto:el.n_produto_produto,
                    dt_data_venda:dataDB,
                    n_valortotal_venda:el.n_quantidade_add*el.n_precovenda_produto,
                    n_usuario_usuario:idUsuarioLogado,
                    s_nomeproduto_venda:el.s_nome_produto,
                    n_quantidadeproduto_venda:el.n_quantidade_add,
                    n_custo_produto:el.n_preco_produto,
                    n_custototal_venda:el.n_quantidade_add*el.n_preco_produto,
                    n_lucrototal_venda:(el.n_quantidade_add*el.n_precovenda_produto)-(el.n_quantidade_add*el.n_preco_produto)
                }
                const cab={
                    method:"POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body:JSON.stringify(dados)
                }
                const dadosAtt={
                    n_produto_produto:el.n_produto_produto,
                    novaQuantidade:(el.n_estoque_produto-el.n_quantidade_add)
                }
                const cabAtt={
                    method:"POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body:JSON.stringify(dadosAtt)
                }
                const att = await fetch("http://127.0.0.1:5000/atualizarestoque",cabAtt)

                if(!att.ok){
                    alert("Erro ao realizar venda!")
                    continue
                }

                const realizarVenda = await fetch("http://127.0.0.1:5000/realizarvenda",cab)
                if(realizarVenda.ok){
                    alert("Venda realizada com sucesso!")
                    setProdutosAdicionadosAtual([])
                }else{
                    alert("Erro ao realizar venda!")
                }
            
            }
        }
    }
    return(
        <div id={styles.container}>
            <Menu/>
            <div id={styles.main}>
                <h1>Realizar venda</h1>
                <form id={styles.divPesquisa} onSubmit={pesquisa}>
                    <input type="text" placeholder="Nome do produto" name="txtNome"/>
                    <button type="submit">Pesquisar</button>
                </form>
                
                {resultadoPesq.length > 0 && (
                    <div id={styles.divResultadoPesquisa}>
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nome</th>
                                    <th>Custo</th>
                                    <th>Preco Venda</th>
                                    <th>Estoque</th>
                                    <th>Ação</th>
                                </tr>
                            </thead>
                            <tbody>
                                {resultadoPesq && resultadoPesq.map((el,i)=>(
                                    <tr key={el.n_produto_produto}>
                                        <td>{el.n_produto_produto}</td>
                                        <td>{el.s_nome_produto}</td>
                                        <td>{el.n_preco_produto}</td>
                                        <td>{el.n_precovenda_produto}</td>
                                        <td>{el.n_quantidade_produto}</td>
                                        <td>
                                            <button onClick={()=>adicionarProdutoNaVendaAtual(el.n_produto_produto,el.s_nome_produto,el.n_preco_produto,el.n_precovenda_produto,el.n_quantidade_produto)}>Adicionar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}        
                <div id={styles.divVendaAtual}>
                    <div id={styles.divProdutosAdicionados}>
                        {produtosAdicionadosAtual && produtosAdicionadosAtual.map((el,i)=>(
                            <div className={styles.produtoAdicionado}>
                                <p>{el.n_produto_produto}</p>
                                <p>{el.s_nome_produto}</p>
                                <p>QTD:{el.n_quantidade_add}</p>
                                <p>Valor:{(el.n_precovenda_produto*el.n_quantidade_add).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</p>
                                <div id={styles.divButtonsQTD}>
                                    <button onClick={()=>mudarQuantidadeAdd("+",el.n_produto_produto)}><img src="img/addqtd.png" alt="" /></button>
                                    <button onClick={()=>mudarQuantidadeAdd("-",el.n_produto_produto)}><img src="img/dltqtd.png" alt="" /></button>
                                </div>
                                <button className={styles.btnRemover}><img src="img/remover.png" alt="" onClick={()=>removerProduto(el.n_produto_produto)}/></button>
                            </div>
                        ))}
                    </div>
                    <p id={styles.pTotal}>Total:{valorTotalAdd}</p>
                    <div id={styles.divAcoesVenda}>
                        <button id={styles.btnFinalizarVenda} onClick={realizarVenda}>Finalizar Venda</button>
                        <button id={styles.btnCancelarVenda} onClick={()=>setProdutosAdicionadosAtual([])}>Cancelar Venda</button>
                    </div>
                </div>
                {mensagem && <p className={styles.mensagem}>{mensagem}</p>}
            </div>
            <footer>
                <p>Victor hugo © 2025</p>
            </footer>
        </div>
    )
}
export default RealizarVenda