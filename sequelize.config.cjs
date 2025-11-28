require("dotenv").config();

module.exports = {
  development: {
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASS,
    database: process.env.MYSQL_DB,
    host: process.env.MYSQL_HOST || "localhost",
    dialect: process.env.MYSQL_DIALECT || "mysql",
    logging: console.log
  }
};
