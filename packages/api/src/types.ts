/**
 * API の応答の型。応答はゆるく読む (schemas.ts): 知らない項目は捨て、無い項目は空の値
 * (`""` や `0`、`[]`) にする。日時はどれも Unix 時間の秒。
 */
import type { BaseLine } from "./changes"
import type { MergeConflict } from "./merge"

/** Cosense Web の一覧で保存した絞り込み。`{ type: "icon", value: "taro" }` など。 */
export interface PageFilter {
  readonly type: string
  readonly value: string
}

export interface Me {
  readonly id: string
  readonly name: string
  readonly displayName: string
  readonly email?: string
  readonly photo?: string
  readonly pageFilters: readonly PageFilter[]
}

export interface ProjectSummary {
  readonly id: string
  readonly name: string
  readonly displayName: string
  readonly publicVisible: boolean
  readonly isMember: boolean
  readonly usersCount: number
  readonly created: number
  readonly updated: number
}

export interface ProjectDetail {
  readonly id: string
  readonly name: string
  readonly displayName: string
  /** 貼り付けた画像の送り先。`"gyazo"` か `"gcs"` */
  readonly uploadImageTo: string
  readonly uploadFileTo: string
  /** 画像を送る Gyazo Teams の名前。Teams でなければ `null` */
  readonly gyazoTeamsName: string | null
  /** Infobox を使うプロジェクトか (プロジェクトの設定) */
  readonly infobox: boolean
}

export interface UserRef {
  readonly id: string
  readonly name?: string
  readonly displayName?: string
}

export interface ProjectUsers {
  /** 読めなかったときは空 */
  readonly projectId: string
  /** 今のメンバーと、抜けたメンバー */
  readonly users: readonly UserRef[]
}

export interface PageSummary {
  readonly id: string
  readonly title: string
  readonly image: string | null
  readonly descriptions: readonly string[]
  /** 作った人。id しか入っていないので、名前は `listUsers` で引く */
  readonly user?: UserRef | null
  /** 最後に書き換えた人。これも id だけ */
  readonly lastUpdateUser?: UserRef | null
  /**
   * このページを書いた人。これも id だけ。作った人 (`user`) や、行を書いた人が全員入っているとは
   * 限らないので、自分が書いたページを探すなら `user` と `lastUpdateUser` も見る
   */
  readonly users: readonly UserRef[]
  readonly linked: number
  readonly views: number
  readonly linesCount: number
  readonly charsCount: number
  readonly created: number
  readonly updated: number
  /** 誰かが最後に開いた日時。自分が開いた日時ではないので、自分にとって未読かはこれでは分からない */
  readonly accessed: number
  /** ピン留めの並び順。`0` ならピン留めしていない */
  readonly pin: number
}

export interface PageDetailLine {
  readonly id: string
  readonly text: string
  /** 行を作った日時。応答に無ければ `0` */
  readonly created: number
  /** 最後に書き換えた日時。応答に無ければ `0` */
  readonly updated: number
  /** 最後に書き換えた人の id。応答に無ければ `""` */
  readonly userId: string
}

/**
 * Infobox が、1 つの定義ページの項目をページの本文から抜き出した結果。抜き出しは Cosense が AI で行う。
 */
export interface InfoboxResult {
  /** 定義ページのタイトル */
  readonly title: string
  /**
   * 項目の名前と、抜き出した値。値は Cosense の記法のままで、改行を含むことがある。
   * Cosense Web と同じく、文字列でない値は空文字にする
   */
  readonly infobox: Readonly<Record<string, string>>
  /** 抜き出した値を、Cosense が AI の作り話と判定した。Cosense Web はそれでも出す */
  readonly hallucination: boolean
  /** ページが長すぎて、終わりのほうからは抜き出せなかった */
  readonly truncated: boolean
  /** 抜き出せなかった。`code` は、ページが長すぎるときの `"context_length_exceeded"` など */
  readonly error?: { readonly code: string }
}

/**
 * ページの Infobox。定義ページ (本文に `table:infobox` か `table:cosense` の表があるページ) にリンクした
 * ページから、Cosense がその表の項目を抜き出す。
 */
