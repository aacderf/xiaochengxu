import {
  AnswerTask,
  ChatPost,
  FeatureEntry,
  KnowledgePost
} from "../types/index";

export const hotTopics = [
  "选课名单公布后，评价专区将在一周内更新",
  "新生宿舍清单已整理，领取前请核对校区",
  "本周高数答疑已有 18 条有效回答",
  "快递代取晚高峰时段已开放"
];

export const knowledgeFeatures: FeatureEntry[] = [
  { id: "freshman", title: "新生百科", note: "入学少走弯路", glyph: "新", tone: "blue" },
  { id: "resource", title: "资料分享", note: "笔记与真题", glyph: "资", tone: "cyan" },
  { id: "course", title: "选课评价", note: "真实课程体验", glyph: "课", tone: "indigo" },
  { id: "question", title: "付费提问", note: "悬赏等有效回答", glyph: "问", tone: "gold" },
  { id: "tutor", title: "课程辅导", note: "思路讲解与预约", glyph: "辅", tone: "rose" },
  { id: "info", title: "校园信息差", note: "办事与资源入口", glyph: "讯", tone: "green" },
  { id: "office", title: "教务入口", note: "常用系统直达", glyph: "教", tone: "slate" },
  { id: "life", title: "生活服务", note: "跑腿与开学用品", glyph: "生", tone: "orange" }
];

export const knowledgePosts: KnowledgePost[] = [
  {
    id: "k1",
    tag: "选课评价",
    title: "大学物理实验课怎么选老师更合适？",
    summary: "从给分方式、实验节奏、报告要求和补交规则四个方面整理了本学期的选择建议。",
    author: "电子信息 23 级学长",
    answerState: "settled",
    paid: true,
    price: 2.8,
    views: 486,
    likes: 39,
    coins: 18,
    liked: false,
    favorited: true,
    thumbnailTone: "blue",
    thumbGlyph: "课"
  },
  {
    id: "k2",
    tag: "资料分享",
    title: "高等数学期末复习路线与错题分类",
    summary: "适合两周集中复习，包含章节顺序、常见失分点和每日练习量。",
    author: "知者 · 林同学",
    answerState: "answered",
    paid: false,
    views: 328,
    likes: 57,
    coins: 31,
    liked: true,
    favorited: false,
    thumbnailTone: "cyan",
    thumbGlyph: "资"
  },
  {
    id: "k3",
    tag: "校园信息差",
    title: "竞赛报名、借教室和盖章分别去哪里？",
    summary: "把常见办事地点、开放时间和需要携带的材料整理在了一张清单里。",
    author: "校园互助整理组",
    answerState: "answered",
    paid: true,
    price: 1.6,
    views: 754,
    likes: 82,
    coins: 44,
    liked: false,
    favorited: false,
    thumbnailTone: "indigo",
    thumbGlyph: "讯"
  },
  {
    id: "k4",
    tag: "待回答",
    title: "求一份集创赛校赛准备时间表",
    summary: "希望有参加过比赛的同学说明组队、选题、材料和答辩准备节奏。",
    author: "自动化 24 级",
    answerState: "unanswered",
    paid: true,
    price: 8,
    views: 96,
    likes: 8,
    coins: 0,
    liked: false,
    favorited: false,
    thumbnailTone: "gold",
    thumbGlyph: "问"
  }
];

export const chatCategories = [
  "全部",
  "校园生活",
  "找搭子",
  "二手闲置",
  "跑腿代拿",
  "开学服务"
];

export const chatPosts: ChatPost[] = [
  {
    id: "c1",
    type: "post",
    category: "校园生活",
    author: "南区小雨",
    avatar: "雨",
    time: "12 分钟前",
    title: "晚霞把图书馆玻璃照得很好看",
    body: "刚下课经过南门，抬头看见这一幕。最近天气热，大家记得带水。",
    likes: 46,
    comments: 12,
    liked: true,
    favorited: false,
    imageTones: ["sunset", "library"]
  },
  {
    id: "c2",
    type: "errand",
    category: "跑腿代拿",
    author: "校园跑腿",
    avatar: "跑",
    time: "8 分钟前",
    title: "东门外卖架送到宿舍 B2-2",
    body: "接单后 50 分钟内送达，物品为一份外卖。",
    likes: 3,
    comments: 1,
    liked: false,
    favorited: false,
    from: "东门外卖架",
    to: "宿舍 B2-2",
    fee: 4.2,
    status: "待接单"
  },
  {
    id: "c3",
    type: "ad",
    category: "广告",
    author: "校内零食铺",
    avatar: "店",
    time: "推广",
    title: "夜间零食配送，宿舍楼下自取",
    body: "本周试营业，订单满 20 元免配送费。广告内容由商家提供。",
    likes: 9,
    comments: 2,
    liked: false,
    favorited: false,
    imageTones: ["snack"]
  },
  {
    id: "c4",
    type: "post",
    category: "找搭子",
    author: "阿屿",
    avatar: "屿",
    time: "36 分钟前",
    title: "周五晚上有没有羽毛球搭子？",
    body: "水平普通，主要想规律运动。地点倾向新体育馆，时间可以商量。",
    likes: 21,
    comments: 18,
    liked: false,
    favorited: true
  }
];

export const answerTasks: AnswerTask[] = [
  {
    id: "a1",
    tag: "竞赛经验",
    title: "第一次参加电子设计竞赛应该怎么分工？",
    reward: 12,
    deadline: "剩余 18 小时",
    state: "open",
    requestedRaise: false
  },
  {
    id: "a2",
    tag: "课程答疑",
    title: "信号与系统卷积题的思路怎么建立？",
    reward: 6,
    deadline: "剩余 2 天",
    state: "open",
    requestedRaise: false
  },
  {
    id: "a3",
    tag: "校园办事",
    title: "创新学分材料在哪里提交？",
    reward: 3,
    deadline: "已回答",
    state: "answered",
    requestedRaise: false
  }
];
