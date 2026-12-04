"use strict";
const express = require("express");
const app = express();

//app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

 let game = [
  { id:1, name:"魔法少女ノ魔女裁判", url:"https://manosaba.com/"},
 ];
 
 let trpg =[
    {id:1, system:"Coll of Cthulhu", url:"https://product.kadokawa.co.jp/cthulhu/about.html"}
 ];

 let dice =[
    {id:1, name:"1d6", dice:1, faces:6}
 ]

app.get("/", (req, res) => {
  res.write('Hello, World\n');
});

app.use( (req, res, next) => {
  res.status(404).send('ページが見つかりません');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));