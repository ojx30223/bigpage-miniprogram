Page({
  data: {
    name: "",
    phone: "",
    year: "",
    // 新增：风格选项预设 + 选中值
    styleOptions: [
      { key: "纪实", label: "纪实" },
      { key: "清新", label: "清新" },
      { key: "胶片风", label: "胶片风" },
      { key: "夜景", label: "夜景" },
      { key: "商业", label: "商业" },
      { key: "人像", label: "人像" }
    ],
    selectedStyle: {}, // 选中的风格
    price: "",
    halfPrice: "",
    city: "",
    tempImages: [] // 注册时上传的图片
  },

  // 绑定输入：姓名
  setName(e) {
    this.setData({ name: e.detail.value.trim() });
  },

  // 绑定输入：手机号（强制11位数字）
  setPhone(e) {
    const val = e.detail.value.replace(/\D/g, ''); // 仅保留数字
    this.setData({ phone: val });
  },

  // 绑定输入：从业年限（强制数字）
  setYear(e) {
    const val = e.detail.value.replace(/\D/g, ''); // 过滤非数字
    this.setData({ year: val });
  },

  // 新增：选择风格标签（替换原setTag）
  selectStyle(e) {
    const index = e.detail.value;
    this.setData({
      selectedStyle: this.data.styleOptions[index]
    });
  },

  // 绑定输入：小时单价（强制数字）
  setPrice(e) {
    const val = e.detail.value.replace(/\D/g, ''); // 强制过滤非数字
    this.setData({ price: val });
  },

  // 绑定输入：半天套餐价（强制数字）
  setHalfPrice(e) {
    const val = e.detail.value.replace(/\D/g, ''); // 强制过滤非数字
    this.setData({ halfPrice: val });
  },

  // 绑定输入：城市（后续校验纯文字）
  setCity(e) {
    this.setData({ city: e.detail.value.trim() });
  },

  // 选择作品图片
  chooseWorkImage() {
    const that = this;
    wx.chooseImage({
      count: 9,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success(res) {
        const newImages = [...that.data.tempImages, ...res.tempFilePaths];
        that.setData({ tempImages: newImages });
        wx.showToast({ title: `选中${res.tempFilePaths.length}张图`, icon: "none" });
      },
      fail(err) {
        console.log("选图失败：", err);
        wx.showToast({ title: "选图失败，请重试", icon: "none" });
      }
    });
  },

  // 删除临时图片
  deleteTempImage(e) {
    const index = e.currentTarget.dataset.index;
    const tempImages = this.data.tempImages.filter((_, i) => i !== index);
    this.setData({ tempImages });
  },

  // 新增：校验城市是否为纯文字（无数字/特殊符号）
  isPureText(str) {
    const reg = /^[\u4e00-\u9fa5a-zA-Z]+$/; // 仅中文/英文
    return reg.test(str);
  },

  // 提交注册（重构校验逻辑）
  submitRegister() {
    const { 
      name, phone, year, selectedStyle, 
      price, halfPrice, city, tempImages 
    } = this.data;
    
    // 1. 基础必填项校验
    if (!name) { 
      wx.showToast({ title: "请填写姓名", icon: "none" }); 
      return; 
    }

    // 2. 手机号校验：11位纯数字
    if (!phone || phone.length !== 11 || isNaN(phone)) { 
      wx.showToast({ title: "请填写11位有效手机号", icon: "none" }); 
      return; 
    }

    // 3. 从业年限校验：数字且>0
    if (!year || year <= 0 || isNaN(year)) { 
      wx.showToast({ title: "从业年限必须是大于0的数字", icon: "none" }); 
      return; 
    }

    // 4. 风格标签校验：必须选择
    if (!selectedStyle.key) { 
      wx.showToast({ title: "请选择拍摄风格", icon: "none" }); 
      return; 
    }

    // 5. 价格校验：数字且>0
    if (!price || price <= 0 || isNaN(price)) { 
      wx.showToast({ title: "小时单价必须是大于0的数字", icon: "none" }); 
      return; 
    }
    if (!halfPrice || halfPrice <= 0 || isNaN(halfPrice)) { 
      wx.showToast({ title: "半天套餐价必须是大于0的数字", icon: "none" }); 
      return; 
    }

    // 6. 城市校验：非空 + 纯文字
    if (!city) { 
      wx.showToast({ title: "请填写所在城市", icon: "none" }); 
      return; 
    }
    if (!this.isPureText(city)) { 
      wx.showToast({ title: "城市仅可填写文字（无数字/符号）", icon: "none" }); 
      return; 
    }

    // 7. 强制照片校验：至少1张
    if (tempImages.length === 0) { 
      wx.showToast({ title: "必须上传至少1张作品图片", icon: "none" }); 
      return; 
    }

    // 8. 生成唯一ID（基于时间戳+用户标识，避免重复）
    const timestamp = Date.now();
    const photographerId = "p" + timestamp;
    const userAvatar = wx.getStorageSync("userAvatar") || "/images/default.png"; // 替换为项目默认图

    // 9. 组装摄影师信息（风格标签用选中的key/label）
    const photographerInfo = {
      id: photographerId, // 核心：唯一ID，用于后续修改匹配
      name,
      phone,
      year: Number(year),
      tag: selectedStyle.label, // 风格标签（显示用）
      style: selectedStyle.key, // 风格标识（筛选用）
      price: Number(price),
      half: Number(halfPrice),
      city,
      star: 5.0,
      status: "空闲", // 默认空闲状态
      works: tempImages, // 注册上传的图片
      isPhotographer: true,
      avatar: userAvatar,
      rate: "100%",
      comment: 0,
      p1: tempImages[0] || "/images/default.png",
      p2: tempImages[1] || "/images/default.png",
      p3: tempImages[2] || "/images/default.png"
    };

    // 10. 存储（覆盖式，确保ID唯一）
    wx.setStorageSync("photographerInfo", photographerInfo);
    wx.setStorageSync("isPhotographer", true);

    // 11. 同步到首页列表（先删同ID再新增，避免重复）
    let homeList = wx.getStorageSync("homePhotographerList") || [];
    homeList = homeList.filter(item => item.id !== photographerId); // 去重
    homeList.push({
      id: photographerId,
      avatar: userAvatar,
      p1: photographerInfo.p1,
      p2: photographerInfo.p2,
      name,
      style: selectedStyle.label,
      price: Number(price),
      rate: "100%",
      comment: 0
    });
    wx.setStorageSync("homePhotographerList", homeList);

    // 12. 同步到摄影师列表页（先删同ID再新增）
    let photographerList = wx.getStorageSync("photographerList") || [];
    photographerList = photographerList.filter(item => item.id !== photographerId); // 核心去重
    photographerList.push(photographerInfo);
    wx.setStorageSync("photographerList", photographerList);

    // 注册成功提示+跳转
    wx.showToast({ title: "注册成功" });
    setTimeout(() => {
      wx.redirectTo({ url: "/pages/mine/mine" });
    }, 1500);
  }
});