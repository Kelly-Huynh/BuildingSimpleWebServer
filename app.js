const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json())

app.use(cors());

const port = 3000;
let counter = 0

let timestampCounter = 0;
let previousTimeStamp;

app.listen(port, () => {
  console.log("Now listening on port", port);
});

// URL picked to send requests to (address where data lives on server)
// METHOD (acceptable, so a GET/ PUT/ DELETE/ POST request - any of the HTTP methods)
// Write a function that will run when the endpoint is called

app.get("/cats", (req, res) => {
  const catsArray = ["Ragdoll", "Moggy", "Siamese"]; // JS data, but could also be database data
  res.send(catsArray); // converted into JSON data
}) 

app.get("/me", (req, res) => {
  const data = {"name": "Kelly"}; 
  res.send(data); 
}) 

app.get("/cities", (req, res) => {
  const data = {cityList: ["Nairobi", "Tokyo", "Helsinki", "Berlin"]};
  res.send(data);
})

app.get("/countries", (req, res) => {
  const data = {countriesList: [{"country": "France", "language": "French", "id": 1}, {"country": "Spain", "language": "Spanish", "id": 2}]};
  res.send(data);
})

app.get("/count", (req, res) => {
  if(res.statusCode === 200) {
    counter += 1;
  }
  res.send([counter]);
})

app.get("/time", (req, res) => {
  if (timestampCounter === 0) {
    previousTimeStamp = new Date()
    res.send(previousTimeStamp)
    timestampCounter += 1
  } else {
    let currentTimeStamp = new Date()
    let difference = currentTimeStamp.getTime() - previousTimeStamp.getTime()
    previousTimeStamp = currentTimeStamp
    res.send([difference]);
  }
})