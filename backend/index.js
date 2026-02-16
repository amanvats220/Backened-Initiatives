const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

const data = [
    { id: 1, name: 'Aman Vats', age : 20},
    { id: 2, name: 'Akshit vats', age : 19},
    { id: 3, name: 'Aksh Chauhan', age : 19},
    { id: 4, name: 'Aakti Chauhan', age : 18},
];

app.get('/',(req,res)=>{
    res.send('Hello Duniya!');
});

app.get('/data',(req,res)=>{
    res.json(data);
});

app.post('/data',(req,res)=>{
    const newData = req.body;
    data.push(newData);
    res.json({message: 'Data saved successfully', data: newData});
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});

app.delete('/data/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        data.splice(index, 1);
        res.json({message: 'Data deleted successfully'});
    } else {
        res.status(404).json({message: 'Data not found'});
    }
});

app.put('/data/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        data[index] = req.body;
        res.json({message: 'Data updated successfully', data: data[index]});
    } else {
        res.status(404).json({message: 'Data not found'});
    }
});

