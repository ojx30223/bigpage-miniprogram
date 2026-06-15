Page({
  data: {
    loading: true,        // 页面加载状态
    bannerList: [],       // 轮播图数据
    // 分类数据（模拟真实业务场景）
    categoryList: [
      { id: 1, name: "旅拍", icon: "/images/cate1.png" },
      { id: 2, name: "写真", icon: "/images/cate2.png" },
      { id: 3, name: "情侣", icon: "/images/cate3.png" },
      { id: 4, name: "亲子", icon: "/images/cate4.png" },
      { id: 5, name: "胶片", icon: "/images/cate5.png" },
      { id: 6, name: "夜景", icon: "/images/cate6.png" },
      { id: 7, name: "古风", icon: "/images/cate7.png" },
      { id: 8, name: "街拍", icon: "/images/cate8.png" }
    ],
    // 推荐列表数据（模拟接口返回）
    recommendList: [],    
    pageNum: 1,           // 分页页码
    pageSize: 10,         // 每页条数
    hasMore: true,        // 是否有更多数据
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadHomeData(); // 加载首页数据
  },

  /**
   * 加载首页核心数据
   */
  loadHomeData() {
    wx.showLoading({ title: '加载中...' });
    
    // 1. 模拟轮播图数据（真实场景替换为接口请求）
    this.setData({
      bannerList: [
        { id: 1, imageUrl: "/images/banner1.jpg" },
        { id: 2, imageUrl: "/images/banner2.jpg" },
        { id: 3, imageUrl: "/images/banner3.jpg" }
      ]
    });

    // 2. 加载推荐列表
    this.loadRecommendList();
    
    wx.hideLoading();
  },

  /**
   * 加载推荐列表（支持分页）
   */
  loadRecommendList() {
    const { pageNum, pageSize } = this.data;
    // 模拟接口返回数据
    const mockData = {
      code: 0,
      data: {
        list: [
          { id: 1, name: "阿凯-上海旅拍", desc: "胶片纪实风 | 含3套服装", price: 299, cover: "/images/p1.jpg" },
          { id: 2, name: "小夏-杭州写真", desc: "清新夜景 | 含精修10张", price: 269, cover: "/images/g1.jpg" },
          { id: 3, name: "木子-北京街拍", desc: "潮酷风格 | 底片全送", price: 329, cover: "/images/p2.jpg" },
          { id: 4, name: "阿杰-成都古风", desc: "汉服造型 | 含妆造", price: 399, cover: "/images/g2.jpg" }
        ],
        total: 8 // 总数据量（模拟分页）
      }
    };

    // 模拟接口请求延迟
    setTimeout(() => {
      if (mockData.code === 0) {
        const newList = mockData.data.list;
        const total = mockData.data.total;
        // 拼接列表数据
        this.setData({
          recommendList: pageNum === 1 ? newList : this.data.recommendList.concat(newList),
          hasMore: this.data.recommendList.length + newList.length < total,
          loading: false
        });
      } else {
        this.setData({ loading: false });
        wx.showToast({ title: '加载失败', icon: 'none' });
      }
    }, 800);
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    // 重置分页参数
    this.setData({
      pageNum: 1,
      hasMore: true,
      loading: true
    });
    // 重新加载推荐列表
    this.loadRecommendList(() => {
      wx.stopPullDownRefresh(); // 停止下拉刷新
    });
  },

  /**
   * 上拉加载更多
   */
  onReachBottom() {
    const { hasMore, loading } = this.data;
    if (hasMore && !loading) {
      this.setData({ pageNum: this.data.pageNum + 1 });
      this.loadRecommendList();
    }
  },

  /**
   * 刷新数据（空数据时点击）
   */
  refreshData() {
    this.setData({ loading: true });
    this.loadHomeData();
  },

  /**
   * 跳转到分类页
   */
  goToCategory(e) {
    const { id } = e.currentTarget.dataset;
    const cateName = this.data.categoryList.find(item => item.id === id)?.name || "分类";
    // 模拟跳转到分类页（真实场景替换为实际页面路径）
    wx.navigateTo({
      url: `/pages/category/category?id=${id}&name=${cateName}`
    });
  },

  /**
   * 跳转到详情页
   */
  goToDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/photoDetail/photoDetail?id=${id}`
    });
  },

  /**
   * 分享功能
   */
  onShareAppMessage() {
    return {
      title: '自助旅拍-精选推荐',
      path: '/pages/index/index',
      imageUrl: '/images/share.png'
    };
  }
});