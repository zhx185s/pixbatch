/* 图匠 PixBatch 站点配置 —— 上线前只改这一个文件。
 *
 * checkoutUrl 非空：所有购买按钮（[data-checkout]）直接跳转到该结账链接，由平台自动交付 Pro 压缩包。
 * checkoutUrl 为空：点击购买按钮会打开内嵌收款弹层，读取 wechatQr / alipayQr 收款码图片，
 *                   并如实提示「凭付款凭证人工发放」（不做自动验单）。
 * 未配置收款码时不放假二维码，只显示清晰占位说明。
 */
window.PIXBATCH_CONFIG = {
  checkoutUrl: "",            // 例：https://你的店铺域名/l/xxx  （填了它就不走收款弹层）
  wechatQr: "",               // 例：assets/pay/wechat.png
  alipayQr: "",               // 例：assets/pay/alipay.png
  price: 49,                  // 首发价（元）
  priceOriginal: 79,          // 原价（元）
  contact: "",                // 例：微信 pixbatch  /  QQ 123456
  contactEmail: "",           // 例：hello@yourdomain.com
  deliveryNote: "付款后请保留付款凭证并联系卖家，人工核对后发放 Pro 完整版文件（图匠PixBatch-Pro.html）。"
};