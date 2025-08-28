let jwt = require('jsonwebtoken')

module.exports.isLoggedIn = (req, res, next) => {
    if(!req.cookies.token){
        return res.redirect('/users/login')
    }
    else{
        let data = jwt.verify(req.cookies.token, process.env.JWT_KEY)
        req.user = data
        next()
    }
}