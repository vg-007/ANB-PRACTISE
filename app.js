//Core Modules
const path = require('path');

//External Modules
const express = require('express')
const app = express();
const bodyParser = require('body-parser');

//Local Modules
const rootdir=require('./utils/file')
const userRouter = require('./Routes/userRouter');
const hostRouter = require('./Routes/hostRouter');


app.use(userRouter);
app.use(hostRouter);

//Error Page
app.use((req, res, next) => {
    console.log('404:Page not Found');
    res.status(404).sendFile(path.join(rootdir, 'views', '404pg.html'));
})





//SERVER CREATION
const port = 3007;
app.listen(port, () => {
    console.log(`You server is at http://localhost:${port}`);
})