Page({
  data: {
    tab: 0,
    list: [
      { id: 1, price: 50, limit: 200, name: "旅拍通用券", time: "2025-12-31" },
      { id: 2, price: 100, limit: 500, name: "高端旅拍券", time: "2025-12-20" }
    ]
  },

  // 切换tab
  switchTab(e) {
    this.setData({ tab: e.currentTarget.dataset.index });
  },

  // 使用优惠券
  use(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: "去下单使用", icon: "success" });
    wx.navigateTo({ url: "/pages/index/index" });
  }
});