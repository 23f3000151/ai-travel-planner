const express = require('express');
const cors = require('cors');
require('dotenv').config();

const generateRoute = require('./routes/generate');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/generate', generateRoute);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Backend running on http://localhost:${PORT}`));
