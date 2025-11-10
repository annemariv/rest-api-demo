const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); //cross origin resource error avoid
app.use(express.json()); //populate request body

const testName = [
    {id: 1, name: "plumbus", price: 34.59},
    {id: 2, name: "old furby", price: 666},
    {id: 3, name: "sapakas", price: 2000}
]

//get methods
app.get('/testName', (req, res) => {res.send(testName)}); //saab kõik objektid

app.get('/testName/:id', (req, res) => {
    if (typeof testName[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamabob id"});
    }
}) //saab ühe objekti id järgi

//post
app.post('/testName', (req, res) => {
    if (!req.body.name || !req.body.price) {
        return res.status(400).send({error: "one or multiple parameters missing"});
    }
    let newThing = {
        id: testName.length + 1,
        price: req.body.price,
        name: req.body.name
    }
    testName.push(newThing);
    res.status(201).location('localhost:9000/testName' + (testName.length - 1)).send(newThing);
})

//delete
app.delete('/testName/:id', (req, res) => {
    if (typeof testName[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamabob id"});
    }
    testName.splice(req.params.id -1, 1); //eemaldab massiivist ühe elemendi
    res.status(204).send({error:"no content"}); //204 kui pole midagi tagasissaata ehk edukalt kustutatud
})

//listen
app.listen(9000, () => {
    console.log(`API running at: http://localhost:9000/testName`);
});

//put
