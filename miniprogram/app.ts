App({
  globalData: {
    cloudEnabled: false,
    paymentEnabled: false
  },
  onLaunch() {
    const launchCount = Number(wx.getStorageSync("launchCount") || 0) + 1;
    wx.setStorageSync("launchCount", launchCount);
  }
});
