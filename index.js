require("dotenv").config();
// ObjectId.isValid()
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster1.zvzu4kp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// const { ObjectId } = require('mongodb');
async function run() {
  try {
    const database = client.db("addPlant");
    const plants = database.collection("plants");

    app.get("/plants/user/:email", async (req, res) => {
      const email = req.params.email;
      const result = await plants.find({ userEmail: email }).toArray();
      res.send(result);
    });

   
    
    
    app.put("/addplant/:id" , async(req,res)=> {
      const id = req.params.id
      const query = {_id: new ObjectId(id)}
      const newData = req.body
      const updateDoc = {
        $set: newData
    }
    const result =  await plants.updateOne(query,updateDoc)
    res.send(result)

    })

  

    app.delete("/myplants/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await plants.deleteOne(query);
      res.send(result);
    });

    app.post("/addplant", async (req, res) => {
      const client = req.body;
      const result = await plants.insertOne(client);
      res.send(result);
    });

    /* 2 */ app.get("/addplant", async (req, res) => {
      const result = await plants.find().toArray();
      res.send(result);
    });

    /* 3 */ app.get("/addplant/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await plants.findOne(query);
      res.send(result);
    });
    /* 3 */ app.get("/myplants/:email", async (req, res) => {
      const email = req.params.email;
      const query = { userEmail: email };
      const result = await plants.find(query).toArray();
      res.send(result);
    });

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("GOOD Morning ALAMIN . MAKE 100% TODAY");
});

app.listen(port, () => {
  console.log(`everything is running like a fire,${port}`);
});
