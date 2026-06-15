const { cityList } = require('../../city');

Page({
  data: {
    tabs: [
      { label: '全部', key: 'all' },
      { label: '城市', key: 'city' },
      { label: '摄影师', key: 'photographer' },
      { label: '单人', key: 'single' },
      { label: '情侣', key: 'couple' }
    ],
    activeTab: 'all',
    originalGallery: [], // 从 PHP 接口获取
    gallery: [],
    cityList: cityList,
    showCityList: cityList,
    searchCity: '',
    cityIndex: 0,
    photographerList: ['阿凯', '小夏'],
    photographerIndex: 0
  },

  onLoad() {
    this.loadImagesFromServer();
  },

  // 从 PHP 接口加载所有图片
  loadImagesFromServer() {
    wx.showLoading({ title: '加载中...' });
    wx.request({
      url: 'http://localhost:8081/getImages.php',
      success: (res) => {
        this.setData({
          originalGallery: res.data,
          gallery: res.data
        });
        wx.hideLoading();
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({ title: '加载失败', icon: 'none' });
        console.error('请求失败', err);
      }
    });
  },

  onTabClick(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ activeTab: key });
    this.filterGallery();
  },

  onSearchCity(e) {
    const keyword = e.detail.value;
    const list = this.data.cityList.filter(city => 
      city.includes(keyword)
    );
    this.setData({
      searchCity: keyword,
      showCityList: list,
      cityIndex: 0
    });
    this.filterGallery();
  },

  onCityChange(e) {
    this.setData({ cityIndex: e.detail.value });
    this.filterGallery();
  },

  onPhotographerChange(e) {
    this.setData({ photographerIndex: e.detail.value });
    this.filterGallery();
  },

  filterGallery() {
    const { 
      originalGallery, 
      activeTab, 
      showCityList, cityIndex, 
      photographerList, photographerIndex 
    } = this.data;

    let filtered = [...originalGallery];

    switch (activeTab) {
      case 'all':
        break;
      case 'single':
        filtered = filtered.filter(item => item.tags.includes('single'));
        break;
      case 'couple':
        filtered = filtered.filter(item => item.tags.includes('couple'));
        break;
      case 'city':
        const city = showCityList[cityIndex] || '';
        filtered = filtered.filter(item => item.city === city);
        break;
      case 'photographer':
        const name = photographerList[photographerIndex];
        filtered = filtered.filter(item => item.name === name);
        break;
    }

    this.setData({ gallery: filtered });
  },

  // 稳定预览：所有图片都是网络地址，100% 可用
  previewImage(e) {
    const current = e.currentTarget.dataset.src;
    const uid = e.currentTarget.dataset.uid;
    const urls = this.data.gallery
      .filter(item => item.uid === uid)
      .map(item => item.img);
  
    if (urls.length === 0) {
      wx.showToast({ title: '暂无预览', icon: 'none' });
      return;
    }
  
    // 显示加载提示
    wx.showLoading({ title: '图片加载中...' });
  
    wx.previewImage({
      current,
      urls,
      success: () => {
        wx.hideLoading();
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('预览失败', err);
        wx.showToast({
          title: '加载缓慢，重试中...',
          icon: 'none',
          duration: 1500
        });
        // 延迟 1.5 秒后重试
        setTimeout(() => {
          wx.previewImage({ current, urls });
        }, 1500);
      }
    });
  },

  goChat(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/chat/chat?id=${id}` });
  }
});