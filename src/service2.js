const express = require('express');

const port = process.argv[2] || 3001;
const app = express();

app.get('/', (req, res) => {
    res.send('Hello from Service 2!');
});

module.exports = app;

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Service 2 listening on port ${port}`);
    });
}

