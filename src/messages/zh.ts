import type { Messages } from "./en";

export const zh: Messages = {
  language: "语言",
  portfolio: "← 作品集",
  title: "枫树街图书馆的维修申请",
  intro:
    "一家虚构公共图书馆里需要处理的事项。拖动卡片或使用卡片上的按钮即可移动它；拖动滑块，可以查看看板在过去任一时刻的样子。",
  note: "这是使用虚构数据的演示。您的更改只保存在此浏览器中，不会发送到任何地方。",

  search: "搜索",
  person: "负责人",
  priority: "优先级",
  anyone: "所有人",
  nobody: "尚未指定",
  any: "全部",
  clear: "清除筛选",
  add: "新建申请",

  time: "时刻",
  now: "现在",
  backToNow: "回到现在",
  readOnly: "您正在查看过去的看板，因此无法更改。",

  statuses: { new: "新申请", progress: "处理中", waiting: "等待中", done: "已完成" },
  priorities: { urgent: "紧急", normal: "普通", low: "较低" },
  empty: "这里没有内容",
  moveTo: "移到",
  move: "将“{title}”移到：{status}",
  moved: "“{title}”现在位于：{status}",
  notAllowed: "“{title}”不能直接移到：{status}",

  what: "需要做什么？",
  create: "创建申请",
  created: "已创建“{title}”",
  cancel: "取消",
  close: "关闭",
  comment: "评论",
  addComment: "添加评论",
  history: "历史记录",
  events: {
    created: "已创建",
    moved: "移到：{status}",
    assigned: "负责人：{person}",
    unassigned: "已取消负责人",
    commented: "评论：{text}",
  },

  reset: "恢复示例数据",
  wasReset: "已恢复示例数据",

  samples: {
    projector: "会议室投影仪的画面发粉",
    lamp: "窗边的阅读灯闪烁",
    door: "正门关得太快",
    printer: "二楼的打印机卡纸",
    chairs: "为儿童角添置四把椅子",
    leak: "历史书架附近漏水",
    signs: "自助借书机的新标识",
    wifi: "自习室的 Wi-Fi 断线",
    cart: "书车的一个轮子坏了",
    clock: "走廊的时钟慢了十分钟",
    plants: "给入口处的植物换盆",
    ramp: "坡道扶手松动",
    part: "新线缆星期四到货。",
    roof: "检查屋顶时发现一片瓦裂了。",
    tested: "试打了五十页，没有卡纸。",
  },
};
