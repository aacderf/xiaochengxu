Page({
  data: {
    verified: false,
    stats: [
      { label: "发布", value: 3 },
      { label: "回答", value: 1 },
      { label: "收藏", value: 8 },
      { label: "互助币", value: 12 }
    ],
    groups: [
      {
        title: "内容与订单",
        items: [
          { title: "我的发布", note: "草稿、审核与公开内容", glyph: "发" },
          { title: "我的回答", note: "待审核、已采纳与结算", glyph: "答" },
          { title: "我的订单", note: "资料、提问和跑腿订单", glyph: "单" }
        ]
      },
      {
        title: "身份与收益",
        items: [
          { title: "校内认证", note: "当前为 Demo 未认证状态", glyph: "校" },
          { title: "成为跑腿员", note: "正式版需要实名和校内审核", glyph: "跑" },
          { title: "收益与激励", note: "收益、互助币和兑换中心", glyph: "益" }
        ]
      },
      {
        title: "平台支持",
        items: [
          { title: "发布规则", note: "了解审核与内容边界", glyph: "规" },
          { title: "意见反馈", note: "提交问题与产品建议", glyph: "议" }
        ]
      }
    ]
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 4 });
  },

  openItem(event: any) {
    const title = event.currentTarget.dataset.title;
    if (title === "校内认证") {
      this.setData({ verified: true });
      wx.showToast({ title: "已切换为 Demo 认证状态", icon: "none" });
      return;
    }
    wx.showToast({ title: `${title}将在后续接入`, icon: "none" });
  }
});
