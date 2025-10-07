const passport = require('passport');

const localStrategy = require('passport-local').Strategy;

const Admin = require('../models/Admin');

passport.use(new localStrategy({
    usernameField : 'email'
}, async function(email,password,done){
        console.log(email,password);
        let adminRecord = await Admin.findOne({email:email});
        if(adminRecord){
            if(adminRecord.password == password){
                return done(null,adminRecord);
            }
            else{
                return done(null,false);
            }
        }
        else{
            return done(null,false);
        }
}))

passport.serializeUser(function(admin,done){
    return done(null,admin.id);
})

passport.deserializeUser(async function(id,done){
    let adminRecord = await Admin.findById(id);
   
    if(adminRecord){
        return done(null,adminRecord);
    }
    else{
        return done(null,false);
    }
})


passport.checkauthentication = function(req,res,next) {
    console.log("Testing:"+req.isAuthenticated());
    if(req.isAuthenticated()){
        return next()
    }
    else{
        return res.redirect('/');
    }
}

passport.setAuthenticatedUser = function(req,res,next){
    if(req.isAuthenticated()){
        res.locals.user = req.user;
    }
    next();
}

module.exports = passport;