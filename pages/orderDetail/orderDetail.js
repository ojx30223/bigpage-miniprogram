Page({
  data:{s:0},
  onLoad(o){this.setData({s:Number(o.status)||0})},
  goChat(){wx.navigateTo({url:'/pages/chat/chat?id=1'})},
  cancel(){this.setData({s:4});wx.showToast({title:'已取消'})}
})