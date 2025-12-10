const express = require("express")
const cors = require("cors")
const app = express()
const autenticarToken = require("./autenticarToken")
app.use(cors())
app.use(express.json())

app.post("/cadastrarusuario",async(req,res)=>{
    const cadastraruser = require("./cadastraruser")
    const s_email_usuario = req.body.s_email_usuario
    const s_senha_usuario = req.body.s_senha_usuario
    const s_nome_loja = req.body.s_nome_loja
    try{
        await cadastraruser.cadastrarUser(s_email_usuario,s_senha_usuario,s_nome_loja)
        res.status(200).send("Usuário criado com sucesso!")
    }catch(err){
        console.log(err)
        res.status(400).send("Erro ao criar usuário!")
    }
})

app.post("/loginusuario",async(req,res)=>{
    const loginusuario = require("./loginusuario")
    const s_email_usuario = req.body.s_email_usuario
    const s_senha_usuario = req.body.s_senha_usuario
    try{
        const token = await loginusuario.loginUsuario(s_email_usuario,s_senha_usuario)
        res.status(200).json({token})
    }catch(err){
        console.log(err)
        res.status(400).send("Email ou senha incorretos!")
    }
})
app.post("/idusuariologado", async (req, res) => {
    const email = req.body.s_email_usuario
    const idusuariologado = require("./idusuariologado")
    const idUsuarioLogadoo= await idusuariologado.idUsuarioLogado(email)
    res.status(200).send(idUsuarioLogadoo)
});
app.post("/cadastrarproduto", async (req, res) => {
    const usuarioVinculado = req.body.n_usuario_usuario
    const nome = req.body.s_nome_produto
    const preco = req.body.n_preco_produto
    const precoVenda = req.body.n_precovenda_produto
    const quantidade = req.body.n_quantidade_produto
    const dataCadastro = req.body.dt_cadastro_produto

    const cadastrarproduto = require("./cadastrarproduto")
    const id = await cadastrarproduto.cadastrarProduto(usuarioVinculado,nome,preco,precoVenda,quantidade,dataCadastro)
    res.status(200).send(id)
    // try{
    //     const [result] = await cadastrarproduto.cadastrarProduto(usuarioVinculado,nome,preco,precoVenda,quantidade,dataCadastro)
    //     res.status(200).send(result.insertId)
    // }catch(err){
    //     res.status(400).send(err)
    // }
});
app.post("/nomedaloja", async (req, res) => {
    const email = req.body.s_email_usuario
    const nomedaloja = require("./nomedaloja")
    const nomelj = await nomedaloja.nomeLoja(email)
    res.status(200).send(nomelj)
});
app.post("/pesqproduto",async(req,res)=>{
    const pesqproduto = require("./pesqproduto")
    const s_nome_produto = req.body.s_nome_produto
    const resultado = await pesqproduto.pesqProduto(s_nome_produto)
    res.status(200).send(resultado)
})
app.post("/realizarvenda",async(req,res)=>{
    const n_produto_produto = req.body.n_produto_produto
    const dt_data_venda = req.body.dt_data_venda
    const n_valortotal_venda = req.body.n_valortotal_venda
    const n_usuario_usuario = req.body.n_usuario_usuario
    const s_nomeproduto_venda = req.body.s_nomeproduto_venda
    const n_quantidadeproduto_venda = req.body.n_quantidadeproduto_venda
    const n_custo_produto = req.body.n_custo_produto
    const n_custototal_venda = req.body.n_custototal_venda
    const n_lucrototal_venda = req.body.n_lucrototal_venda
    const realizarvenda = require("./realizarvenda")
    try{
        await realizarvenda.realizarVenda(n_produto_produto,dt_data_venda,n_valortotal_venda,n_usuario_usuario,s_nomeproduto_venda,n_quantidadeproduto_venda,n_custo_produto,n_custototal_venda,n_lucrototal_venda)
        res.status(200).send("Venda realizada com sucesso!")
    }catch(err){
        res.status(400).send("Erro ao realizar venda.")
        console.log(err)
    }
    
})
app.post("/atualizarestoque",async (req,res)=>{
    const atualizarestoque = require("./atualizarestoque")
    const n_produto_produto = req.body.n_produto_produto
    const novaQuantidade = req.body.novaQuantidade
    try{
        await atualizarestoque.atualizarEstoque(n_produto_produto,novaQuantidade)
        res.status(200).send("Estoque atualizado!")
    }catch(err){
        res.status(400).send("Falha ao atualizar o estoque do produto")
        console.log(err)
    }
    
})
app.get("/todasvendas",async(req,res)=>{
    const todasvendas = require("./todasvendas")
    const resultado = await todasvendas.todasVendas()
    res.status(200).send(resultado)
})
app.post("/todosprodutos",async(req,res)=>{
    const todosprodutos = require("./todosprodutos")
    const user = req.body.n_usuario_usuario
    const resultado = await todosprodutos.todosProdutos(user)
    res.status(200).send(resultado)
})
app.post("/removerproduto",async(req,res)=>{
    const removerproduto = require("./removerproduto")
    const n_produto_produto = req.body.n_produto_produto
    try{
        await removerproduto.removerProduto(n_produto_produto)
        res.status(200).send("Produto removido!")
    }catch(err){
        res.status(400).send(err)
    }
})
app.post("/cadastrardespesa",async(req,res)=>{
    const n_usuario_usuario = req.body.n_usuario_usuario
    const s_nome_despesa = req.body.s_nome_despesa
    const n_valor_despesa = req.body.n_valor_despesa
    const s_status_despesa = req.body.s_status_despesa
    const dt_datacadastro_despesa = req.body.dt_datacadastro_despesa
    const cadastrardespesa = require("./cadastrardespesa")
    try{
        await cadastrardespesa.cadastrarDespesa(n_usuario_usuario,s_nome_despesa,n_valor_despesa,s_status_despesa,dt_datacadastro_despesa)
        res.status(200).send("Despesa cadastrada com sucesso!")
    }catch(err){
        res.status(400).send(err)
    }
})
app.get("/despesaspendentes",async(req,res)=>{
    const despesaspendentes=require("./despesaspendentes")
    const resultado = await despesaspendentes.despesasPendentes()
    res.status(200).send(resultado)
})
app.post("/pagardespesa",async(req,res)=>{
    const pagardespesa = require("./pagardespesa")
    const n_despesa_despesa = req.body.n_despesa_despesa
    await pagardespesa.pagarDespesa(n_despesa_despesa)
    res.status(200).send("Despesa paga!")
})
app.post("/despesaspagas",async(req,res)=>{
    const despesaspagas=require("./despesaspagas")
    const inicio = req.body.dataInicio
    const fim = req.body.dataFim
    const resultado = await despesaspagas.despesasPagas(inicio,fim)
    res.status(200).send(resultado)
})
app.post("/registrarentrada",async(req,res)=>{
    const registrarentrada = require("./registrarentrada")
    const n_produto_produto = req.body.n_produto_produto
    const n_valortotal_entrada = req.body.n_valortotal_entrada
    const s_nome_produto = req.body.s_nome_produto
    const n_quantidade_entrada = req.body.n_quantidade_entrada
    const s_fornecedor_entrada = req.body.s_fornecedor_entrada
    await registrarentrada.registrarEntrada(n_produto_produto,n_valortotal_entrada,s_nome_produto,n_quantidade_entrada,s_fornecedor_entrada)
    res.status(200).send("Entrada registrada!")
})
app.get("/todasentradas",async(req,res)=>{
    const todasentradas = require("./todasentradas")
    const resultado = await todasentradas.todasEntradas()
    res.status(200).send(resultado)
})
app.post("/pegardadosvendas",async(req,res)=>{
    const pegardadosvendas = require("./pegardadosvendas")
    const dataInicio = req.body.dataInicio
    const dataFim = req.body.dataFim
    const result =await  pegardadosvendas.pegarDadosVendas(dataInicio,dataFim)
    res.status(200).send(result)
})
app.post("/pegartotaldespesas",async(req,res)=>{
    const pegartotaldespesas = require("./pegartotaldespesas")
    const inicio = req.body.dataInicio
    const fim = req.body.dataFim
    const result =await  pegartotaldespesas.pegarTotalDespesas(inicio,fim)
    res.status(200).send(result)
})
app.listen(5000,()=>{console.log("Servidor rodando...")})