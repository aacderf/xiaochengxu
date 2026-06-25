Component({
  data: {
    selected: 0,
    tabs: [
      { pagePath: "/pages/knowledge/index", text: "知识区", glyph: "知" },
      { pagePath: "/pages/chat/index", text: "闲聊", glyph: "聊" },
      { pagePath: "/pages/publish/index", text: "发布", glyph: "+" },
      { pagePath: "/pages/messages/index", text: "消息", glyph: "信" },
      { pagePath: "/pages/profile/index", text: "我的", glyph: "我" }
    ]
  },
  methods: {
    switchTab(this: any, event: any) {
      const index = Number(event.currentTarget.dataset.index);
      const tab = this.data.tabs[index];
      if (!tab) return;
      wx.switchTab({ url: tab.pagePath });
    }
  }
});
