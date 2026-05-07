const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host:"db",
  user:"root",
  password:"root",
  database:"foodbuzz"
});

// Database Connection

db.connect((err)=>{

  if(err){
    console.log(err);
    }
  else{
    console.log("MySQL Connected");
  }

});

// Donate API

app.post("/donate",(req,res)=>{

  const food = req.body.food;

  db.query(
    "INSERT INTO donations(food) VALUES(?)",
    [food],
    (err,result)=>{

      if(err){
        console.log(err);
      }
      else{
        res.json({
          message:"Food Donated Successfully"
        });
      }

    }
  );

});

// Start Server

app.listen(5000,()=>{
  console.log("Server Running on Port 5000");
});