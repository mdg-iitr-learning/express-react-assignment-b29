const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let Snippets = [];

app.get('/api/snippets', (req, res) => {
    res.json(Snippets);
});

app.post('/api/snippets', (req, res) => {
    const { code, password, lat, lng } = req.body;
    const New_Snippet = {
        id: Date.now().toString(),
        code: code,
        password: password,
        lat: lat,
        lng: lng
    };
    Snippets.push(New_Snippet);
    res.status(201).json(New_Snippet);
});

app.listen(5005, () => console.log(`port 5005`));
