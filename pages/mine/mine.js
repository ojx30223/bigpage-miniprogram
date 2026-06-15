Page({
  data: {
    userInfo: {
      avatarUrl: "", 
      nickName: "点击设置昵称"
    },
    isPhotographer: false,
    // 新增：我的收藏数据（可从缓存/接口获取）
    collectList: [
      { id: 1, imgUrl: "/images/avatar1.jpg" },
      { id: 2, imgUrl: "/images/avatar2.jpg" },
      // 可扩展更多收藏数据
    ]
  },

  onChooseAvatar(e) {
    const { avatarUrl } = e.detail
    this.setData({
      "userInfo.avatarUrl": avatarUrl
    })
    wx.setStorageSync("userAvatar", avatarUrl)
  },

  onNicknameInput(e) {
    const nickName = e.detail.value
    this.setData({
      "userInfo.nickName": nickName
    })
    wx.setStorageSync("userNickName", nickName)
  },

  onShow() {
    const avatar = wx.getStorageSync("userAvatar")
    const name = wx.getStorageSync("userNickName")
    const isPhotographer = wx.getStorageSync("isPhotographer") || false;
    // 新增：获取收藏数据（示例从缓存获取，实际可从接口）
    const collectList = wx.getStorageSync("collectList") || this.data.collectList;
    
    if (avatar) {
      this.setData({ "userInfo.avatarUrl": avatar })
    }
    if (name) {
      this.setData({ "userInfo.nickName": name })
    }
    this.setData({ isPhotographer, collectList });
  },

  goPhotographerRegister() {
    wx.navigateTo({ url: "/pages/photographerRegister/photographerRegister" });
  },

  goPhotographerCenter() {
    wx.navigateTo({ url: "/pages/photographerCenter/photographerCenter" });
  },

  goOrder(e) {
    let s = e.currentTarget.dataset.status
    wx.navigateTo({ url: `/pages/orderDetail/orderDetail?status=${s}` })
  },

  goChat() {
    wx.navigateTo({ 
      url: "/pages/photographerSelect/photographerSelect" 
    });
  },

  // 新增：跳转到拍摄须知页面
  goShootingNotice() {
    wx.navigateTo({ url: "/pages/shootingNotice/shootingNotice" });
  },

  // 新增：跳转到退款规则页面
  goRefundRule() {
    wx.navigateTo({ url: "/pages/refundRule/refundRule" });
  },

  goContactService() {
    wx.showModal({
      title: '联系客服',
      content: '是否拨打客服电话：400-123-4567？',
      confirmText: '拨打',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '400-123-4567',
            fail: (err) => {
              wx.showToast({ title: '拨打电话失败', icon: 'none' });
            }
          });
        }
      }
    });
  },

  // 新增：我的收藏点击事件（可查看收藏详情）
  goCollectDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/collectDetail/collectDetail?id=${id}` });
  },

  // 新增：页面分享（可选）
  onShareAppMessage() {
    return {
      title: '我的个人中心',
      path: '/pages/mine/mine'
    };
  }
})