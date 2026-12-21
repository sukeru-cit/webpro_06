# レポート課題『基本的なデータ表示のWebアプリ開発』

これは課題を進める上のメモみたいなもの

## 開発するWebアプリケーション

### 自分がよくプレイしているゲーム一覧
・よくプレイしているゲームを表示するとともにそのゲームの公式サイトのリンクに飛べるボタンを追加する
・できるのであれば追加・編集等は管理者のみにする

利用者向け機能
- /game：ゲーム一覧を表示する。
  - IDとゲーム名を表示する。
  - ゲーム名から詳細ページへ移動できる。
- /game/:id：ゲームの詳細を表示する。
  - ゲーム名
  - ジャンル
  - プレイ人数
  - 公式サイトURL
  - 説明
管理者向け機能
- /game/admin：管理者用画面を表示する。
- ゲームの追加・編集・削除を行う。
- 詳細ページに表示する情報は管理者画面から入力・変更できる。
- 管理者用画面への移動は、利用者向け画面からのリンクではなくURLの直接入力とする。
データ構造（暫定）
項目	内容
id	ゲームを識別するID。追加時に自動割当て
name	ゲーム名
genre	ジャンル（RPG、FPSなど）
players	プレイ人数（例：1～8人）
url	公式サイトURL
description	ゲームの説明

```mermaid
stateDiagram-v2
    state "一覧 /game" as A
    state "詳細 /game/:id" as B
    state "追加 /game/create" as C
    state "編集 /game/edit/:id" as D

    A --> B : ゲーム名
    B --> A : 戻る
    C --> A : 登録 POST
    D --> B : 変更 POST
    B --> A : 削除 GET

```

### TRPGシステム一覧
・自分の好きなTRPGのシステムを並べる．
・利用者も追加・編集できるようにする．
~~また，その一覧に一緒に並んでいるボタンによってそれぞれのシステムの概要を説明するページへと飛ぶ．~~

```mermaid
stateDiagram-v2
    state "一覧 /trpg" as A
    state "詳細 /trpg/:id" as B
    state "追加 /trpg/create" as C
    state "編集 /trpg/edit/:id" as D

    A --> B : システム名
    A --> C : 追加
    A --> D : 編集
    B --> D : 編集
    B --> A : 戻る
    C --> A : 登録 POST
    D --> B : 変更 POST
    D --> A : 削除 GET

```

### ダイス
・4面ダイス，6面ダイスなどいろんなダイスを一覧表示したあと，その一覧表示はボタンとして押せるようにし，押した場合該当のダイスの結果を表示させる
・ダイスを追加する際は何面サイズのダイスを追加するか，何回振るか，を問うものとし，その回答に合わせたダイス処理を作成する．~~この際関数を使用することで実装しやすいと考えられる．~~(そんなことないかも)
・利用者は追加のみ可能


```mermaid
stateDiagram-v2
    state "一覧 /dice" as A
    state "詳細・実行 /dice/:id" as B
    state "追加 /dice/create" as C
    state "編集 /dice/edit/:id" as D
    state "管理者向け操作" as E

    A --> B : ダイス表記
    A --> C : 追加
    C --> A : 登録 POST
    B --> A : 戻る
    D --> B : 変更 POST
    E --> D
    E --> A : 削除 GET

```