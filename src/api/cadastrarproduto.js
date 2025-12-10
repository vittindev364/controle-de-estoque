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

const cadastrarProduto = async (n_usuario_usuario,s_nome_produto,n_preco_produto,n_precovenda_produto, n_quantidade_produto, dt_cadastro_produto)=>{
    const con = await conectar()

    const valores=[n_usuario_usuario,s_nome_produto,n_preco_produto,n_precovenda_produto, n_quantidade_produto, dt_cadastro_produto,parseFloat(n_quantidade_produto*n_preco_produto)]
    const [result] = await con.query("INSERT INTO produtos (n_usuario_usuario,s_nome_produto,n_preco_produto,n_precovenda_produto, n_quantidade_produto, dt_cadastro_produto,n_custototal_produto) VALUES (?,?,?,?,?,?,?)",valores)
    return result.insertId
}


module.exports={cadastrarProduto}