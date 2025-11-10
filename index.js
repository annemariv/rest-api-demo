const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); //cross origin resource error avoid
app.use(express.json()); //populate request body

//-----------------data-----------------
const thingamob = [
    {id: 1, name: "plumbus", price: 34.59},
    {id: 2, name: "old furby", price: 666},
    {id: 3, name: "sapakas", price: 2000}
]

const clients = [
    {id: 1, name: "client1", email: "client@client.com"}
]

//-----------------get methods-----------------
app.get('/thingamob', (req, res) => {res.send(thingamob)}); //saab kõik objektid
app.get('/clients', (req, res) => {res.send(clients)});

//thingamob
app.get('/thingamob/:id', (req, res) => {
    if (typeof thingamob[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
}) //saab ühe objekti id järgi

//clients
app.get('/clients/:id', (req, res) => {
    if (typeof clients[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check client id"});
    }
})

//-----------------post methods-----------------
//post thingamob, port 9000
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


//post clients, port 9001
app.post('/clients', (req, res) => {
    if (!req.body.name || !req.body.email) {
        return res.status(400).send({error: "one or multiple parameters missing"});
    }
    let newClients = {
        id: clients.length + 1,
        name: req.body.name,
        email: req.body.email
    }
    clients.push(newClients);
    res.status(201).location('localhost:9001/clients' + (clients.length - 1)).send(newClients);
})

//-----------------delete methods---------------------
//delete thingamob
app.delete('/thingamob/:id', (req, res) => {
    if (typeof thingamob[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
    thingamob.splice(req.params.id -1, 1); //eemaldab massiivist ühe elemendi
    res.status(204).send({error:"no content"}); //204 kui pole midagi tagasissaata ehk edukalt kustutatud
})

//delete clients
app.delete('/clients/:id', (req, res) => {
    if (typeof clients[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check client id"});
    }
    clients.splice(req.params.id -1, 1); //eemaldab massiivist ühe elemendi
    res.status(204).send({error:"no content"}); //204 kui pole midagi tagasissaata ehk edukalt kustutatud
})

//-----------------put methods---------------------
//put thingamob
app.put('/thingamob/:id', (req, res) => {
    if (typeof thingamob[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
    const updatedThingamob = thingamob[req.params.id - 1];
    updatedThingamob.price = req.body.price ? req.body.price : updatedThingamob.price;
    updatedThingamob.name = req.body.name ? req.body.name : updatedThingamob.name;
    res.status(200).send(updatedThingamob);
})

//put clients
app.put('/clients/:id', (req, res) => {
    if (typeof clients[req.params.id - 1] === 'undefined') {
        return res.status(404).send({error: "object not found, check your thingamob id"});
    }
    const updatedClient = clients[req.params.id - 1];
    updatedClient.name = req.body.name ? req.body.name : updatedClient.name;
    updatedClient.email = req.body.email ? req.body.email : updatedClient.email;
    res.status(200).send(updatedClient);
})

//-----------------server---------------------
//listen port 9000 thingamob
app.listen(9000, () => {
    console.log(`API running at: http://localhost:9000/thingamob`);
});

//listen port 9001 clients
app.listen(9001, () => {
    console.log(`API running at: http://localhost:9001/clients`);
});
