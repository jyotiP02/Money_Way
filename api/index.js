const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the API!');
});

app.post('/api/transaction', (req, res) => {
    console.log(req.body);
    res.json(req.body);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
