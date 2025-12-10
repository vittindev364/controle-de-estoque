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

const pagarDespesa = async (n_despesa_despesa)=>{
    const con = await conectar()
    const hoje = new Date()
    const ano = hoje.getFullYear()
    const mes = String(hoje.getMonth()+1).padStart(2,"0")
    const dia = String(hoje.getDate()).padStart(2,"0")
    const data = `${ano}-${mes}-${dia}`
    const valores=[data,n_despesa_despesa]
    await con.query("UPDATE despesa SET s_status_despesa='Paga',dt_datapagamento_despesa=? WHERE n_despesa_despesa=?",valores)
}


module.exports={pagarDespesa}