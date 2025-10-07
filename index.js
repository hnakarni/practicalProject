const express = require('express');

const port = 8001;

const app = express();

const flash = require('connect-flash');

const path = require('path');

const db = require('./config/mongoose');

const cookieParser = require('cookie-parser');

const session  = require('express-session');
const passport = require('passport');
const localSt = require('./config/passport-local-strategy');

const flashConnect = require('./config/flashConnect');

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(flash());

app.use(express.urlencoded());
app.use(express.static(path.join(__dirname,'assets')));
app.use("/uploads",express.static(path.join(__dirname,'uploads')));

app.use(cookieParser());

app.use(session({
    name : "testing",
    secret : "test-project",
    saveUninitialized : false,
    resave : true,
    cookie : {
        maxAge : 100*100*60
    }
}))

app.use(passport.session())
app.use(passport.initialize());
app.use(passport.setAuthenticatedUser);
app.use(flashConnect.setFlash);

app.use('/',require('./routes/admin'));

app.listen(port, (err)=>{
    if(err){
        console.log(err);
        return false;
    }
    console.log(`server is running on port:${port}`);
})