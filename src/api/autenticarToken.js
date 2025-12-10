const jwt = require("jsonwebtoken")
function autenticarToken(req,res,next){
    const authHead = req.headers["authorization"]
    const token = authHead && authHead.split(" ")[1]

    if(!token){
        return res.status(401).json({error:"Token não informado"})
    }

    jwt.verify(token,"segredo_super_secreto",(err,user)=>{
        if(err){
            res.status(403).json({error:"Token inválido ou expirado"})
        }
        res.user=user
        next()
    })
    
}

module.exports = autenticarToken;