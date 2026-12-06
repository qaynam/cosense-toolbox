export interface DocPage {
  href: string
  label: string
  description: string
  keywords: string
}

export interface DocGroup {
  label: string
  pages: DocPage[]
}

export const DOC_GROUPS: DocGroup[] = [
  {
    label: "はじめに",
    pages: [
      {
        href: "/docs/",
        label: "ドキュメント一覧",
        description: "目的に合う道具と、最初に読むページが分かります。",
        keywords: "全体 概要 はじめ方 パッケージ 選び方",
      },
      {
        href: "/docs/terms/",
        label: "用語集",
        description: "このドキュメントで使う言葉の意味を確認できます。",
        keywords: "用語 記法 ページ AST ノード パース 描画 コンパイル",
      },
    ],
  },
  {
    label: "基本",
    pages: [
      {
        href: "/api/",
        label: "Cosense API",
        description: "Cosense のページを取得・検索し、行の差分で編集します。",
        keywords: "api PAT createCosenseApi getPage updatePage Infobox 検索 認証",
      },
      {
        href: "/parser/",
        label: "Cosense 記法パーサー",
        description: "Cosense のページを AST に変換します。",
        keywords: "parser AST parse 構文",
      },
      {
        href: "/parser/parse/",
        label: "パース",
        description: "ページ全体、1 行、行内の記法を読み取ります。",
        keywords: "parse parseLine tokenizeInline createParser",
      },
      {
        href: "/markdown/",
        label: "Markdown から変換する",
        description:
          "Markdown を Cosense の記法のテキストや AST にする (@cosense-toolbox/markdown)。",
        keywords:
          "markdownToCosenseText parseFromMarkdown fromMdast mdast markdown ChatGPT 貼り付け 変換",
      },
    ],
  },
  {
    label: "表示",
    pages: [
      {
        href: "/parser/html/",
        label: "HTML への変換",
        description: "AST を HTML にして、リンクや見た目を調整します。",
        keywords: "toHast toHtml handlers highlight classNames style h hastscript",
      },
      {
        href: "/style/",
        label: "既定のスタイル",
        description: "HTML に Cosense に近い見た目を付けます。",
        keywords: "CSS style stylesheet 色 見た目",
      },
      {
        href: "/tailwind/",
        label: "Tailwind CSS",
        description: "Cosense の記法ごとに Tailwind のクラスを指定します。",
        keywords: "Tailwind CSS plugin modifier class utility",
      },
      {
        href: "/parser/media/",
        label: "メディアと埋め込み",
        description: "動画、音声、埋め込み、地図の表示を調整します。",
        keywords:
          "video audio embed location YouTube Instagram Apple Music OpenStreetMap 地図 埋め込み",
      },
      {
        href: "/parser/demo/",
        label: "パーサーの出力例",
        description: "Cosense 記法を HTML に変換した結果を見ます。",
        keywords: "parser toHtml デモ",
      },
    ],
  },
  {
    label: "静的コンテンツ",
    pages: [
      {
        href: "/cosense-x/",
        label: "Cosense X",
        description: ".csn / .csnx を JSX モジュールに変換します。",
        keywords: "cosense-x csnx MDX JSX frontmatter graph fetch",
      },
      {
        href: "/astro/",
        label: "Astro 統合",
        description: ".csn / .csnx を Astro のページや記事に使います。",
        keywords: "astro pages content collection integration",
      },
      {
        href: "/astro-blog/",
        label: "Astro ブログの実例",
        description: "記事、タグ、リンクグラフを使うサンプルです。",
        keywords: "example blog Astro tutorial demo",
      },
    ],
  },
  {
    label: "IDE",
    pages: [
      {
        href: "/vscode/",
        label: "VS Code 拡張",
        description: "色付け、ページ名の補完、リンク切れの診断を使います。",
        keywords: "VS Code vscode extension install settings",
      },
      {
        href: "/zed/",
        label: "Zed 拡張",
        description: "色付け、補完、定義ジャンプ、リンク切れの診断を使います。",
        keywords: "Zed extension semantic tokens settings",
      },
      {
        href: "/lsp/",
        label: "Language Server",
        description: "補完、定義ジャンプ、リンク切れを調べる仕組みです。",
        keywords: "LSP csn-lsp completion definition diagnostics check",
      },
      {
        href: "/textmate/",
        label: "TextMate 文法",
        description: "Shiki や VS Code で Cosense 記法に色を付けます。",
        keywords: "TextMate Shiki syntax highlighting grammar",
      },
    ],
  },
  {
    label: "高度な使い方",
    pages: [
      {
        href: "/parser/ast/",
        label: "AST と位置情報",
        description: "ノードの種類とソース上の位置を確認します。",
        keywords: "AST position ノード offset column",
      },
      {
        href: "/parser/utils/",
        label: "AST のヘルパー",
        description: "ノードの検索、走査、リンク抽出に使います。",
        keywords: "visit find collect collectLinks firstImage rawTextOf",
      },
      {
        href: "/parser/compile/",
        label: "独自形式への変換",
        description: "テキストや Cosense の記法に書き出します。",
        keywords: "toPlainText toCosenseText createCompiler markdown",
      },
      {
        href: "/parser/extend/",
        label: "記法の拡張",
        description: "独自の記法や AST ノードを追加します。",
        keywords: "Extension InlineConstruct BracketRule 拡張 schema",
      },
    ],
  },
]

const ALL_DOCS = DOC_GROUPS.flatMap((group) => group.pages)

export const adjacentDocs = (pathname: string): { prev?: DocPage; next?: DocPage } => {
  const index = ALL_DOCS.findIndex((page) => page.href === pathname)
  if (index < 0) return {}
  return { prev: ALL_DOCS[index - 1], next: ALL_DOCS[index + 1] }
}
