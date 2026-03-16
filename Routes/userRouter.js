
const express = require('express');
const user = express.Router();
const path = require('path');
const rootdir = require('../utils/file');


user.get('/', (req, res, next) => {
    console.log("Homepage");
    res.sendFile(path.join(rootdir, 'views', 'homepage.html'));
});
module.exports = user;
