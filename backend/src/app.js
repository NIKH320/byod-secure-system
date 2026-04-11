const express = require('express');
const cors = require('cors');

const app = express();

//middlewares - security checks
app.use(cors());
app.use(express.json());

app.use('/api/health' , require('./routes/healthRoutes'));
app.use('/api/auth' , require('./routes/authRoutes'));
app.use('/api/protected', require('./routes/protectedRoutes'));

module.exports = app;