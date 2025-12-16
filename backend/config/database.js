require("dotenv").config();
const { Sequelize } = require("sequelize");
const pg = require("pg");

const sequelize = new Sequelize(process.env.DB_URL, {
    dialect: "postgres",
    dialectModule: pg,
    logging: false
});

module.exports = sequelize;