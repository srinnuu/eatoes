
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/eatoes');

app.get('/api/menu', async (req,res)=>{
  res.json(await MenuItem.find());
});

app.post('/api/menu', async (req,res)=>{
  res.json(await MenuItem.create(req.body));
});

app.patch('/api/menu/:id/availability', async (req,res)=>{
  const item = await MenuItem.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
});

app.get('/api/orders', async (req,res)=>{
  res.json(await Order.find().populate('items.menuItem'));
});

app.post('/api/orders', async (req,res)=>{
  res.json(await Order.create(req.body));
});

app.listen(5000, ()=>console.log("Server running on 5000"));
