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

const systems = [
    {
        id: 1,
        name: "クトゥルフ神話TRPG",
        genre: "クトゥルフ神話の世界観を体験するホラー・ジャンル",
        world: "「宇宙の真理や強大な神々の前では、人間は理解も対抗もできない無力な存在である」というコズミック・ホラー（宇宙的恐怖）を軸にした背景世界",
        dice: "1d100",
        overview: "クトゥルフ神話の世界観で遊ぶホラー系テーブルトークRPG（TRPG）。進行役のKP（キーパー）と探索者役のプレイヤーが会話とダイスで物語を進める。日本では6版（クラシック版）と7版（新クトゥルフ神話TRPG）がよく知られている。"
    },
    {
        id: 2,
        name: "ソードワールド2.5",
        genre: "王道の剣と魔法のファンタジーTRPG",
        world: "ハイ・ファンタジー",
        dice: "2d6",
        overview: "剣と魔法の世界ラクシアを舞台にした典型的なファンタジーRPG"
    }
];

// ダイスの初期データ
const diceList = [
    { id: 1, name: "4面ダイス", faces: 4, notation: "1d4" },
    { id: 2, name: "6面ダイス", faces: 6, notation: "1d6" },
    { id: 3, name: "8面ダイス", faces: 8, notation: "1d8" },
    { id: 4, name: "10面ダイス", faces: 10, notation: "1d10" },
    { id: 5, name: "12面ダイス", faces: 12, notation: "1d12" },
    { id: 6, name: "20面ダイス", faces: 20, notation: "1d20" },
    { id: 7, name: "100面ダイス", faces: 100, notation: "1d100" }
];

//最大IDを取得======================
let maxId = 0;
for (let i = 0; i < games.length; i++) {
    if (games[i].id > maxId) {
        maxId = games[i].id;
    }
}

let maxTrpgId = 0;
for (let i = 0; i < systems.length; i++) {
    if (systems[i].id > maxTrpgId) {
        maxTrpgId = systems[i].id;
    }
}

let maxDiceId = 0;
for (let i = 0; i < diceList.length; i++) {
    if (diceList[i].id > maxDiceId) {
        maxDiceId = diceList[i].id;
    }
}

let nextGameId = maxId + 1;
let nextTrpgId = maxTrpgId + 1;
let nextDiceId = maxDiceId + 1;
// ===============================

app.use(express.urlencoded({ extended: true }));

// ========================================
// ゲームアプリ
// ========================================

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

// ========================================
// TRPGシステム一覧アプリ
// ========================================
// 一覧表示
app.get('/trpg', (req, res) => {
    res.render('trpg.ejs', { systems: systems });
});

// 追加画面
app.get('/trpg/create', (req, res) => {
    res.render('trpg_create.ejs');
});

// 追加処理
app.post('/trpg', (req, res) => {
    console.log(req.body);

    const name = req.body.name;
    const genre = req.body.genre;
    const world = req.body.world;
    const dice = req.body.dice;
    const overview = req.body.overview;

    if (!name.trim() || !world.trim() || !dice.trim()) {
        return res.status(400).send(`
            <p>必須項目を入力してください。</p>
            <a href="/trpg/create">入力画面に戻る</a>
        `);
    } else {
        const id = nextTrpgId;
        nextTrpgId = nextTrpgId + 1;

        systems.push({
            id: id,
            name: name,
            genre: genre,
            world: world,
            dice: dice,
            overview: overview
        });

        res.redirect('/trpg');
    }
});

// 編集画面
app.get('/trpg/edit/:id', (req, res) => {
    const id = Number(req.params.id);
    let system = undefined;

    for (let i = 0; i < systems.length; i++) {
        if (systems[i].id === id) {
            system = systems[i];
        }
    }

    if (system === undefined) {
        return res.status(404).send(`
            <p>該当するシステムがありません。</p>
            <a href="/trpg">TRPGシステム一覧に戻る</a>
        `);
    } else {
        res.render('trpg_edit.ejs', { system: system });
    }
});

// 変更処理
app.post('/trpg/update/:id', (req, res) => {
    const id = Number(req.params.id);
    let system = undefined;

    for (let i = 0; i < systems.length; i++) {
        if (systems[i].id === id) {
            system = systems[i];
        }
    }

    if (system === undefined) {
        return res.status(404).send(`
            <p>該当するシステムがありません。</p>
            <a href="/trpg">TRPGシステム一覧に戻る</a>
        `);
    } else {
        console.log(req.body);

        const name = req.body.name;
        const genre = req.body.genre;
        const world = req.body.world;
        const dice = req.body.dice;
        const overview = req.body.overview;

        if (!name.trim() || !world.trim() || !dice.trim()) {
            return res.status(400).send(`
                <p>必須項目を入力してください。</p>
                <a href="/trpg/edit/${id}">入力画面に戻る</a>
            `);
        } else {
            system.name = name;
            system.genre = genre;
            system.world = world;
            system.dice = dice;
            system.overview = overview;

            res.redirect(`/trpg/${id}`);
        }
    }
});

