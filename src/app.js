const express = require('express');
const apiRoute = require('./routes/routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON bodies
app.use('/whatsapp', apiRoute); // Use the routes defined in routes.js

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
