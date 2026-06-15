Page({
  data:{id:1,name:"",price:299,deposit:90,addr:"",time:"",date:""},
  onLoad(o){let id=o.id||1;this.setData({id,name:id==1?"阿凯":"小夏",price:Number(o.price)||299,deposit:Math.ceil((Number(o.price)||299)*0.3)})},
  setAddr(e){this.setData({addr:e.detail.value})},
  setTime(e){this.setData({time:e.detail.value})},
  setDate(e){this.setData({date:e.detail.value})},
  submit(){wx.showToast({title:'下单成功'});setTimeout(()=>{wx.redirectTo({url:'/pages/orderDetail/orderDetail?status=2'})},1500)}
})