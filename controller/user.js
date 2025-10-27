const User = require("../models/user.js");

module.exports.renderSignUpForm = (req,res)=>{
    res.render("user/signup");
}

module.exports.signup = async(req,res)=>{
    try{
        let {username,email,password} = req.body;
         const newUser = new User({email,username}) 
        let registeredUser = await User.register(newUser,password)
        req.login(registeredUser,(err)=>{
            if(err) return next(err);
            
            req.flash("success","Welcome to Wanderlust!");
            res.redirect("/listings");
        })
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginForm = (req,res)=>{
    res.render("user/login");
}

module.exports.Login = async(req,res)=>{
    req.flash("success","Welcome back!");
    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logout = (req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Logged out successfully!");
        res.redirect("/listings");
    });
}