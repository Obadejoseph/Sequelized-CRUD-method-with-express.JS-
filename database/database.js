const { Sequelize } = require("sequelize");

const sequelize = new Sequelize('music','root','#Joseph54321',{
    host: "localhost", dialect:"mysql"
});

module.exports = sequelize;