// redeploy please 
const express = require('express');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

let products = [];
try { products = JSON.parse(fs.readFileSync('products.json','utf8')); }
catch(e){
  products = [
    { name: "Dav-ok Hoodie", price: 16000, emoji: "👕" },
    { name: "Dav-ok Cap", price: 7000, emoji: "🧢" },
    { name: "Dav-ok Sneakers", price: 25000, emoji: "👟" }
  ];
}

function save(){
  fs.writeFileSync('products.json', JSON.stringify(products,null,2));
}

app.get('/', (req,res)=>{
  const list = products.map((p,i)=>{
    const msg = encodeURIComponent(`Hi Dav-ok, I want ${p.name} ₦${p.price}`);
    const waLink = `https://wa.me/2347088235125?text=${msg}`;
    return `
    <div style="border:1px solid #ddd; padding:10px; margin:10px;">
    ${p.image ? `<img src="${p.image}" style="width:100%; height:180px; object-fit:cover; border-radius:8px;">` : ''}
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
  products.push({name: req.body.name, price: Number(req.body.price), emoji: "🛍️"});
  save();
  res.redirect('/');
});

app.post('/delete',(req,res)=>{
  products.splice(req.body.index, 1);
  save();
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
