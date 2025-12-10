const bcrypt = require('bcrypt');
const conectar = () =>{
    if(global.conexao && global.conexao!="disconnected"){
        return global.conexao
    }
    const mysql = require("mysql2/promise")
    const con = mysql.createConnection({
        host:"localhost",
        user:"root",
        password:"6431",
        database:"estoque",
    })
    console.log("connected!")
    global.conexao = con
    return con
}

const realizarVenda = async (n_produto_produto,dt_data_venda,n_valortotal_venda,n_usuario_usuario,s_nomeproduto_venda,n_quantidadeproduto_venda,n_custo_produto,n_custototal_venda,n_lucrototal_venda)=>{
    const con = await conectar()
    const valores = [n_produto_produto,dt_data_venda,n_valortotal_venda,n_usuario_usuario,s_nomeproduto_venda,n_quantidadeproduto_venda,n_custo_produto,n_custototal_venda,n_lucrototal_venda]
    const valores2 = [parseInt(n_quantidadeproduto_venda),n_produto_produto]
    await con.query("INSERT INTO venda (n_produto_produto,dt_data_venda,n_valortotal_venda,n_usuario_usuario,s_nomeproduto_venda,n_quantidadeproduto_venda,n_custo_produto,n_custototal_venda,n_lucrototal_venda) VALUES (?,?,?,?,?,?,?,?,?)",valores)
    const result = await con.query("UPDATE produtos SET n_vendas_produto=n_vendas_produto+? WHERE n_produto_produto=?",valores2)
    console.log(valores2);
}


module.exports={realizarVenda}