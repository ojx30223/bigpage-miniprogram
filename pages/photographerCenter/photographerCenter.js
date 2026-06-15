Page({
  data: {
    info: {},        // 当前摄影师信息
    tempImages: []   // 临时上传的作品图片
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    // 1. 读取本地存储的摄影师信息
    const info = wx.getStorageSync("photographerInfo") || {};
    
    // 2. 初始化状态：无status字段时默认设为“空闲”，且仅保留“空闲/忙碌”两种值
    if (!info.status || !["空闲", "忙碌"].includes(info.status)) {
      info.status = "空闲";
    }

    // 3. 初始化临时图片（从已保存的作品中读取）
    this.setData({
      info,
      tempImages: info.works || []
    });
  },

  /**
   * 状态切换（radio-group互斥单选）
   */
  changeStatus(e) {
    const newStatus = e.detail.value;
    // 仅状态变化时更新，避免重复操作
    if (this.data.info.status !== newStatus) {
      this.setData({
        "info.status": newStatus
      });
      wx.showToast({
        title: `已切换为${newStatus}状态`,
        icon: "none",
        duration: 1500
      });
    }
  },

  /**
   * 修改小时单价（过滤非数字）
   */
  setPrice(e) {
    const val = e.detail.value.replace(/\D/g, ''); // 仅保留数字
    this.setData({ "info.price": val });
  },

  /**
   * 修改半天套餐价（过滤非数字）
   */
  setHalfPrice(e) {
    const val = e.detail.value.replace(/\D/g, '');
    this.setData({ "info.half": val });
  },

  /**
   * 选择作品图片
   */
  chooseWorkImage() {
    const that = this;
    wx.chooseImage({
      count: 9,                // 最多选9张
      sizeType: ['original', 'compressed'], // 原图/压缩图
      sourceType: ['album', 'camera'],      // 相册/相机
      success(res) {
        // 合并已有图片和新选图片
        const newImages = [...that.data.tempImages, ...res.tempFilePaths];
        that.setData({ tempImages: newImages });
        wx.showToast({ 
          title: `选中${res.tempFilePaths.length}张图`, 
          icon: "none" 
        });
      },
      fail(err) {
        console.error("选图失败：", err);
        wx.showToast({ 
          title: "选图失败，请重试", 
          icon: "none" 
        });
      }
    });
  },

  /**
   * 删除临时图片
   */
  deleteWorkImage(e) {
    const index = e.currentTarget.dataset.index;
    const tempImages = this.data.tempImages.filter((_, i) => i !== index);
    this.setData({ tempImages });
  },

  /**
   * 保存所有信息（含状态、价格、作品）
   */
  saveInfo() {
    const { info, tempImages } = this.data;

    // 1. 校验价格：必须是大于0的数字
    if (!info.price || info.price <= 0 || isNaN(info.price)) {
      wx.showToast({ title: "小时单价必须为大于0的数字", icon: "none" });
      return;
    }
    if (!info.half || info.half <= 0 || isNaN(info.half)) {
      wx.showToast({ title: "半天套餐价必须为大于0的数字", icon: "none" });
      return;
    }

    // 2. 校验摄影师ID：必须存在（避免未注册直接进入）
    if (!info.id) {
      wx.showToast({ title: "摄影师信息异常，请重新注册", icon: "none" });
      return;
    }

    // 3. 更新作品图片和封面图
    info.works = tempImages;
    info.p1 = tempImages[0] || "/images/default.png"; // 封面图1
    info.p2 = tempImages[1] || "/images/default.png"; // 封面图2
    info.p3 = tempImages[2] || "/images/default.png"; // 封面图3

    // 4. 保存到本地存储（覆盖原有信息）
    wx.setStorageSync("photographerInfo", info);

    // 5. 同步更新首页摄影师列表（按ID匹配，避免重复）
    let homeList = wx.getStorageSync("homePhotographerList") || [];
    const homeIndex = homeList.findIndex(item => item.id === info.id);
    if (homeIndex > -1) {
      // 存在则更新
      homeList[homeIndex] = {
        ...homeList[homeIndex],
        p1: info.p1,
        p2: info.p2,
        p3: info.p3,
        price: info.price,
        half: info.half,
        name: info.name,
        tag: info.tag,
        status: info.status // 同步状态
      };
    } else {
      // 不存在则新增（兼容首次注册未同步）
      homeList.push({
        id: info.id,
        avatar: info.avatar || "/images/default.png",
        p1: info.p1,
        p2: info.p2,
        p3: info.p3,
        name: info.name,
        tag: info.tag,
        price: info.price,
        half: info.half,
        rate: "100%",
        comment: 0,
        status: info.status
      });
    }
    wx.setStorageSync("homePhotographerList", homeList);

    // 6. 同步更新摄影师列表页数据
    let photographerList = wx.getStorageSync("photographerList") || [];
    const pIndex = photographerList.findIndex(item => item.id === info.id);
    if (pIndex > -1) {
      // 存在则更新（覆盖所有字段，含状态）
      photographerList[pIndex] = {
        ...photographerList[pIndex],
        ...info
      };
    } else {
      // 不存在则新增
      photographerList.push(info);
    }
    wx.setStorageSync("photographerList", photographerList);

    // 7. 保存成功提示
    wx.showToast({ title: "保存成功", icon: "success" });
    this.setData({ "info.works": tempImages });
  }
});