Page({
  data: {
    activeTab: "comment",
    tabs: [
      { id: "comment", label: "评论", glyph: "评", count: 2 },
      { id: "like", label: "赞与赞赏", glyph: "赞", count: 1 },
      { id: "follow", label: "新增关注", glyph: "关", count: 0 }
    ],
    messages: {
      comment: [
        {
          id: "m1",
          title: "你的知识分享新增 3 条评论",
          body: "“高数期末复习路线”有同学追问错题分类方法。",
          time: "18 分钟前",
          unread: true
        },
        {
          id: "m2",
          title: "回答审核通过",
          body: "你对“创新学分材料在哪里提交”的回答已公开。",
          time: "昨天 21:08",
          unread: false
        }
      ],
      like: [
        {
          id: "m3",
          title: "收到新的赞与互助币",
          body: "2 位同学赞了你的回答，并投了 1 枚互助币。",
          time: "今天 09:42",
          unread: true
        }
      ],
      follow: []
    },
    visibleMessages: []
  },

  onLoad() {
    this.setData({ visibleMessages: this.data.messages.comment });
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 3 });
  },

  selectTab(event: any) {
    const activeTab = event.currentTarget.dataset.id;
    this.setData({
      activeTab,
      visibleMessages: this.data.messages[activeTab]
    });
  },

  markAllRead() {
    const messages = { ...this.data.messages };
    Object.keys(messages).forEach((key) => {
      messages[key] = messages[key].map((item: any) => ({
        ...item,
        unread: false
      }));
    });
    this.setData({
      messages,
      visibleMessages: messages[this.data.activeTab]
    });
    wx.showToast({ title: "已全部标为已读", icon: "none" });
  }
});
