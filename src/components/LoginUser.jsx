import styles from "./LoginUser.module.css"
import { useNavigate } from "react-router-dom"
function LoginUser(){
    const navigate = useNavigate()
    function login(evt){
        evt.preventDefault()
        const dados={
            s_email_usuario:evt.target.elements.txtEmail.value,
            s_senha_usuario:evt.target.elements.txtSenha.value
        }
        const cab={
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/loginusuario",cab)
        .then(res=>{
            if(res.ok){
                return res.json()
            }
        })
        .then(data=>{
            try{
                localStorage.setItem("token", data.token); // pega token do JSON
                localStorage.setItem("usuarioLogado", dados.s_email_usuario)
                navigate("/home")
            }catch(err){
                alert("Usuário ou senha incorretos!")
            }
            
        })

    }
    return(
        <div id={styles.containerLogin}>
            <h2>Sistema de Login</h2>
            <form action="" onSubmit={login}>
                <div className={styles.campoBox}>
                    <label htmlFor="txtEmail">E-mail</label>
                    <input type="email" placeholder="name@example.com" name="txtEmail"/>
                </div>
                <div className={styles.campoBox}>
                    <label htmlFor="txtSenha">Senha</label>
                    <input type="password" placeholder="Sua senha" name="txtSenha"/>
                </div>
                <input type="submit" value="Logar"/>
                <div id={styles.formFooter}>
                    <p>Não tem uma conta?</p>
                    <a href="/cadastro">Cadastre-se</a>
                </div>
                
            </form>
        </div>
    )
}

export default LoginUser