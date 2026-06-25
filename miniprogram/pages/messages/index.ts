type MessageKind = "interaction" | "order" | "system" | "follow";

interface MessageItem {
  id: string;
  kind: MessageKind;
  glyph: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  actionLabel?: string;
  target?: string;
}

const MESSAGE_ENTRIES: MessageItem[] = [
  {
    id: "message-order-1",
    kind: "order",
    glyph: "单",
    title: "跑腿订单等待确认",
    body: "东门外卖架到宿舍 B2-2 的订单已送达，请确认完成。",
    time: "刚刚",
    unread: true,
    actionLabel: "确认订单",
    target: "order"
  },
  {
    id: "message-review-1",
    kind: "system",
    glyph: "审",
    title: "知识分享审核通过",
    body: "“高数期末复习路线”已公开，可继续补充图片或资料附件。",
    time: "18 分钟前",
    unread: true,
    actionLabel: "查看内容",
    target: "knowledge"
  },
  {
    id: "message-comment-1",
    kind: "interaction",
    glyph: "评",
    title: "林同学评论了你的回答",
    body: "错题分类里的“定义不清”可以再举一个例子吗？",
    time: "42 分钟前",
    unread: true,
    actionLabel: "回复评论",
    target: "reply"
  },
  {
    id: "message-reward-1",
    kind: "order",
    glyph: "赏",
    title: "加价申请有新结果",
    body: "提问者同意将问题赏金从 6 元提高到 8 元。",
    time: "今天 09:36",
    unread: false,
    actionLabel: "继续回答",
    target: "answer"
  },
  {
    id: "message-like-1",
    kind: "interaction",
    glyph: "赞",
    title: "收到 6 个赞和 2 枚互助币",
    body: "来自“竞赛报名、借教室和盖章分别去哪里”的读者。",
    time: "昨天 22:18",
    unread: false,
    target: "knowledge"
  },
  {
    id: "message-follow-1",
    kind: "follow",
    glyph: "关",
    title: "新增 2 位关注者",
    body: "自动化 24 级同学和南区小雨关注了你的知识分享。",
    time: "昨天 18:02",
    unread: false,
    target: "followers"
  },
  {
    id: "message-system-1",
    kind: "system",
    glyph: "告",
    title: "社区发布规则已更新",
    body: "广告必须明确标记，跑腿信息需要校内认证后发布。",
    time: "6 月 25 日",
    unread: false,
    actionLabel: "查看规则",
    target: "rules"
  }
];

Page({
  data: {
    activeFilter: "all",
    pushEnabled: false,
    filters: [
      { id: "all", label: "全部" },
      { id: "interaction", label: "互动" },
      { id: "order", label: "订单" },
      { id: "system", label: "系统" }
    ],
    shortcuts: [
      { id: "interaction", label: "评论和 @", glyph: "评", tone: "blue", count: 1 },
      { id: "order", label: "订单与赏金", glyph: "单", tone: "gold", count: 1 },
      { id: "system", label: "审核通知", glyph: "审", tone: "green", count: 1 },
      { id: "follow", label: "新增关注", glyph: "关", tone: "rose", count: 0 }
    ],
    allMessages: MESSAGE_ENTRIES,
    visibleMessages: MESSAGE_ENTRIES,
    unreadCount: MESSAGE_ENTRIES.filter((item) => item.unread).length
  },

  onLoad() {
    const readIds: string[] = wx.getStorageSync("readMessageIds") || [];
    const pushEnabled = Boolean(wx.getStorageSync("messagePushEnabled"));
    const allMessages = MESSAGE_ENTRIES.map((item) => ({
      ...item,
      unread: item.unread && !readIds.includes(item.id)
    }));
    this.setData({ allMessages, pushEnabled });
    this.refreshMessages("all", allMessages);
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 3 });
  },

  refreshMessages(filter?: string, messages?: MessageItem[]) {
    const activeFilter = filter || this.data.activeFilter;
    const sourceMessages = messages || this.data.allMessages;
    const visibleMessages =
      activeFilter === "all"
        ? sourceMessages
        : sourceMessages.filter((item: MessageItem) => item.kind === activeFilter);
    this.setData({
      activeFilter,
      visibleMessages,
      unreadCount: sourceMessages.filter((item: MessageItem) => item.unread).length
    });
  },

  selectFilter(event: any) {
    this.refreshMessages(event.currentTarget.dataset.id);
  },

  openShortcut(event: any) {
    this.refreshMessages(event.currentTarget.dataset.id);
  },

  persistReadState(messages: MessageItem[]) {
    const readIds = messages.filter((item) => !item.unread).map((item) => item.id);
    wx.setStorageSync("readMessageIds", readIds);
  },

  markAllRead() {
    const allMessages = this.data.allMessages.map((item: MessageItem) => ({
      ...item,
      unread: false
    }));
    this.persistReadState(allMessages);
    this.setData({ allMessages });
    this.refreshMessages(this.data.activeFilter, allMessages);
    wx.showToast({ title: "已全部标为已读", icon: "none" });
  },

  togglePush() {
    const pushEnabled = !this.data.pushEnabled;
    wx.setStorageSync("messagePushEnabled", pushEnabled);
    this.setData({ pushEnabled });
    wx.showToast({
      title: pushEnabled ? "已开启 Demo 提醒" : "已关闭 Demo 提醒",
      icon: "none"
    });
  },

  openMessage(event: any) {
    const id = event.currentTarget.dataset.id;
    const selected = this.data.allMessages.find((item: MessageItem) => item.id === id);
    const allMessages = this.data.allMessages.map((item: MessageItem) =>
      item.id === id ? { ...item, unread: false } : item
    );
    this.persistReadState(allMessages);
    this.setData({ allMessages });
    this.refreshMessages(this.data.activeFilter, allMessages);
    if (!selected) return;

    if (selected.target === "knowledge") {
      wx.switchTab({ url: "/pages/knowledge/index" });
      return;
    }
    if (selected.target === "answer") {
      wx.switchTab({ url: "/pages/publish/index" });
      return;
    }
    if (selected.target === "order") {
      wx.showModal({
        title: "确认订单",
        content: "Demo 中将模拟订单完成。正式版需要核对送达凭证后结算。",
        confirmText: "确认完成",
        success: (result: any) => {
          if (result.confirm) {
            wx.showToast({ title: "订单已模拟完成", icon: "none" });
          }
        }
      });
      return;
    }

    wx.showModal({
      title: selected.title,
      content: selected.body,
      confirmText: "知道了",
      showCancel: false
    });
  },

  manageMessage(event: any) {
    const id = event.currentTarget.dataset.id;
    wx.showActionSheet({
      itemList: ["标记为已读", "删除这条消息"],
      success: (result: any) => {
        if (result.tapIndex === 0) {
          this.openMessage({ currentTarget: { dataset: { id } } });
          return;
        }
        const allMessages = this.data.allMessages.filter(
          (item: MessageItem) => item.id !== id
        );
        this.setData({ allMessages });
        this.refreshMessages(this.data.activeFilter, allMessages);
      }
    });
  }
});
