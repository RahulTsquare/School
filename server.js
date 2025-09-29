const express =require('express');
const session = require('express-session');
require('dotenv').config();
const routerManager = require('./routers/routerManager');

const app = express();

app.use(express.json());
routerManager(app);

app.listen(8080, () => console.log('Server running on http://localhost:8080'));
