Page({
  data: {
    cateId: 0,
    cateName: "",
    list: []
  },
  onLoad(options) {
    const { id, name } = options;
    this.setData({
      cateId: Number(id),
      cateName: name
    });
    // 模拟分类数据加载
    this.loadCategoryData();
  },
  loadCategoryData() {
    // 根据分类ID模拟不同数据
    let mockList = [];
    if (this.data.cateId === 1) { // 旅拍
      mockList = [
        { id: 1, name: "阿凯-上海旅拍", desc: "胶片纪实风 | 含3套服装", price: 299, cover: "/images/p1.jpg" },
        { id: 3, name: "木子-北京街拍", desc: "潮酷风格 | 底片全送", price: 329, cover: "/images/p2.jpg" }
      ];
    } else if (this.data.cateId === 2) { // 写真
      mockList = [
        { id: 2, name: "小夏-杭州写真", desc: "清新夜景 | 含精修10张", price: 269, cover: "/images/g1.jpg" },
        { id: 4, name: "阿杰-成都古风", desc: "汉服造型 | 含妆造", price: 399, cover: "/images/g2.jpg" }
      ];
    }
    this.setData({ list: mockList });
  },
  // 跳转到详情页
  goToDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/photoDetail/photoDetail?id=${id}`
    });
  }
});