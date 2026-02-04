// init_data.js (または insertMany.js)
const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://2201320029:tomiyasu@cluster0.qkhfxtf.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri);

async function run() {
  try {
    const database = client.db('notes');
    const notes = database.collection('notes');

    // 登録するデータ
    const query = [
      { 
        id: 1, 
        name: 'Alice', 
        mail: 'alice@example.com', 
        tel: '1111' 
      },
      { 
        id: 2, 
        name: 'Bob', 
        mail: 'bob@example.com', 
        tel: '2222' 
      }
    ];

    // データを挿入
    const note = await notes.insertMany(query);
    console.log("データ登録成功:", note);

  } catch (e) {
    console.error("エラーが発生しました:", e);
  } finally {
    // 最後に必ず接続を閉じる
    await client.close();
  }
}

run().catch(console.dir);