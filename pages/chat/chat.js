Page({
  data: {
    photographer: {},
    inputValue: "",
    msgList: [],
    isFocus: true
  },

  onLoad(options) {
    // 1. 获取摄影师ID
    const id = options.id;
    if (!id) {
      wx.showToast({ title: "摄影师信息异常", icon: "none" });
      wx.navigateBack();
      return;
    }

    // 2. 读取摄影师列表（本地存储）
    const registerList = wx.getStorageSync("photographerList") || [];
    const defaultList = [
      {
        id: 1,
        name: "阿凯",
        year: 5,
        tag: "胶片风 | 纪实",
        status: "空闲",
        avatar: "/images/default.png"
      },
      {
        id: 2,
        name: "小夏",
        year: 3,
        tag: "清新 | 夜景",
        status: "忙碌",
        avatar: "/images/default.png"
      }
    ];

    // 3. 匹配对应摄影师
    const allList = [...defaultList, ...registerList];
    const target = allList.find(item => item.id == id);
    if (!target) {
      wx.showToast({ title: "未找到该摄影师", icon: "none" });
      wx.navigateBack();
      return;
    }
    this.setData({ photographer: target });
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 输入框内容变化
  inputMsg(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  // 发送消息（核心：极简逻辑，保证能运行）
  sendMsg() {
    // 1. 非空校验
    const content = this.data.inputValue.trim();
    if (!content) {
      wx.showToast({ title: "请输入消息内容", icon: "none" });
      return;
    }

    // 2. 添加自己的消息
    const newMsg = {
      type: "me",
      content: content,
      avatar: "/images/default.png"
    };
    const newList = [...this.data.msgList, newMsg];
    this.setData({
      msgList: newList,
      inputValue: "" // 清空输入框
    });

    // 3. 发送成功提示
    wx.showToast({ title: "消息发送成功", icon: "success" });
  }
});