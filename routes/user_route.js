var express = require('express');
var url = require('url');
var exe = require('./../connection');
var router = express.Router();

router.get('/',async function(req, res) {
    var sliders = await exe(`SELECT * FROM slider`);
    var trending = await exe(`SELECT *FROM products WHERE product_is_trending='yes'`)  
    res.render('user/home.ejs', { sliders,trending });
});

// router.get('/user/product_men', async function(req, res) {
//     var products =await exe(`SELECT * FROM products WHERE product_for ='male'`);

//     res.render('user/men_products.ejs', { products });
//   });
//   router.get('/user/product_women', async function(req, res) {
//     var products =await exe(`SELECT * FROM products WHERE product_for='female'`);
//     res.render('user/products_women.ejs', { products });
//         });

//     router.get('/user/product_kids', async function(req, res) {
//         var products =await exe(`SELECT * FROM products WHERE product_for='kids'`);
//         res.render('user/products_kids.ejs', { products });
//     });
//     router.get()


router.get('/product_list', async function(req, res) {
    
    var url_data=url.parse(req.url,true).query;
    if(url_data.cat){
        if(url_data.cat =="men"){
            var products = await exe(`SELECT * FROM products WHERE product_for='male'`);
        }
        if(url_data.cat =="women"){
            var products = await exe(`SELECT * FROM products WHERE product_for='female'`);
        }
        if(url_data.cat =="KidBoys"){
            var products = await exe(`SELECT * FROM products WHERE product_for='Kids' AND product_kid_type='Boys'`);
        }
        if(url_data.cat =="KidGirls"){
            var products = await exe(`SELECT * FROM products WHERE product_for='Kids' AND product_kid_type='Girls'`);
        }
    }
    else{
        var products = await exe(`SELECT * FROM products`);
    }   
    
    var packet= {products}
    
    res.render('user/product_list.ejs',packet);
});

module.exports = router;