export interface Infobox {
  /**
   * このページが定義ページなら、その表の行の文 (前後の空白を除いたもの)。タブで区切った最初のセルが
   * 項目の名前で、残りは抜き出すときの指示。最初のセルが `ExcludeTitleLine` の行は項目ではなく、
   * タイトルの行から抜き出さないという設定。定義ページでなければ空
   */
  readonly infoboxDefinition: readonly string[]
  /** このページの本文から抜き出した値。リンクしている定義ページごとに 1 つ */
  readonly infoboxResult: readonly InfoboxResult[]
  /** このページで抜き出すのを止めた定義ページ。タイトルを小文字にし、空白を `_` にしたもの */
  readonly infoboxDisableLinks: readonly string[]
}

/** ページの中身。まだ書かれていないページは、この形にせず無いものとして返す。 */
export interface PageDetail extends Infobox {
  readonly id: string
  readonly title: string
  readonly commitId: string
  readonly lines: readonly PageDetailLine[]
  readonly created: number
  readonly updated: number
  /** 誰かが最後に開いた日時。自分が開いた日時ではない */
  readonly accessed: number
  readonly views: number
  readonly linked: number
  readonly linesCount: number
  readonly charsCount: number
  /** ピン留めの並び順。`0` ならピン留めしていない */
  readonly pin: number
  readonly pageRank: number
  /** 残っている履歴の数 (Cosense Web の「ページ履歴」) */
  readonly snapshotCount: number
  /** 作った人。id しか入っていないので、名前は `listUsers` で引く */
  readonly user?: UserRef | null
  /** 最後に書き換えた人。これも id だけ */
  readonly lastUpdateUser?: UserRef | null
  /**
   * このページを書いた人。これも id だけ。作った人 (`user`) や、行を書いた人が全員入っているとは
   * 限らない。無ければ省く
   */
  readonly users?: readonly UserRef[]
}

/** 関連ページ。2 hop のページには、抜き出した値 (`infoboxResult`) が入っていない (空)。 */
export interface RelatedPage extends Infobox {
  readonly id: string
  readonly title: string
  readonly titleLc: string
  readonly image: string | null
  readonly descriptions: readonly string[]
  readonly linksLc: readonly string[]
  readonly linked: number
  readonly pageRank: number
  readonly updated: number
  readonly created: number
  /** 誰かが最後に開いた日時 */
  readonly accessed: number
  readonly relation?: "outgoing" | "incoming" | "bidirectional"
}

/** 定義ページの表 (文芸的データベース) の 1 行。 */
export interface LiterateDatabaseRow {
  /** 定義ページにリンクしているページ */
  readonly page: RelatedPage
  /** 項目の名前と、そのページから抜き出した値。まだ抜き出していなければ空 */
  readonly infobox: Readonly<Record<string, string>>
}

/** 定義ページの表 (文芸的データベース)。Cosense Web が定義ページの下に出す表と、同じ行と列。 */
export interface LiterateDatabase {
  /** 列にする項目の名前。定義の表の行の、タブで区切った最初のセル。設定の行 (`ExcludeTitleLine`) は除く */
  readonly fields: readonly string[]
  /** 定義ページにリンクしていて、抜き出しを止めていないページ。並びは関連ページ (1 hop) の応答のまま */
  readonly rows: readonly LiterateDatabaseRow[]
}

export interface RelatedPages {
  readonly links1hop: readonly RelatedPage[]
  /** `links1hop` にあるページは除く (Cosense Web と同じ) */
  readonly links2hop: readonly RelatedPage[]
  /** 2 hop のまとまりの見出しに出さないリンク (小文字) */
  readonly hiddenHeadwordsLc: readonly string[]
  /** 同じページを指す別名のまとまり。それぞれ、表示に使う名前が先頭 */
  readonly synonyms: readonly (readonly string[])[]
}

export interface SearchResultPage {
  readonly id: string
  readonly title: string
  readonly words: readonly string[]
  readonly lines: readonly string[]
  readonly views: number
  readonly linked: number
  readonly updated: number
}

export interface SearchResult {
  /** 見つかったページの数。`pages` は最初の 100 件だけなので、`pages` の数より多いことがある */
  readonly count: number
  readonly existsExactTitleMatch: boolean
  /** pageRank の順に、最初の 100 件まで */
  readonly pages: readonly SearchResultPage[]
}

export interface VectorResultPage {
  readonly title: string
  readonly image: string | null
  readonly score: number
  readonly exists: boolean
  readonly id?: string
  readonly linked?: number
}

export interface VectorResult {
  readonly pages: readonly VectorResultPage[]
}

export interface TitleEntry {
  readonly id: string
  readonly title: string
  readonly titleLc: string
  readonly updated: number
  readonly image: string | null
  /** そのページから出ているリンク。まだ書かれていないページへのリンクも含む */
  readonly links: readonly string[]
}

