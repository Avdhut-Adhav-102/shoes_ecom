var express = require('express');
var exe = require('./../connection');
var router = express.Router();

// Admin Home
router.get('/', function(req, res) {
    res.render('admin/home.ejs');
});

// Product Users Page
router.get('/user', async function(req, res) {
    var users = await exe(`SELECT user_id, username, email, created_at FROM users`);
    res.render('admin/user.ejs', { users });
});

// Product Brands Page
router.get('/product_brands', async function(req, res) {
    var brands = await exe(`SELECT * FROM product_brands`);
    res.render('admin/product_brands.ejs', { brands }); // match with EJS loop variable
});

// Save Product Brand
router.post('/save_product_brand', async function(req, res) {
    var name = req.body.product_brand_name; // fixed field name
    var sql = `INSERT INTO product_brands (product_brand_name) VALUES (?)`;
    await exe(sql, [name]);
    res.redirect('/admin/product_brands');
});

// Product Styles Page
router.get('/product_styles', async function(req, res) {
    var styles = await exe(`SELECT * FROM product_styles`);
    res.render('admin/product_styles.ejs', { styles });
});

router.post('/save_product_style', async function(req, res) {
        if(req.files){
            var filename =new Date().getTime() + req.files.product_style_image.name;
            req.files.product_style_image.mv('./public/styles/' + filename)
        }
           else{
                var filename="";
           }
        

           
    var name = req.body.product_style_name;     
    var sql = `INSERT INTO product_styles (product_style_name,product_style_image) VALUES (?,?)`;
    await exe(sql, [name, filename]);     
    res.redirect('/admin/product_styles');

});

router.get('/product_types', async function(req, res) {
    var types = await exe(`SELECT * FROM product_types`);
    res.render('admin/product_types.ejs', { types });
});


router.post('/save_product_type', async function(req, res) {
    if(req.files){
        var filename =new Date().getTime() + req.files.product_type_image.name;
        req.files.product_type_image.mv('./public/types/' + filename)
    }
       else{
            var filename="";
       }
    
    var name = req.body.product_type_name;      
    var sql = `INSERT INTO product_types (product_type_name,product_type_image) VALUES (?,?)`;
    await exe(sql, [name, filename]);     
    res.redirect('/admin/product_types');
});

router.get('/add_products', async function(req, res) {
    var brands = await exe(`SELECT * FROM product_brands`);
    var styles = await exe(`SELECT * FROM product_styles`); 
    var types = await exe(`SELECT * FROM product_types`);
    res.render('admin/add_products.ejs', { brands, styles, types });
   
});

router.post('/save_product', async function(req, res) {
    var filename = "";
    if(req.files && req.files.product_main_image){
        filename = new Date().getTime() + req.files.product_main_image.name;
        req.files.product_main_image.mv('./public/products/' + filename);
    }

    var name = req.body.product_name;
    var market_price = req.body.product_market_price;
    var price = req.body.product_price;
    var brand = req.body.product_brand_id;
    var style = req.body.product_style_id;
    var type = req.body.product_type_id;
    var is_trending = req.body.product_is_trending;
    var product_for = req.body.product_for;
    var kid_type = req.body.product_kid_type;
    var stock = req.body.product_stock;
    var color = req.body.product_color;
    var description = req.body.product_description;

    // Adjust SQL and fields as per your DB schema
    var sql = `INSERT INTO products (
        product_name, product_market_price, product_price, product_brand_id, product_style_id, product_type_id, product_is_trending, product_for, product_kid_type, product_stock, product_color, product_main_image, product_description
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await exe(sql, [
        name, market_price, price, brand, style, type, is_trending, product_for, kid_type, stock, color, filename, description
    ]);
    
    
    

    res.redirect('/admin/product_list');
});

router.get('/product_list', async function(req, res) {  
   var products= await exe(`SELECT * FROM products`);
   
   res.render('admin/product_list.ejs', { products });
});

router.get('/slider_images', async function(req, res) {
     
    var sliders = await exe('SELECT * FROM slider');
    res.render('admin/slider_images.ejs', { sliders });
});

router.post('/save_slider', async function(req, res) {
    if(req.files){
        var filename =new Date().getTime() + req.files.slider_image.name;
        req.files.slider_image.mv('./public/sliders/' + filename)
    }
       else{
            var filename="";
       }
    var d =req.body;
    var sql = `INSERT INTO slider (slider_title,slider_image,slider_description,slider_button_text,slider_button_link) VALUES (?, ?, ?, ?, ?)`;
    await exe(sql, [d.slider_title,filename, d.slider_description, d.slider_button_text, d.slider_button_link]);     
    res.redirect('/admin/slider_images');

    res.send(req.body);
});
        

module.exports = router;
