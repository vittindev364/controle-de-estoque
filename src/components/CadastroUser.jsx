import { useNavigate } from "react-router-dom"
import styles from "./LoginUser.module.css"
function CadastroUser(){
    const navigate = useNavigate()
    function criarUser(evt){
        evt.preventDefault()
        const dados={
            s_nome_loja:evt.target.elements.txtNome.value,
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
        fetch("http://127.0.0.1:5000/cadastrarusuario",cab)
        .then(res=>{
            if(res.ok){
                navigate("/")
            }else{
                alert("O email informado já está cadastrado! Tente fazer login.")
            }
        })
    }
    return(
        <div id={styles.containerLogin}>
            <h2>Sistema de Cadastro</h2>
            <form action="" onSubmit={criarUser}>
                <div className={styles.campoBox}>
                    <label htmlFor="txtNome">Nome da Loja</label>
                    <input type="text" placeholder="Nome da loja" name="txtNome"/>
                </div>
                <div className={styles.campoBox}>
                    <label htmlFor="txtEmail">E-mail</label>
                    <input type="email" placeholder="name@example.com" name="txtEmail"/>
                </div>
                <div className={styles.campoBox}>
                    <label htmlFor="txtSenha">Senha</label>
                    <input type="password" placeholder="Sua senha" name="txtSenha"/>
                </div>
                <input type="submit" value="Cadastrar"/>
                <div>

                </div>
                <p>Já tem uma conta?<a href="/">Faça login</a></p>
            </form>
        </div>
    )
}

export default CadastroUser