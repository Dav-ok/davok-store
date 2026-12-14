// redeploy please 
const express = require('express');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

let products = [
  {name: "Dav-ok Hoodie", price: "16000", image: "https://i.postimg.cc/qqk6ZGhQ/Screenshot-20261130-222007-Google.jpg", emoji: "📦"},
  {name: "Dav-ok Cap", price: "7000", image: "https://i.postimg.cc/sDPMDcw7/20261214-085219.jpg", emoji: "📦"},
  {name: "Dav-ok Sneakers", price: "25000", image: "https://i.postimg.cc/4y73gvnc/20261214-085341.jpg", emoji: "📦"},
  {name: "Chicken drinker", price: "2500", image: "https://i.postimg.cc/Y95y1JTb/20261212-111516.jpg", emoji: "📦"},
  {name: "Chicken Nipple drinker", price: "1500", image: "https://i.postimg.cc/J4B2z4DN/20261212-111625.jpg", emoji: "📦"},
  {name: "Chicken transport cage", price: "40000", image: "https://i.postimg.cc/Jhhgm3bz/20261212-111538.jpg", emoji: "📦"},
  {name: "3.2m battery cage", price: "350000", image: "https://i.postimg.cc/wTS0tBwZ/20261015-133946.jpg", emoji: "📦"},
  {name: "1.2m battery cage", price: "150000", image: "https://i.postimg.cc/SN5tWdxf/20261014-125859.jpg", emoji: "📦"},
];

app.get('/', (req,res)=>{
  const list = products.map((p,i)=>{
    const msg = encodeURIComponent(`Hi Dav-ok, I want ${p.name} ₦${p.price}`);
    const waLink = `https://wa.me/2347088235125?text=${msg}`;
    return `
    <div style="border:1px solid #ddd; padding:10px; margin:10px;">
    ${p.image ? `<img src="${p.image}" style="width:100%; height:180px; object-fit:contain; background:white; border-radius:8px;">` : ''}
      <b>${p.emoji} ${p.name}</b> - ₦${p.price}
      <br><br>
      <a href="${waLink}" target="_blank" style="background:#25D366; color:white; padding:8px 12px; text-decoration:none; border-radius:5px;">Buy on WhatsApp</a>
      <form action="/delete" method="POST" style="display:inline;">
        <input type="hidden" name="index" value="${i}">
        <button>Delete</button>
      </form>
      <form action="/edit/${i}" method="GET" style="display:inline;">
        <button>Edit</button>
      </form>
    </div>
  `}).join('');
  res.send(`
    <h1>Dav-ok Store</h1>
    <form action="/add" method="POST">
      <input name="name" placeholder="Product name" required>
      <input name="price" placeholder="Price" type="number" required>
      <input name="image" placeholder="Image URL (postimg link)" style="padding:10px; width:100%; margin:5px 0;">
      <button>Add Product</button>
    </form>
    ${list}
  `);
});

app.post('/add',(req,res)=>{
  products.push({name: req.body.name, price: Number(req.body.price), image: req.body.image, emoji: "🛍️"});
  
  res.redirect('/');
});

app.post('/delete',(req,res)=>{
  products.splice(req.body.index, 1);
  
  res.redirect('/');
});

app.get('/edit/:index', (req,res)=>{
  const i = req.params.index;
  const p = products[i];
  res.send(`
    <h1>Edit ${p.name}</h1>
    <form action="/edit/${i}" method="POST">
      <input name="name" value="${p.name}" required>
      <input name="price" value="${p.price}" type="number" required>
      <input name="image" value="${p.image || ''}" placeholder="Image URL">
      <button>Save Edit</button>
    </form>
    <a href="/">Back</a>
  `);
});

app.post('/edit/:index', (req,res)=>{
  const i = req.params.index;
  products[i] = { name: req.body.name, price: req.body.price, image: req.body.image, emoji: "📦" };
  save();
  res.redirect('/');
});

app.listen(PORT, ()=>console.log('Live '+PORT));
