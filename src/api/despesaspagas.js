const jwt = require("jsonwebtoken");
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

const despesasPagas= async (inicio,fim)=>{
    const con = await conectar()
    const valores=[inicio,fim]
    console.log("oka")
    const [result] = await con.query("SELECT * FROM despesa WHERE s_status_despesa='Paga' AND dt_datapagamento_despesa BETWEEN ? AND ?",valores)
    console.log(result)
    return result
}


module.exports={despesasPagas}