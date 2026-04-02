# プロジェクト概要

## 目的

住所から地点を登録し、複数の出発地から1つの目的地までの経路および所要時間を地図上に表示するWebアプリ（MVP）をNext.jsで構築する。

## 機能要件

* 目的地を1つ選択できる
* 出発地を複数選択できる
* 住所から地点登録できる
* 地図上にマーカー表示
* 出発地→目的地の経路表示
* 所要時間表示
* 公共交通機関（TRANSIT）対応

## 技術スタック

* Next.js (App Router)
* TypeScript
* Google Maps JavaScript API
* Geocoding API
* Directions API

---

# タスク

## 1. プロジェクト初期構築

### 小タスク

* Next.jsプロジェクト作成
* TypeScript有効化確認
* 不要ファイル削除
* ディレクトリ構成作成（components, lib）

---

## 2. Google Maps APIセットアップ

### 小タスク

* Google CloudでAPIキー発行
* .env.local作成
* 環境変数読み込み確認
* Maps JS API有効化
* Geocoding API有効化
* Directions API有効化

---

## 3. Google Maps読み込み処理実装

### 小タスク

* script動的読み込み関数作成
* window.googleの存在チェック
* Promise化
* 複数回読み込み防止

---

## 4. 地図表示機能

### 小タスク

* Mapコンポーネント作成
* 初期中心座標設定（東京）
* mapインスタンス生成
* refでDOM取得
* 表示確認

---

## 5. 状態管理設計

### 小タスク

* LatLng型定義
* dest state作成
* origins state作成
* state更新関数設計

---

## 6. 住所入力UI（基本）

### 小タスク

* SearchBoxコンポーネント作成
* input実装
* ボタン実装
* state管理（入力値）

---

## 7. ジオコーディング実装

### 小タスク

* Geocoding API呼び出し
* fetch処理実装
* レスポンスパース
* lat/lng抽出
* エラーハンドリング（結果なし）

---

## 8. 出発地登録機能

### 小タスク

* onSelectで座標受け取り
* origins配列に追加
* 複数登録確認

---

## 9. 目的地登録機能

### 小タスク

* onSelectで座標受け取り
* destにセット
* 上書き動作確認

---

## 10. マーカー表示

### 小タスク

* originsループでマーカー生成
* destマーカー生成
* 色分け（目的地）
* 再描画時の重複対策（必要なら）

---

## 11. 経路検索（Directions API）

### 小タスク

* DirectionsService生成
* DirectionsRenderer生成
* origin/destination設定
* travelMode=TRANSIT設定
* レスポンス描画

---

## 12. 複数出発地対応（ルート）

### 小タスク

* originsループでroute実行
* 各ルートを描画
* renderer複数管理

---

## 13. 所要時間表示

### 小タスク

* duration取得
* stateに保存
* UIに一覧表示

---

## 14. UI統合

### 小タスク

* page.tsx作成
* SearchBox（出発地）配置
* SearchBox（目的地）配置
* Map配置
* レイアウト調整

---

## 15. 動作確認（MVP完成）

### 小タスク

* 出発地追加確認
* 目的地設定確認
* 地図描画確認
* 経路表示確認
* 所要時間確認

---

# MVP完了条件

* 複数出発地から1つの目的地へのルートが表示される
* 住所入力で地点登録できる
* 地図上にマーカーが表示される
* 公共交通機関ルートが表示される
* 所要時間が確認できる

---

# 追加改善タスク（任意）

* Places Autocomplete導入
* 最短ルートのハイライト
* 現在地取得
* URL共有機能
* UI改善（カード表示など）
