const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); //cross origin resource error avoid
app.use(express.json()); //populate request body

const thingamob = [
    {id: 1, name: "plumbus", price: 34.59},
    {id: 2, name: "old furby", price: 666},
    {id: 3, name: "sapakas", price: 2000}
]

//get methods
app.get('/thingamob', (req, res) => {res.send(thingamob)}); //saab kõik objektid

app.get('/thingamob/:id', (req, res) => {
    if (typeof thingamob[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
}) //saab ühe objekti id järgi

//post
app.post('/thingamob', (req, res) => {
    if (!req.body.name || !req.body.price) {
        return res.status(400).send({error: "one or multiple parameters missing"});
    }
    let newThing = {
        id: thingamob.length + 1,
        price: req.body.price,
        name: req.body.name
    }
    thingamob.push(newThing);
    res.status(201).location('localhost:9000/thingamob' + (thingamob.length - 1)).send(newThing);
})

//delete
app.delete('/thingamob/:id', (req, res) => {
    if (typeof thingamob[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
    thingamob.splice(req.params.id -1, 1); //eemaldab massiivist ühe elemendi
    res.status(204).send({error:"no content"}); //204 kui pole midagi tagasissaata ehk edukalt kustutatud
})

//put
app.put('/thingamob/:id', (req, res) => {
    if (typeof thingamob[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
    const updatedThingamob = thingamob[req.params.id - 1];
    updatedThingamob.price = req.body.price ? req.body.price : updatedThingamob.price;
    updatedThingamob.name = req.body.name ? req.body.name : updatedThingamob.name;
    res.status(200).send(updatedThingamob);
})


//listen
app.listen(9000, () => {
    console.log(`API running at: http://localhost:9000/thingamob`);
});
