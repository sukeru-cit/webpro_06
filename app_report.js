"use strict";
const express = require("express");
const app = express();

//app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

let game = [
    {
        id: 1,
        name: "Minecraft",
        genre: "Sandbox",
        players: "1～8人",
        url: "https://example.com",
        description: "ゲームの説明"
    }
];
 
let trpg =[
    {
        id: 1,
        name: "ソード・ワールド2.5",
        genre: "ファンタジー",
        world: "剣と魔法の世界",
        dice: "2D6",
        overview: "冒険者となってさまざまな依頼をこなすTRPG"
    }
];

let dice =[
    {
        id: 1,
        name: "4面ダイス",
        faces: 4,
        Notation: "1d4"
    }
]

app.get("/", (req, res) => {
  res.write('Hello, World\n');
});

app.use( (req, res, next) => {
  res.status(404).send('ページが見つかりません');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));