export interface FetchedAsset {
  readonly data: Uint8Array
  /** `Content-Type` ヘッダの値。無ければ空文字 */
  readonly contentType: string
}

/** ページ履歴の 1 件。 */
export interface PageSnapshotEntry {
  readonly id: string
  /** この時点でページを最後に書き換えた日時 */
  readonly created: number
}

export interface SnapshotLine {
  readonly id: string
  readonly text: string
  /** 応答に無ければ `0` */
  readonly created: number
  /** 応答に無ければ `0` */
  readonly updated: number
  /** 応答に無ければ `""` */
  readonly userId: string
}

/** 履歴のある時点のページ。 */
export interface PageSnapshot {
  readonly title: string
  readonly created: number
  readonly lines: readonly SnapshotLine[]
}

// ここから下は、ページを書き換える API (`previewEdit` / `submitEdit`) に渡すものと返るもの。

export interface RawInsertChange {
  /** 前に入れる行の id。末尾に足すときは `"_end"` */
  readonly _insert: string
  readonly lines: { readonly id: string; readonly text: string }
}

export interface RawUpdateChange {
  /** 書き換える行の id */
  readonly _update: string
  readonly lines: { readonly text: string }
}

export interface RawDeleteChange {
  /** 消す行の id */
  readonly _delete: string
}

export type RawChange = RawInsertChange | RawUpdateChange | RawDeleteChange

/** ページ全体を消す。行の変更と一緒には渡さず、これだけを渡す。 */
export interface RawPageDelete {
  readonly deleted: true
}

export interface PreviewEditBody {
  /** 書き換えるページの id。無ければ新しいページを作る (1 行目がタイトル) */
  readonly pageId?: string
  readonly changes: readonly RawChange[] | readonly [RawPageDelete]
}

export interface PagePreview {
  readonly title?: string
  /**
   * preview を作ったときにページが指していたコミット。変更を作ったときのコミットではない。
   * 要求には元のコミットを書かないので、変更が古いページから作られたかは、これと手元の `commitId`
   * を比べて知るしかない。違うのに送ると、`_update` が、そのあいだにほかの人が書いた行を上書きする。
   */
  readonly commitId?: string
  readonly persistent?: boolean
  readonly lines?: readonly PageDetailLine[]
}

export interface PreviewResponse {
  readonly previewId: string
  readonly expireAt: string
  readonly pagePreview: PagePreview | null
  /** ページを消す preview として受け付けたときだけ `true` */
  readonly pageDelete?: boolean
}

export interface SubmitResponse {
  readonly commitId: string
  /** 書いたページ。同じタイトルのページがあると、`title` は Cosense が後ろに番号を付けたもの */
  readonly page: { readonly title: string } | null
  /** 1 行目を変えて、ページの名前が変わったとき */
  readonly titleChanged?: { readonly from: string; readonly to: string }
  readonly pageDeleted?: { readonly title: string }
}

/** `updatePage` に渡す、読んだときのページ。`getPage` の結果をそのまま渡せる。 */
export interface PageToUpdate {
  readonly id: string
  /** ページを読み直すのに使う。名前を変えられていても、今のページを引く */
  readonly title: string
  readonly commitId: string
  readonly lines: readonly BaseLine[]
}

export interface UpdatePageResult {
  /** 書いた後のコミット。何も変えなかったら、読んだときのまま */
  readonly commitId: string
  /**
   * 書いた後のページの行の文。ほかの人の書き換えを合わせたもの。Cosense がタイトルを変えて
   * 書いたときは、1 行目もそのタイトルになる
   */
  readonly lines: readonly string[]
  /** 自分の文で上書きしたコンフリクト (`whenConflict: "overwrite"` のとき)。無ければ空 */
  readonly overwritten: readonly MergeConflict[]
  /**
   * 1 行目を変えて、ページの名前が変わったとき。同じタイトルのページがあると、`to` は Cosense が
   * 後ろに番号を付けたタイトルになる。ほかのページの `[from]` へのリンクは書き換えない
   */
  readonly titleChanged?: { readonly from: string; readonly to: string }
}

/** `createPage` で作ったページ。 */
export interface CreatePageResult {
  readonly commitId: string
  /**
   * 作ったページのタイトル。確かめてから作るまでのあいだに、ほかの人が同じタイトルのページを
   * 作っていると、Cosense が後ろに番号を付けたタイトルになる
   */
  readonly title: string
}
