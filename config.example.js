/* 图匠 PixBatch 站点配置示例 —— 复制为 config.js 后按需修改（不要直接改本文件）。
 * 下面填的是示例值，部署前请替换成你自己的真实信息。
 */
window.PIXBATCH_CONFIG = {
  // 方式 A：填平台结账链接（推荐，平台自动发货，页面不弹收款码）
  // checkoutUrl: "https://你的店铺域名/checkout/pixbatch-pro",
  checkoutUrl: "",

  // 方式 B：不填结账链接时走内嵌收款弹层（把收款码图片放到 assets/pay/ 下）
  wechatQr: "assets/pay/wechat.png",
  alipayQr: "assets/pay/alipay.png",

  price: 49,
  priceOriginal: 79,

  contact: "微信：your-wechat-id",
  contactEmail: "support@your-domain.example",
  deliveryNote: "付款后请把付款截图和下单邮箱发给卖家，人工核对后 24 小时内发放 Pro 完整版文件（图匠PixBatch-Pro.html）。"
};