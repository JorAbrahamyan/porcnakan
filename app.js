import express from 'express';
import dotenv from 'dotenv';


const app = express();
dotenv.config();
app.use(express.json());

const arr = [];

app.get("/magazin", (req, res) => {

    res.send(arr);
});

app.get("/magazin/:id", (req, res) => {

    const id = req.params.id;
    const findbyID = arr.find(a => a.id == id);
    if(!findbyID){
        return res.status(404).json({err: "not found"});
    }
    res.json(findbyID);
    });

app.post("/magazin", (req, res) => {
    const {id, title, author, price, publicationDate} = req.body;
    if(!title || !author || !price || !publicationDate){
        return res.status(404).json({err : "the invalide items"});
    }
    const newarr = {
        id,
        title,
        author,
        price,
        publicationDate
    };
    arr.push(newarr);
    res.status(201).json({message: "success"});
});


app.put("/magazin/:id", (req, res) => {
    const id = req.params.id;
    const { title, author, price, publicationDate } = req.body;
    const updatebyID = arr.findIndex(a => a.id == id);
    if(updatebyID === -1){
        return res.status(404).json({err: "put failed"});
    }
    arr[updatebyID] = {
        id: id,
        title: title,
        author: author,
        price: price,
        publicationDate: publicationDate
    };
    res.json({message: "update success"});
});

app.delete("/magazin/:id", (req, res) => {
    const id = req.params.id;
    const deletebyID = arr.findIndex(a => a.id ==id);
    if(deletebyID === -1){
        return res.status(404).json({err: "deleted failed"});
    }
    arr.splice(deletebyID, 1);
    res.json({message: "deleted success"});

});


app.listen(process.env.PORT,() => {
console.log(`server listening on ${process.env.PORT}`)
});