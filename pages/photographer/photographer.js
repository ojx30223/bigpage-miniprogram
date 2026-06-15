Page({
  data: {
    list: [],
    // 新增：状态导航配置
    statusNavList: [
      { key: 'all', label: '全部摄影师' },
      { key: '空闲', label: '空闲摄影师' },
      { key: '忙碌', label: '忙碌摄影师' }
    ],
    activeStatus: 'all', // 默认选中全部
    filteredList: [] // 筛选后的列表
  },

  onLoad() {
    this.getPhotographerList();
  },

  onShow() {
    // 页面显示时重新拉取数据，确保状态修改后实时更新
    this.getPhotographerList();
  },

  // 获取完整摄影师列表（保留原有逻辑，新增状态字段初始化）
  getPhotographerList() {
    // 1. 默认数据（重构：补充/修正status字段，仅保留空闲/忙碌）
    const defaultList = [
      {
        id: 1,
        name: "阿凯",
        year: 5,
        tag: "胶片风 | 纪实",
        price: 299,
        half: 1299,
        star: 4.9,
        status: "空闲", // 仅保留空闲/忙碌
        p1: "/images/p1.jpg",
        p2: "/images/p2.jpg",
        p3: "/images/p3.jpg"
      },
      {
        id: 2,
        name: "小夏",
        year: 3,
        tag: "清新 | 夜景",
        price: 269,
        half: 1199,
        star: 4.8,
        status: "忙碌", // 重构：修改为忙碌，区分状态
        p1: "/images/g1.jpg",
        p2: "/images/g2.jpg",
        p3: "/images/g3.jpg"
      }
    ];

    // 2. 读取本地注册的摄影师数据
    const registerList = wx.getStorageSync("photographerList") || [];

    // 3. 合并默认数据和注册数据，按 id 去重（注册数据优先级更高）
    const allList = [...defaultList, ...registerList];
    const uniqueList = Array.from(new Map(allList.map(item => [item.id, item])).values());

    this.setData({ 
      list: uniqueList 
    }, () => {
      // 数据加载完成后，初始化筛选列表
      this.filterByStatus('all');
    });
  },

  // 新增：状态筛选核心方法
  filterByStatus(statusKey) {
    let filteredList = [];
    if (statusKey === 'all') {
      filteredList = this.data.list;
    } else {
      filteredList = this.data.list.filter(item => item.status === statusKey);
    }
    this.setData({
      filteredList: filteredList,
      activeStatus: statusKey
    });
  },

  // 新增：导航栏切换状态
  switchStatus(e) {
    const statusKey = e.currentTarget.dataset.key;
    this.filterByStatus(statusKey);
  },

  // 原有方法：保留
  goChat(e) {
    let id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/chat/chat?id=${id}` })
  },

  // 原有方法：保留
  goDetail(e) {
    let id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/photoDetail/photoDetail?id=${id}` })
  }
})