var express = require('express');
var bodyparser =require('body-parser');
var url =require('url');
var util=require("util");
var admin_route=require('./routes/admin_route');
var user_route=require('./routes/user_route');
var admin_login=require('./routes/admin_login');    
var auth_route=require('./routes/auth_route');    
var session = require('express-session');
var upload=require('express-fileupload');
var app = express();

app.use(bodyparser.urlencoded({extended:true}));
app.use(upload());
app.use(express.static("public/"));

app.use(session({
    secret:'abcdefg',
    resave:true,
    saveUninitialized:true
}))

// Middleware to expose session user to all EJS templates
app.use(function(req, res, next) {
    res.locals.user = req.session.user || null;
    next();
});

app.use('/admin',admin_route);
app.use('/',user_route);
app.use('/admin_login',admin_login);
app.use('/',auth_route);


app.listen(1000, function() {
    console.log("Server is running on http://localhost:1000");
});