const pool = require('../db/database');
   const bcrypt = require('bcryptjs');

   class User {
       static async create(email, password) {
         const hashedPassword = await bcrypt.hash(password, 10);
         console.log('Creating user with email:', email);
         const result = await pool.query(
           'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
           [email, hashedPassword]
         );
         return result.rows[0];
       }
     
       static async findByEmail(email) {
         console.log('Finding user with email:', email);
         const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
         return result.rows[0];
       }
     }
     
     module.exports = User;