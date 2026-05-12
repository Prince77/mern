// require('dotenv/config');
// const express = require('express');
// const app = express();
// const bodyParser = require('body-parser');
// const morgan = require('morgan');
// const mongoose = require('mongoose');

// mongoose.connect(process.env.CONNECTION_STRING,{
//    useNewUrlParser: true,
//    useUnifiedTopology: true,
//     dbName: 'eshop'
// })
//     .then(() => {
//         console.log('Database connection is ready');
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// app.use(bodyParser.json());
// app.use(morgan("tiny"));

// const api = process.env.API_URL;
// app.get(`${api}/products`, (req, res) => {
//     const product = {
//         id: 1,
//         name: "product 1",
//         image: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.pexels.com%2Fsearch%2Fproduct%2F&psig=AOvVaw0n9s8XoQh7j5l1z5m9sL&ust=1697054418030000&source=images&cd=vfe&ved=0CBEQjRxqFwoTCJjW6NqH_4CFQAAAAAdAAAAABAD",
//     }
//     console.log("hello to api:");
//     res.send(product);
// });
// app.post(`${api}/products`, (req, res) => {
//     const newProduct = req.body;
//     console.log("hello to api:",newProduct);
//     res.send(newProduct);
// });
// app.listen(40000, () => {

//     console.log(`${api}/products`);
//     console.log('Server is running on port 40000');
// })
require('dotenv/config');

const express = require('express');
const app = express();

const bodyParser = require('body-parser');
const morgan = require('morgan');
const mongoose = require('mongoose');
console.log("Connecting to MongoDB...",process.env.CONNECTION_STRING);
mongoose.connect(process.env.CONNECTION_STRING, {
    dbName: 'eshop'
})
.then(() => {
    console.log('Database connection is ready');
})
.catch((err) => {
    
    console.log('❌ MongoDB Error',JSON.stringify(err));
    console.log(err);
});

app.use(bodyParser.json());
app.use(morgan("tiny"));

const api = process.env.API_URL;

app.get(`${api}/products`, (req, res) => {

    const product = {
        id: 1,
        name: "product 1",
        image: "image-url"
    };

    console.log("hello to api:");

    res.send(product);
});

app.post(`${api}/products`, (req, res) => {

    const newProduct = req.body;

    console.log("hello to api:", newProduct);

    res.send(newProduct);
});

app.listen(40000, () => {

    console.log(`${api}/products`);
    console.log('Server is running on port 40000');

});