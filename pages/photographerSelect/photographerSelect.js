Page({
  data: {
    photographerList: [
      {
        id: 1,
        name: "阿凯",
        year: 5,
        tag: "胶片风 | 纪实",
        price: 299,
        half: 1299,
        star: 4.9,
        status: "空闲",
        avatar: "/images/avatar1.jpg",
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
        avatar: "/images/avatar2.jpg",
        p1: "/images/g1.jpg",
        p2: "/images/g2.jpg",
        p3: "/images/g3.jpg"
      }
    ]
  },

  choosePhotographer(e) {
    const { id, name } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/chat/chat?id=${id}&name=${name}`
    });
  },

  onLoad(options) {}
});