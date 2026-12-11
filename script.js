// Imports
require("dotenv").config();

const express = require('express');
const server = express();
const jsend = require('jsend');

// reserved port
const PORT = process.env.PORT ?? 4000 ; 

// midllewares
server.use(express.json());
server.use(jsend.middleware);

// routes
server.use("/api/auth",require('./routes/auth.route'))
server.use("/api/profile",require('./routes/profile.route'))

// run server
server.listen(PORT,(error)=>{
    if(error){
        console.log(error.message);
        return ;
    }
    console.log(`Server running @ http://localhost:${PORT}`);
})