var express = require('express');
var router = express.Router();
const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://2201320029:tomiyasu@cluster0.qkhfxtf.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

router.get('/', async (req, res) => {
    try {
        await client.connect();
        const database = client.db('notes');
        const collection = database.collection('notes');
        
        // データを全件取得して配列にする
        const notes = await collection.find({}).toArray();
        
        // JSON形式でブラウザに表示
        res.json(notes);
    } catch (e) {
        res.status(500).send(e.toString());
    }
});

module.exports = router;