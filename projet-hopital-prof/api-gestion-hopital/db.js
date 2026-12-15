const mysql = require('mysql2')

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'hopital',
  password: process.env.MYSQL_PASSWORD || 'hopital123',
  database: process.env.MYSQL_DATABASE || 'gestion_hopital',
  waitForConnections: true,
  connectionLimit: 10
})

pool.getConnection((err, conn) => {
  if (err) {
    console.error('Erreur connexion MySQL :', err.message)
    return
  }
  console.log('Connecté à MySQL (gestion_hopital)')
  conn.release()
})

module.exports = pool
