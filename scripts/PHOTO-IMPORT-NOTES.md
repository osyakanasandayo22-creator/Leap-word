# 1401〜2300番の問題追加

## 内容

- 900見出し語、1276問。1401〜2300番には欠番なし。
- 1401〜2000番：提供写真の英例文と対訳を基にした924問。活用形、複数形、語義ごとの例文を別問題として収録。
- 2001〜2300番：写真には見出し・意味・用法の掲載があり、例文・対訳欄がないため、掲載された語義に合わせて作成した352問。原本の例文の転記ではない。
- 日本語として対象語だけを切り出せない直訳・複合語は、意味が変わらない範囲で訳の語順や表現を調整した。特に render、game-changer、stakes、aesthetic sense、on impulse などは穴と対象語の対応を優先している。
- 解答は例文中の活用形。1401〜2300番の `meaning` は単語帳の見出し語義を例文ごとに対応させたもの（`headword-meanings.txt`）。日本語の穴埋め解答は `jpAnswer`。

## 編集元と再生成

`photo-word-index.txt` は写真順の見出し語・番号の対応。写真の順番が前後する箇所も単語番号で整理している。

`questions-1401-1600.tsv`、`questions-1601-1808.tsv`、`questions-1809-2000.tsv`、`questions-supplement.tsv` が手作業で整理した編集元。各行は「番号 | 英文 | 日本語訳」で、各言語の解答部分を一組の `{}` で指定する。

プロジェクトのルートで以下を順に実行する。

```sh
node scripts/import-photo-questions.mjs
node scripts/repair-legacy-questions.mjs
node scripts/verify-questions.mjs
```

取り込みスクリプトは既存の1401番以降だけを置き換え、100語ごとのJSONと `script.js` を生成する。新しい見出し語の欠番、重複問題、解答指定の誤りがある場合は書き込み前に停止する。

既存問題の文脈ごとの修正は `legacy-corrections.tsv`、修正前後の記録は `legacy-repair-log.json`。日本語訳内に実際に存在する意味・活用形との照合も行っている。元の問題集の1400番以前の写真は今回提供されていないため、全既存問題と原本との逐語照合は行っていない。

## 既存データの制限

326番、727〜799番の74語は、作業前の `script.js` から未収録。今回の写真範囲外なので、番号対応を推測して追加していない。

## 不具合修正と検証

- 860番に英語の穴がなかったため追加し、解答を例文の複数形 `decades` に合わせた。
- 978番の英語の穴が2つある問題を、2つの構文に分割した。
- 日本語の括弧内が解答のときに、表示処理が穴ごと消していた問題を修正した。
- 日本語の空欄に正答を戻すと、保存された対訳と一致することを全3859問で検証。
- Node VMとDOMスタブで実際の範囲テスト開始ハンドラー、両出題方向のカード表示、境界番号の表示を検証。実ブラウザー上の見た目・音声・実機のオフライン動作は未検証。
- Service Worker登録先のファイル名を実在する `serviceworker.js` に修正。キャッシュ番号更新、サブディレクトリ配置に対応する相対パス、マニフェストの起動URLを修正。

画像のOCR中間出力は例文の取り違えがあったため納品データには使用せず、削除した。提供写真そのものは変更していない。

## 語源表示

収録見出し語の短い語源メモは `etymology.js` に保存。語源の由来・構成要素は以下の公開資料から抽出し、短縮・翻訳した。

- [English Wiktionary](https://en.wiktionary.org/) / [Kaikki](https://kaikki.org/) / [EtymologyTaggerDataset](https://huggingface.co/datasets/MarcusBennevall/EtymologyTaggerDataset)
- [EtymoLink](https://github.com/yuan-w-gao/etymolink)

語源が不明な場合は不詳と記載。個別補足は `etymology-overrides.txt`。自動生成したメモには英語の語根や短い英語の語釈が含まれる。
`build-etymologies.mjs` で再生成する際は、上記データの `etymology_records.jsonl` と `etymologies.json` をそれぞれ `scripts/.wiktionary-source.jsonl`、`scripts/.etymology-source.json` に置く。

### 語源・覚え方の拡充と学習画像

収録済み2226見出し語に日本語の詳しい語源メモと学習画像を割り当てた。`etymology-details.js` はウェブアプリが使用する生成済みデータ。語源の手動説明は `etymology-stories.tsv`、語源以外の画像は現代の意味や例文をもとにした学習用イメージとして表示する。語源の意味が明確に分からない場合はその旨を記載している。画像は Wikimedia Commons の実在画像で、作者・出典・ライセンスを保存する。関連する単語は同じ画像を共有する。外部画像の取得にはネット接続が必要。

再生成する場合は上記の語源データと [EJDict](https://github.com/kujirahand/EJDict) の CC0 辞書の src ディレクトリを `scripts/.ejdict-src/EJDict-master/src` に置き、以下を順に実行する。

1. `node scripts/build-etymology-details.mjs`
2. `pwsh -File scripts/fetch-etymology-images.ps1`
3. `pwsh -File scripts/fetch-etymology-commons.ps1`
4. `node scripts/assemble-etymology-images.mjs`
5. `pwsh -File scripts/fetch-etymology-image-credits.ps1`
6. `pwsh -File scripts/fetch-etymology-photo-topics.ps1`
7. `node scripts/select-etymology-photos.mjs`
8. `node scripts/publish-etymology-details.mjs`

追加写真の指定は `etymology-photo-picks.tsv`、見出し語別の画像テーマは `etymology-image-overrides.tsv`。取得元の検索結果は変動しうるので、写真の指定と利用条件を確認してから再生成する。

## カタカナ読み

収録問題の英語解答（活用形・複数形・熟語を含む）の読みを `pronunciations.js` に保存。
[CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict) の米語発音をカタカナに近似し、同綴異音語などは例文ごとに補正した。再生成する場合は `cmudict.dict` を `scripts/.cmudict.dict` に置き、`node scripts/build-pronunciations.mjs` を実行する。ライセンスは `scripts/cmudict-LICENSE.txt`。
