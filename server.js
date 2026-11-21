const express = require('express');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.urlencoded({ extended: true }));

let products = [];
try { products = JSON.parse(fs.readFileSync('products.json','utf8')); }
catch(e){
  products = [
    { name: "Dav-ok Hoodie", price: 15000, emoji: "👕" },
    { name: "Dav-ok Cap", price: 8000, emoji: "🧢" },
    { name: "Dav-ok Sneakers", price: 35000, emoji: "👟" }
  ];
}
function save(){ fs.writeFileSync('products.json', JSON.stringify(products,null,2)); }

app.get('/', (req,res)=>{
  const list = products.map((p,i)=>`
    <div style="background:white;padding:16px;border-radius:16px;margin:12px 0;box-shadow:0 4px 12px rgba(0,0,0,0.08);display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;gap:12px;align-items:center;">
        <div style="font-size:32px;">${p.emoji}</div>
        <div><div style="font-weight:800;font-size:17px;">${p.name}</div><div style="color:#16a34a;font-weight:800;">₦${p.price.toLocaleString()}</div></div>
      </div>
      <form method="POST" action="/delete"><input type="hidden" name="index" value="${i}"><button style="background:#fee2e2;color:#dc2626;border:none;padding:8px 12px;border-radius:8px;">Delete</button></form>
    </div>`).join('');
  res.send(`
    <body style="margin:0;font-family:sans-serif;background:#f0fdf4;">
      <div style="background:#111;color:white;padding:24px;text-align:center;border-radius:0 0 24px 24px;">
        <div style="font-size:28px;font-weight:900;">Dav-ok<span style="color:#22c55e;"> Store</span> 🛒</div>
        <div style="opacity:0.7;font-size:14px;">Day 16 • ${products.length} Products</div>
      </div>
      <div style="max-width:480px;margin:0 auto;padding:16px;">
        <div style="background:white;padding:16px;border-radius:16px;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
          <b>Add New Product</b>
          <form method="POST" action="/add" style="margin-top:10px;">
            <input name="name" placeholder="Product name e.g. Dav-ok Watch" style="width:100%;padding:11px;border:1px solid #ddd;border-radius:10px;margin:4px 0;box-sizing:border-box;">
            <input name="price" type="number" placeholder="Price e.g. 12000" style="width:100%;padding:11px;border:1px solid #ddd;border-radius:10px;margin:4px 0;box-sizing:border-box;">
            <input name="emoji" placeholder="Emoji e.g. ⌚ 👕 👟" style="width:100%;padding:11px;border:1px solid #ddd;border-radius:10px;margin:4px 0;box-sizing:border-box;">
            <button style="background:#22c55e;color:white;width:100%;padding:12px;border:none;border-radius:10px;font-weight:800;">+ Add Product</button>
          </form>
        </div>
        ${list}
        <p style="text-align:center;color:#999;font-size:12px;">Dav-ok Store • Built by Dav-ok</p>
      </div>
    </body>`);
});
app.post('/add',(req,res)=>{ if(req.body.name&&req.body.price){ products.push({name:req.body.name, price:Number(req.body.price), emoji:req.body.emoji||"🛍️"}); save(); } res.redirect('/'); });
app.post('/delete',(req,res)=>{ products.splice(req.body.index,1); save(); res.redirect('/'); });
app.listen(PORT,()=>console.log('Live '+PORT));
