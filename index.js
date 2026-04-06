require('dotenv').config()
const {MongoClient} = require('mongodb')
const express = require('express')
const cors = require('cors');
const app = express()



app.use(cors());


const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
    serverApi: {
        version: '1',
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    await client.connect();
    const db = client.db('crud-practice');
    const usersCollection = db.collection('users');
console.log('Connected to MongoDB!')


app.post('/users', async (req, res) => {
    const user = req.body;
    const result = await usersCollection.insertOne(user);
    res.json(result);
});
}

run().catch(console.dir);

app.use(express.json());

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});