// 削除処理
app.get('/trpg/delete/:id', (req, res) => {
    const id = Number(req.params.id);
    let index = -1;

    for (let i = 0; i < systems.length; i++) {
        if (systems[i].id === id) {
            index = i;
        }
    }

    if (index === -1) {
        return res.status(404).send(`
            <p>該当するシステムがありません。</p>
            <a href="/trpg">TRPGシステム一覧に戻る</a>
        `);
    }

    systems.splice(index, 1);
    res.redirect('/trpg');
});

// 詳細表示（最後尾に配置）
app.get('/trpg/:id', (req, res) => {
    const id = Number(req.params.id);
    let system = undefined;

    for (let i = 0; i < systems.length; i++) {
        if (systems[i].id === id) {
            system = systems[i];
        }
    }

    if (system === undefined) {
        return res.status(404).send(`
            <p>該当するシステムがありません。</p>
            <a href="/trpg">TRPGシステム一覧に戻る</a>
        `);
    }

    res.render('trpg_detail.ejs', { system: system });
});

// ========================================
// ダイスアプリ
// ========================================

// 一覧表示
app.get('/dice', (req, res) => {
    res.render('dice.ejs', { diceList: diceList });
});

// 追加画面
app.get('/dice/create', (req, res) => {
    res.render('dice_create.ejs');
});

// 追加処理
app.post('/dice', (req, res) => {
    const faces = Number(req.body.faces);

    if (!Number.isInteger(faces) || faces < 1) {
        return res.status(400).send(`
            <p>面数には1以上の整数を入力してください。</p>
            <a href="/dice/create">入力画面に戻る</a>
        `);
    }

    const id = nextDiceId;
    nextDiceId = nextDiceId + 1;

    const name = faces + "面ダイス";
    const notation = "1d" + faces;

    diceList.push({
        id: id,
        name: name,
        faces: faces,
        notation: notation
    });

    res.redirect('/dice');
});

// 編集画面
app.get('/dice/edit/:id', (req, res) => {
    const id = Number(req.params.id);
    let dice = undefined;

    for (let i = 0; i < diceList.length; i++) {
        if (diceList[i].id === id) {
            dice = diceList[i];
        }
    }

    if (dice === undefined) {
        return res.status(404).send(`
            <p>該当するダイスがありません。</p>
            <a href="/dice">ダイス一覧に戻る</a>
        `);
    } else {
        res.render('dice_edit.ejs', { dice: dice });
    }
});

// 変更処理
app.post('/dice/update/:id', (req, res) => {
    const id = Number(req.params.id);
    let dice = undefined;

    for (let i = 0; i < diceList.length; i++) {
        if (diceList[i].id === id) {
            dice = diceList[i];
        }
    }

    if (dice === undefined) {
        return res.status(404).send(`
            <p>該当するダイスがありません。</p>
            <a href="/dice">ダイス一覧に戻る</a>
        `);
    }

    const faces = Number(req.body.faces);

    if (!Number.isInteger(faces) || faces < 1) {
        return res.status(400).send(`
            <p>面数には1以上の整数を入力してください。</p>
            <a href="/dice/edit/${id}">入力画面に戻る</a>
        `);
    }

    dice.faces = faces;
    dice.name = faces + "面ダイス";
    dice.notation = "1d" + faces;

    res.redirect(`/dice/${id}`);
});

// 削除処理
app.get('/dice/delete/:id', (req, res) => {
    const id = Number(req.params.id);
    let index = -1;

    for (let i = 0; i < diceList.length; i++) {
        if (diceList[i].id === id) {
            index = i;
        }
    }

    if (index === -1) {
        return res.status(404).send(`
            <p>該当するダイスがありません。</p>
            <a href="/dice">ダイス一覧に戻る</a>
        `);
    }

    diceList.splice(index, 1);
    res.redirect('/dice');
});

// ダイスを振る処理
app.post('/dice/:id', (req, res) => {
    const id = Number(req.params.id);
    let dice = undefined;

    for (let i = 0; i < diceList.length; i++) {
        if (diceList[i].id === id) {
            dice = diceList[i];
        }
    }

    if (dice === undefined) {
        return res.status(404).send(`
            <p>該当するダイスがありません。</p>
            <a href="/dice">ダイス一覧に戻る</a>
        `);
    }

    const count = Number(req.body.count);

    if (!Number.isInteger(count) || count < 1) {
        return res.status(400).send(`
            <p>実行回数には1以上の整数を入力してください。</p>
            <a href="/dice/${id}">ダイス詳細に戻る</a>
        `);
    }

    let results = [];
    let total = 0;

    for (let i = 0; i < count; i++) {
        const result = Math.floor(Math.random() * dice.faces) + 1;
        results.push(result);
        total = total + result;
    }

    res.render('dice_detail.ejs', {
        dice: dice,
        results: results,
        total: total
    });
});

// 詳細表示（最後尾に配置）
app.get('/dice/:id', (req, res) => {
    const id = Number(req.params.id);
    let dice = undefined;

    for (let i = 0; i < diceList.length; i++) {
        if (diceList[i].id === id) {
            dice = diceList[i];
        }
    }

    if (dice === undefined) {
        return res.status(404).send(`
            <p>該当するダイスがありません。</p>
            <a href="/dice">ダイス一覧に戻る</a>
        `);
    }

    res.render('dice_detail.ejs', {
        dice: dice,
        results: undefined,
        total: undefined
    });
});

// サーバーを起動
app.listen(3000, () => {
    console.log('サーバーが起動しました');
});