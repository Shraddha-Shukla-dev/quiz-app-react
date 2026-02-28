// config/db.js
// Importing the Library
const mysql = require('mysql2'); 
// This imports the mysql2 package, which is a popular driver for interacting with MySQL databases in Node.js. It is faster and supports more features (like Promises) than the original mysql package.

// Creating the Connection Pool
// Instead of createConnection,  using createPool. This creates a "cache" of connections that can be used and reused.
const pool = mysql.createPool({
    host: 'localhost',      // Database host (usually localhost for local development)
    user: 'root',           // Your MySQL username
    password: 'Pass@123', // Your MySQL password
    database: 'quesansbank', // The database name you want to connect to
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool.promise(); //pool.promise(): By default, mysql2 uses callbacks. Adding .promise() wraps the pool so you can use modern async/await syntax in your other files.

// module.exports: This makes the pool available to other files in your project. Whenever you require('./config/db') elsewhere, you get this pre-configured database connection.