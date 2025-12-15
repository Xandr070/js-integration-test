const express = require('express');

const port = process.argv[2] || 3000;
const app = express();

app.get('/', (req, res) => {
    res.send('Hello from Service 1!');
});

module.exports = app;

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Service 1 listening on port ${port}`);
    });
}

