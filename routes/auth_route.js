var express = require('express');
var crypto = require('crypto');
var exe = require('./../connection');
var router = express.Router();

// Helper functions for secure password hashing
function generateSalt() {
    return crypto.randomBytes(16).toString('hex');
}

function hashPassword(password, salt) {
    return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}

// GET Registration Page
router.get('/register', function(req, res) {
    // If already logged in, redirect to home
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('user/register.ejs', { error: null, success: null, form: {} });
});

// POST Registration Page
router.post('/register', async function(req, res) {
    var username = req.body.username ? req.body.username.trim() : '';
    var email = req.body.email ? req.body.email.trim() : '';
    var password = req.body.password ? req.body.password : '';
    var confirmPassword = req.body.confirm_password ? req.body.confirm_password : '';

    var formValues = { username, email };

    if (!username || !email || !password || !confirmPassword) {
        return res.render('user/register.ejs', { 
            error: 'All fields are required.', 
            success: null, 
            form: formValues 
        });
    }

    if (password !== confirmPassword) {
        return res.render('user/register.ejs', { 
            error: 'Passwords do not match.', 
            success: null, 
            form: formValues 
        });
    }

    if (password.length < 6) {
        return res.render('user/register.ejs', { 
            error: 'Password must be at least 6 characters long.', 
            success: null, 
            form: formValues 
        });
    }

    try {
        // Check if user already exists
        var existing = await exe('SELECT * FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.render('user/register.ejs', { 
                error: 'An account with this email already exists.', 
                success: null, 
                form: formValues 
            });
        }

        // Create user
        var salt = generateSalt();
        var hash = hashPassword(password, salt);

        var sql = 'INSERT INTO users (username, email, password_hash, password_salt) VALUES (?, ?, ?, ?)';
        await exe(sql, [username, email, hash, salt]);

        // Redirect to login with success message
        res.render('user/login.ejs', { 
            error: null, 
            success: 'Registration successful! Please log in.', 
            form: { email } 
        });

    } catch (err) {
        console.error('Registration error:', err.message);
        res.render('user/register.ejs', { 
            error: 'An error occurred during registration. Please try again.', 
            success: null, 
            form: formValues 
        });
    }
});

// GET Login Page
router.get('/login', function(req, res) {
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('user/login.ejs', { error: null, success: null, form: {} });
});

// POST Login Page
router.post('/login', async function(req, res) {
    var email = req.body.email ? req.body.email.trim() : '';
    var password = req.body.password ? req.body.password : '';

    var formValues = { email };

    if (!email || !password) {
        return res.render('user/login.ejs', { 
            error: 'Please fill in all fields.', 
            success: null, 
            form: formValues 
        });
    }

    try {
        var users = await exe('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.render('user/login.ejs', { 
                error: 'Invalid email or password.', 
                success: null, 
                form: formValues 
            });
        }

        var user = users[0];
        var hash = hashPassword(password, user.password_salt);

        if (hash !== user.password_hash) {
            return res.render('user/login.ejs', { 
                error: 'Invalid email or password.', 
                success: null, 
                form: formValues 
            });
        }

        // Set session user
        req.session.user = {
            id: user.user_id,
            username: user.username,
            email: user.email
        };

        res.redirect('/');

    } catch (err) {
        console.error('Login error:', err.message);
        res.render('user/login.ejs', { 
            error: 'An error occurred during login. Please try again.', 
            success: null, 
            form: formValues 
        });
    }
});

// GET Logout
router.get('/logout', function(req, res) {
    req.session.destroy(function(err) {
        if (err) {
            console.error('Error destroying session:', err.message);
        }
        res.redirect('/');
    });
});

module.exports = router;
