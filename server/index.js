const express = require('express');
const cors = require('cors');
require('dotenv').config();

const ratesRouter = require('./routes/rates');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/rates', ratesRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
