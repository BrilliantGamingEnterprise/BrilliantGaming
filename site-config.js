/* Brilliant Gaming shared site settings. */
(() => {
const catalogSettings = {
  updatedAt: '2026-07-15',
  timeZone: 'Asia/Kuala_Lumpur',
  whatsappNumber: '60124458242',
  siteUrl: 'https://brilliantgamingtopup.com'
};

const currencySettings = {
  defaultCurrency: 'MYR',
  rates: {
    MYR: 1,
    SGD: 3.0,
    USD: 4.04
  },
  labels: {
    MYR: 'MYR',
    SGD: 'SGD',
    USD: 'USD'
  }
};

const currencyFlagClasses = {
  MYR: 'my',
  SGD: 'sg',
  USD: 'us'
};

// 首页活动轮播。单项活动公布结束时间后，可在对应项目的 endsAt
// 填入带马来西亚时区的 ISO 时间，过期项目会自动从轮播中移除。
const promotionSettings = {
  enabled: true,
  id: 'homepage-tencent-slow-topup',
  showOncePerSession: true,
  delayMs: 700,
  autoAdvanceMs: 5200,
  slides: [
    {
      id: 'tencent-slow-topup-rm64-rm126',
      image: 'assets/images/promotions/tencent-slow-topup-zh-v4.png',
      characterArt: [
        'assets/images/promotions/tencent-slow-libai-official.jpg',
        'assets/images/promotions/tencent-slow-peace-official.jpg'
      ],
      altZh: '王者荣耀国服、和平精英双系统慢充优惠：1000 点券 RM 64，2000 点券 RM 126。预计 30 分钟至 24 小时完成充值。点击联系客服确认库存。',
      altEn: 'Honor of Kings (CN) and Peace Elite slow top-up offer: 1,000 tokens for RM 64 or 2,000 tokens for RM 126. Estimated delivery: 30 minutes to 24 hours. Tap to check availability.',
      whatsappMessageZh: '你好，我想咨询王者荣耀国服／和平精英的慢充优惠（1000 点券 RM 64／2000 点券 RM 126），请问目前有货吗？',
      whatsappMessageEn: 'Hi, is the Honor of Kings (CN) / Peace Elite slow top-up offer available (1,000 tokens RM 64 / 2,000 tokens RM 126)?',
      startsAt: '',
      endsAt: ''
    },
    {
      id: 'genshin-6480-welkin-rm320-2026',
      image: 'assets/images/promotions/genshin-6480-welkin-rm320-v2.png',
      altZh: '原神国际服，充值 6480 创世结晶送月卡（空月祝福），RM 320。',
      altEn: 'Genshin Impact Global: top up 6480 Genesis Crystals and receive a Blessing of the Welkin Moon, RM 320.',
      whatsappMessageZh: '你好，我想询问原神国际服充值 6480 送月卡（空月祝福），RM 320 的活动。',
      whatsappMessageEn: 'Hi, I would like the Genshin Impact Global 6480 Genesis Crystals + free Welkin Moon promotion for RM 320.',
      startsAt: '',
      endsAt: '2026-12-16T00:00:00+08:00'
    }
  ]
};

  globalThis.BGE_SITE_CONFIG = Object.freeze({
    catalogSettings,
    currencySettings,
    currencyFlagClasses,
    promotionSettings: Object.freeze(promotionSettings)
  });
})();
