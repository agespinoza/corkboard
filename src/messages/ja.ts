import type { Messages } from "./en";

export const ja: Messages = {
  language: "言語",
  portfolio: "← ポートフォリオ",
  title: "メープル通り図書館の依頼ボード",
  intro:
    "架空の公共図書館で修理や対応が必要なことの一覧です。カードはドラッグでもボタンでも移動できます。スライダーを動かすと、過去の好きな時点のボードを見られます。",
  note: "これは架空のデータを使ったデモです。変更した内容はこのブラウザーにだけ保存され、どこにも送信されません。",

  search: "検索",
  person: "担当者",
  priority: "優先度",
  anyone: "全員",
  nobody: "未定",
  any: "すべて",
  clear: "絞り込みを解除",
  add: "新しい依頼",

  time: "時点",
  now: "現在",
  backToNow: "現在に戻る",
  readOnly: "過去のボードを表示しているため、変更はできません。",

  statuses: { new: "新規", progress: "対応中", waiting: "待機中", done: "完了" },
  priorities: { urgent: "緊急", normal: "通常", low: "低" },
  empty: "ここには何もありません",
  moveTo: "移動先",
  move: "「{title}」の移動先：{status}",
  moved: "「{title}」の現在の状態：{status}",
  notAllowed: "「{title}」は直接ここへ移動できません：{status}",

  what: "何が必要ですか？",
  create: "依頼を作成",
  created: "「{title}」を作成しました",
  cancel: "キャンセル",
  close: "閉じる",
  comment: "コメント",
  addComment: "コメントを追加",
  history: "履歴",
  events: {
    created: "作成",
    moved: "移動：{status}",
    assigned: "担当者：{person}",
    unassigned: "担当者なしに変更",
    commented: "コメント：{text}",
  },

  reset: "サンプルデータに戻す",
  wasReset: "サンプルデータに戻しました",

  samples: {
    projector: "会議室のプロジェクターの映像がピンク色になる",
    lamp: "窓際の読書灯がちらつく",
    door: "正面のドアが閉まるのが速すぎる",
    printer: "2階のプリンターが紙詰まりを起こす",
    chairs: "子どもコーナー用の椅子を4脚",
    leak: "歴史の棚の近くで水が垂れている",
    signs: "自動貸出機の新しい案内表示",
    wifi: "学習室のWi-Fiが途切れる",
    cart: "ブックカートの車輪が壊れている",
    clock: "廊下の時計が10分遅れている",
    plants: "入口の植物を植え替える",
    ramp: "スロープの手すりがぐらつく",
    part: "新しいケーブルは木曜日に届きます。",
    roof: "屋根を点検したところ、瓦が1枚ひび割れていました。",
    tested: "50枚印刷して、紙詰まりはありませんでした。",
  },
};
