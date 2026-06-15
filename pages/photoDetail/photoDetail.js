Page({
  data: {
    photographer: {}
  },

  onLoad(options) {
    // 1. 强制将URL传递的ID转为数字（核心！）
    const id = Number(options.id);
    if (!id || isNaN(id)) { 
      wx.showToast({ title: "摄影师ID异常", icon: "none" });
      wx.navigateBack();
      return;
    }

    // 2. 读取并格式化【注册列表】（重点：补全缺失字段、强制转数字）
    const registerList = wx.getStorageSync("photographerList") || [];
    const formatRegisterList = registerList.map(item => ({
      // 保留原有字段
      ...item,
      // 强制ID为数字（注册时可能存成字符串）
      id: Number(item.id) || 0,
      // 补全核心字段（避免注册时未填写导致undefined）
      price: Number(item.price) || 0, // 价格转数字，缺失则默认0
      half: Number(item.half) || 0,   // 半天价转数字，缺失则默认0
      status: item.status || "空闲",  // 状态缺失则默认“空闲”
      name: item.name || "未命名摄影师" // 名称缺失则兜底
    }));

    // 默认列表（保留）
    const defaultList = [
      {
        id: 1,
        name: "阿凯",
        year: 5,
        tag: "胶片风 | 纪实",
        price: 299,
        half: 1299,
        star: 4.9,
        status: "空闲"
      },
      {
        id: 2,
        name: "小夏",
        year: 3,
        tag: "清新 | 夜景",
        price: 269,
        half: 1199,
        star: 4.8,
        status: "忙碌"
      }
    ];

    // 3. 合并列表（保证数据源一致）
    const mergeMap = new Map();
    defaultList.forEach(item => mergeMap.set(item.id, item));
    formatRegisterList.forEach(item => {
      // 仅合并ID有效（非0）的注册摄影师
      if (item.id !== 0) {
        mergeMap.set(item.id, item);
      }
    });
    const allList = Array.from(mergeMap.values());

    // 4. 精准匹配摄影师
    const targetPhotographer = allList.find(item => item.id === id);
    if (!targetPhotographer) {
      wx.showToast({ title: "未找到该摄影师", icon: "none" });
      wx.navigateBack();
      return;
    }

    this.setData({ photographer: targetPhotographer });
  },

  // 私聊跳转逻辑
  goChat(e) {
    const id = Number(e.currentTarget.dataset.id);
    wx.navigateTo({ url: `/pages/chat/chat?id=${id}` });
  },

  // 立即下单核心逻辑（适配注册摄影师）
  goOrder() {
    const { photographer } = this.data;
    // 1. 容错校验（适配注册数据缺失）
    if (photographer.price === 0) {
      wx.showToast({ title: "该摄影师未设置小时单价", icon: "none" });
      return;
    }
    if (photographer.half === 0) {
      wx.showToast({ title: "该摄影师未设置半天套餐价", icon: "none" });
      return;
    }
    // 2. 下单成功提示（无云开发，仅本地提示）
    wx.showToast({ 
      title: `下单成功！${photographer.name} · 小时¥${photographer.price}`, 
      icon: "success",
      duration: 2000
    });
    // 打印日志，方便排查注册数据
    console.log("注册摄影师下单数据：", photographer);
  },

  // 置空预览图片方法（避免无图片时调用报错）
  previewImage() {}
});