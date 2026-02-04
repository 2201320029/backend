var express = require('express');
var router = express.Router();
const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://2201320029:tomiyasu@cluster0.qkhfxtf.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

router.get('/', async (req, res) => {
    try {
        await client.connect();
        const database = client.db('cu2201320029');
        const collection = database.collection('users'); 
        
        // データを全件取得
        const notes = await collection.find({}).toArray();
        
        // JSON形式でブラウザに返す
        res.json(notes);
    } catch (e) {
        res.status(500).send(e.toString());
    }
});

module.exports = router;