Page({
  data: {
    verified: false,
    runnerStatus: "none",
    pushEnabled: false,
    balance: "18.60",
    pendingIncome: "8.00",
    stats: [
      { label: "关注", value: 12 },
      { label: "获赞", value: 108 },
      { label: "收藏", value: 8 },
      { label: "互助币", value: 24 }
    ],
    orderActions: [
      { id: "published", title: "我的发布", glyph: "发", count: 1 },
      { id: "answers", title: "我的回答", glyph: "答", count: 2 },
      { id: "orders", title: "我的订单", glyph: "单", count: 1 },
      { id: "favorites", title: "我的收藏", glyph: "藏", count: 0 }
    ],
    creatorTools: [
      { id: "income", title: "收益中心", note: "查看结算和明细", glyph: "益" },
      { id: "drafts", title: "草稿箱", note: "继续编辑 1 篇草稿", glyph: "稿" },
      { id: "creator-rules", title: "创作者规则", note: "内容审核与激励", glyph: "规" }
    ],
    serviceGroups: [
      {
        title: "校园身份",
        items: [
          { id: "verification", title: "校内认证", note: "回答与接单前需要完成", glyph: "校" },
          { id: "runner", title: "成为跑腿员", note: "实名审核与接单规则", glyph: "跑" },
          { id: "credit", title: "信用与违规记录", note: "当前信用良好", glyph: "信" }
        ]
      },
      {
        title: "设置与支持",
        items: [
          { id: "notifications", title: "消息与订阅提醒", note: "订单、审核和互动通知", glyph: "铃" },
          { id: "privacy", title: "隐私与内容偏好", note: "管理公开信息和推荐", glyph: "隐" },
          { id: "feedback", title: "意见反馈", note: "提交问题和产品建议", glyph: "议" },
          { id: "about", title: "关于校园互助", note: "版本、规则和联系方式", glyph: "关" }
        ]
      }
    ]
  },

  onLoad() {
    this.setData({
      verified: Boolean(wx.getStorageSync("demoVerified")),
      runnerStatus: wx.getStorageSync("demoRunnerStatus") || "none",
      pushEnabled: Boolean(wx.getStorageSync("messagePushEnabled"))
    });
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 4 });
    this.setData({
      pushEnabled: Boolean(wx.getStorageSync("messagePushEnabled"))
    });
  },

  openOrderAction(event: any) {
    const id = event.currentTarget.dataset.id;
    if (id === "published" || id === "answers") {
      wx.switchTab({ url: "/pages/publish/index" });
      return;
    }
    if (id === "favorites") {
      wx.switchTab({ url: "/pages/knowledge/index" });
      return;
    }
    wx.showActionSheet({
      itemList: ["待付款 0", "进行中 1", "已完成 3", "退款与售后 0"]
    });
  },

  openWallet() {
    wx.showModal({
      title: "收益中心",
      content: `可用余额 ${this.data.balance} 元，待结算 ${this.data.pendingIncome} 元。Demo 不执行真实提现。`,
      confirmText: "查看明细",
      showCancel: false
    });
  },

  openTool(event: any) {
    const id = event.currentTarget.dataset.id;
    if (id === "drafts") {
      wx.switchTab({ url: "/pages/publish/index" });
      return;
    }
    if (id === "income") {
      this.openWallet();
      return;
    }
    wx.showToast({ title: "规则页面将在云端接入后开放", icon: "none" });
  },

  completeVerification() {
    wx.showModal({
      title: this.data.verified ? "校内认证状态" : "模拟校内认证",
      content: this.data.verified
        ? "当前为 Demo 已认证状态。正式版需要邀请码、学号或人工审核。"
        : "此操作只会保存本地 Demo 状态，不上传真实身份信息。",
      confirmText: this.data.verified ? "知道了" : "确认模拟",
      success: (result: any) => {
        if (!result.confirm || this.data.verified) return;
        wx.setStorageSync("demoVerified", true);
        this.setData({ verified: true });
      }
    });
  },

  applyRunner() {
    if (!this.data.verified) {
      wx.showModal({
        title: "需要先完成校内认证",
        content: "跑腿接单涉及线下履约，必须先确认校内身份。",
        confirmText: "去认证",
        success: (result: any) => {
          if (result.confirm) this.completeVerification();
        }
      });
      return;
    }
    if (this.data.runnerStatus === "reviewing") {
      wx.showToast({ title: "申请正在审核中", icon: "none" });
      return;
    }
    wx.showModal({
      title: "申请成为跑腿员",
      content: "正式版还会核验实名信息、服务范围和接单规则。",
      confirmText: "提交申请",
      success: (result: any) => {
        if (!result.confirm) return;
        wx.setStorageSync("demoRunnerStatus", "reviewing");
        this.setData({ runnerStatus: "reviewing" });
      }
    });
  },

  toggleNotifications() {
    const pushEnabled = !this.data.pushEnabled;
    wx.setStorageSync("messagePushEnabled", pushEnabled);
    this.setData({ pushEnabled });
    wx.showToast({
      title: pushEnabled ? "已开启 Demo 提醒" : "已关闭 Demo 提醒",
      icon: "none"
    });
  },

  openService(event: any) {
    const id = event.currentTarget.dataset.id;
    if (id === "verification") {
      this.completeVerification();
      return;
    }
    if (id === "runner") {
      this.applyRunner();
      return;
    }
    if (id === "notifications") {
      this.toggleNotifications();
      return;
    }
    if (id === "feedback") {
      wx.showModal({
        title: "意见反馈",
        content: "Demo 已预留反馈入口。正式版会支持问题类型、描述和截图上传。",
        confirmText: "知道了",
        showCancel: false
      });
      return;
    }
    wx.showToast({ title: "功能入口已预留", icon: "none" });
  }
});
