const express = require('express');
const sequelize  = require('./database/database.js');

const app = express();
const router = require('./routes/artisteRouter.js');

app.use(express.json());

const PORT = 2100;
app.use(router);

const database = async()=>{
    try {
       await sequelize.authenticate();
       console.log(`connection has been established sucessfully.`);
       
    } catch (error) {
        console.log(`unable to connet to the database`,error);
        
    }
}
database();

app.listen(PORT, console.log(`server running on port: ${PORT}`)
);