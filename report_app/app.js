"use strict";

const express = require('express');
const app = express();

// EJSをテンプレートエンジンとして設定
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.send('Webアプリが起動しています');
});

//初期データ
const games = [
    {
        id: 1,
        name: "プロジェクトセカイ カラフルステージ！ feat. 初音ミク",
        genre: "音ゲー",
        players: "1〜5人",
        url: "https://pjsekai.sega.jp/",
        description: "初音ミクたちバーチャル・シンガーと個性豊かな5つの音楽ユニットが織りなす青春ストーリーを、多彩なボカロ曲のリズムゲームで楽しめるスマホゲーム"
    },
    {
        id: 2,
        name: "魔法少女ノ魔女裁判",
        genre: "魔法議論ミステリーADV",
        players: "1人",
        url: "https://manosaba.com/",
        description: "孤島の牢屋敷に閉じ込められた13人の魔女候補の少女たちが、殺人事件の捜査と「魔女裁判」を通して矛盾を暴き、魔女を見つけ出して処刑する物語"
    }
];

//最大IDを取得
let maxId = 0;
for (let i = 0; i < games.length; i++) {
    if (games[i].id > maxId) {
        maxId = games[i].id;
    }
}

let nextGameId = maxId + 1;

app.use(express.urlencoded({ extended: true }));


//一覧表示
app.get('/game', (req, res) => {
    res.render('game.ejs', { games: games });
});

//追加
app.get('/game/create', (req, res) => {
    res.render('game_create.ejs');
});

app.post('/game', (req, res) => {

    console.log(req.body);
    const name = req.body.name;
    const genre = req.body.genre;
    const players = req.body.players;
    const url = req.body.url;
    const description = req.body.description;
    if (!name.trim() || !genre.trim() || !players.trim()) {
    return res.status(400).send(`
        <p>必須項目を入力してください。</p>
        <a href="/game/create">入力画面に戻る</a>
    `);
    }else{
    const id = nextGameId;
    nextGameId = nextGameId + 1;
    games.push ({id:id,name:name,genre:genre,players:players,url:url,description:description})
    res.redirect('/game');
    }
});

//編集
app.get('/game/edit/:id', (req, res) => {
    // ここに処理を書く
    const id = Number(req.params.id);
    let game = undefined;
    for (let i = 0; i < games.length; i++) {
        if (games[i].id === id) {
            game = games[i];
        }
    }
    if (game === undefined) {
        return res.status(404).send(`
            <p>該当する項目がありません。</p>
            <a href="/game">ゲーム一覧に戻る</a>
        `);
    }else{
        res.render('game_edit.ejs', { game: game });
    }
});

app.post('/game/update/:id', (req, res) => {
    const id = Number(req.params.id);
    let game = undefined;
    for (let i = 0; i < games.length; i++) {
        if (games[i].id === id) {
            game = games[i];
        }
    }
    if (game === undefined) {
        return res.status(404).send(`
            <p>該当する項目がありません。</p>
            <a href="/game">ゲーム一覧に戻る</a>
        `);
    }else{
        console.log(req.body);
        const name = req.body.name;
        const genre = req.body.genre;
        const players = req.body.players;
        const url = req.body.url;
        const description = req.body.description;
        if (!name.trim() || !genre.trim() || !players.trim()) {
        return res.status(400).send(`
            <p>必須項目を入力してください。</p>
            <a href="/game/edit/${id}">入力画面に戻る</a>
        `);
        }else{
            game.name = name;
            game.genre = genre;
            game.players = players;
            game.url = url;
            game.description = description;
            res.redirect(`/game/${id}`);
        }
    }
});

// 削除
app.get('/game/delete/:id', (req, res) => {
    const id = Number(req.params.id);
    let index = -1;
    
    for (let i = 0; i < games.length; i++) {
        if (games[i].id === id) {
            index = i;
        }
    }

    if (index === -1) {
        return res.status(404).send(`
            <p>該当する項目がありません。</p>
            <a href="/game">ゲーム一覧に戻る</a>
        `);
    }

    games.splice(index, 1);
    res.redirect('/game');
});

//詳細表示(最後尾に配置)
app.get('/game/:id', (req, res) => {
    const id = Number(req.params.id);

    let game = undefined;
    for (let i = 0; i < games.length; i++) {
        if (games[i].id === id) {
            game = games[i];
        }
    }

    if (game === undefined) {
        return res.status(404).send(`
            <p>該当する項目がありません。</p>
            <a href="/game">ゲーム一覧に戻る</a>
        `);
    }

    res.render('game_detail.ejs', { game: game });
});



// サーバーを起動
app.listen(3000, () => {
    console.log('サーバーが起動しました');
});