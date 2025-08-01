require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const cors = require("cors");


//app
const app = express();
app.use(cors());
//connecting the db
connectDB()

//middleware
app.use(express.json());

//router
app.use('/api', require('./routes/authRoutes'))
app.use('/test', require('./routes/testRoute'));
app.use('/api/admin',require('./routes/productRoutes'));
app.use('/api/product', require('./routes/cartRoutes'));       

//error handler
app.use(require('./middleware/errorHandlerMiddleware'));

//port
// ...existing code...
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
// ...existing code...