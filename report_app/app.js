"use strict";

const express = require('express');
const app = express();

// EJSをテンプレートエンジンとして設定
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.send('Webアプリが起動しています');
});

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

app.use(express.urlencoded({ extended: true }));

app.get('/game', (req, res) => {
    res.render('game.ejs', { games: games });
});

app.post('/game', (req, res) => {
    console.log(req.body);

    res.redirect('/game');
});

app.get('/game/:id', (req, res) => {
    const id = Number(req.params.id);

    const game = games.find(row => row.id === id);

    if (game === undefined) {
        return res.status(404).send('ゲームが見つかりません');
    }

    res.render('game_detail.ejs', { game: game });
});



// サーバーを起動
app.listen(3000, () => {
    console.log('サーバーが起動しました');
});