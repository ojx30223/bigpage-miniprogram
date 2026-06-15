Page({
  data: {
    info: {}
  },

  onLoad(options) {
    const id = options.id;
    this.getCollectInfo(id);
  },

  getCollectInfo(id) {
    const photographerList = [
      {
        id: 1,
        name: "阿凯",
        year: 5,
        tag: "胶片风 | 纪实",
        price: 299,
        half: 1299,
        star: 4.9,
        status: "空闲",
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
        status: "空闲",
        p1: "/images/g1.jpg",
        p2: "/images/g2.jpg",
        p3: "/images/g3.jpg"
      }
    ];
    const currentInfo = photographerList.find(item => item.id == id) || photographerList[0];
    const data = {
      id: currentInfo.id,
      cover: currentInfo.p1,
      name: currentInfo.name,
      title: `${currentInfo.tag} | ${currentInfo.year}年拍摄经验`,
      price: currentInfo.price,
      halfPrice: currentInfo.half,
      star: currentInfo.star,
      status: currentInfo.status,
      desc: `${currentInfo.year}年拍摄经验，擅长${currentInfo.tag.split(' | ').join('、')}风格，评分${currentInfo.star}分，当前状态：${currentInfo.status}。`,
      works: [currentInfo.p1, currentInfo.p2, currentInfo.p3]
    };
    this.setData({ info: data });
  },

  goChat(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/chat/chat?id=${id}` });
  },

  goOrder(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/order/order?id=${id}` });
  }
});