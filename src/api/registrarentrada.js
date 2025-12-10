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

const registrarEntrada = async (n_produto_produto,n_valortotal_entrada,s_nome_produto,n_quantidade_entrada,s_fornecedor_entrada)=>{
    const con = await conectar()
    const hoje = new Date()
    const ano = hoje.getFullYear()
    const mes = String(hoje.getMonth()+1).padStart(2,"0")
    const dia = String(hoje.getDate()).padStart(2,"0")
    const data = `${ano}-${mes}-${dia}`
    const valores = [s_nome_produto,n_produto_produto,n_quantidade_entrada,data,n_valortotal_entrada,s_fornecedor_entrada]
    await con.query("INSERT INTO entrada (s_nome_produto,n_produto_produto,n_quantidade_entrada,dt_data_entrada,n_valortotal_entrada,s_fornecedor_entrada) VALUES (?,?,?,?,?,?)",valores)
}


module.exports={registrarEntrada}