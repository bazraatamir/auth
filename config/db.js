const mysql2 = require("mysql2/promise");

const db = async()=>{
    const connection = await mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'sw-winter-25',
    password:"Bazarragchaa89@"
  });
  return connection
}

module.exports = db