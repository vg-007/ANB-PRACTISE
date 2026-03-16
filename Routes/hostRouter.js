const express = require('express');
const host = express.Router();
const path = require('path');
const rootdir=require('../utils/file');

host.get('/add-home', (req, res,next)=>{
    console.log('Registration Page');
    res.sendFile(path.join(rootdir, 'views', 'Registerpg.html'));
});
host.post('/add-home',(req,res,next)=>{
    console.log('Complete Registration');
    res.sendFile(path.join(rootdir,'views','completedpg.html'));
});
module.exports = host;