/* Brilliant Gaming game, product and shared price data. */
(() => {
// Malaysia Garena Shells: use integer sen so all three catalogs share exactly RM 0.09 per Shell.
const garenaShellPrice = (shells) => `RM ${((shells * 9) / 100).toFixed(2)}`;

const razerPrice = (base, multiplier) => {
  const amount = Number(base.replace(/^RM\s+/, ''));
  return `RM ${(amount * multiplier).toFixed(2)}`;
};

const pricePresets = {
  // 「雷蛇100美金」：只调整下面的基准价，关联商品自动按倍数计价。
  // 不包含 Razer Gold 点卡、枫之谷 M 9790 点和 X-Hero 4000 / 6000 红钻。
  selectedGamesUsd100: 'RM 380.00',
  get selectedGamesUsd150() { return razerPrice(this.selectedGamesUsd100, 1.5); },
  get selectedGamesUsd200() { return razerPrice(this.selectedGamesUsd100, 2); },
  get selectedGamesUsd300() { return razerPrice(this.selectedGamesUsd100, 3); },
  get selectedGamesUsd400() { return razerPrice(this.selectedGamesUsd100, 4); },
  get selectedGamesUsd450() { return razerPrice(this.selectedGamesUsd100, 4.5); },
  get selectedGamesUsd1000() { return razerPrice(this.selectedGamesUsd100, 10); },

  // 固定名称「登入充值100美金」：以下七款游戏共用，不是「雷蛇100美金」。
  // ROOC、心动小镇、剑侠情缘、蘑菇传奇、Zombie Wave、逆水寒台服、Lands Of Jails。
  loginTopupUsd100: 'RM 360.00',

  // 中国服共用价格：王者荣耀、和平精英、火影忍者、金铲铲等共用的人民币档位。
  // 以后要统一调整中国游戏档位价格，只改这里一次即可。
  cny1: 'RM 1.00',
  cny6: 'RM 6.00',
  cny10: 'RM 10.00',
  cny18: 'RM 15.00',
  cny25: 'RM 20.00',
  cny30: 'RM 24.00',
  cny50: 'RM 38.00',
  cny68: 'RM 48.00',
  cny98: 'RM 68.00',
  cny118: 'RM 82.00',
  cny128: 'RM 88.00',
  cny168: 'RM 109.00',
  cny198: 'RM 132.00',
  cny328: 'RM 218.00',
  cny348: 'RM 228.00',
  cny648: 'RM 425.00',
  cny898: 'RM 585.00',
  cny1298: 'RM 843.00',
  cny1998: 'RM 1288.00'
};

// 最终价格 = 人民币金额 ÷ 对应汇率 + 附加费，再向上进位至整 RM。
// 微信、支付宝、直播平台和中国苹果卡共用的人民币阶梯汇率。
const walletExchangeTiers = Object.freeze([
  Object.freeze({ min: 1, max: 999, rate: 1.50, surcharge: 5 }),
  Object.freeze({ min: 1000, max: 2999, rate: 1.50, surcharge: 0 }),
  Object.freeze({ min: 3000, max: 9999, rate: 1.55, surcharge: 0 }),
  Object.freeze({ min: 10000, max: 29999, rate: 1.56, surcharge: 0 }),
  Object.freeze({ min: 30000, max: null, rate: 1.57, surcharge: 0 })
]);

function formatRmbTopupPrice(amount) {
  const tier = [...walletExchangeTiers].reverse().find((item) => amount >= item.min);
  return `RM ${Math.ceil(amount / tier.rate + tier.surcharge).toFixed(2)}`;
}

// 固定直播档位与自定义金额使用相同规则。
for (const amount of [10, 30, 50, 100, 200, 500, 1000, 2000, 5000, 10000]) {
  pricePresets[`liveCny${amount}`] = formatRmbTopupPrice(amount);
}

const categories = {
  intl: {
    title: '热门国际游戏',
    subtitle: 'Brilliant Gaming 精选热门国际服手游充值。',
    page: 'index.html',
    games: [
      {
        id: 'genshin',
        name: '原神',
        detailName: '国际服 · 原神',
        description: 'Genshin Impact',
        tag: 'Login Top Up',
        image: 'assets/images/games/genshin.jpg',
        detailArt: 'assets/images/games/genshin2.jpg',
        productSections: [
          {
            title: '创世结晶',
            subtitle: 'Genesis Crystal',
            icon: '💎',
            products: [
              { title: '60 创世结晶', en: '60 Genesis Crystals', price: 'RM 3.80', note: '结晶 / Genesis Crystal' },
              { title: '300 + 30 创世结晶', en: '300 + 30 Genesis Crystals', price: 'RM 19.00', note: '结晶 / Genesis Crystal' },
              { title: '980 + 110 创世结晶', en: '980 + 110 Genesis Crystals', price: 'RM 57.00', note: '结晶 / Genesis Crystal' },
              { title: '1980 + 260 创世结晶', en: '1980 + 260 Genesis Crystals', price: 'RM 114.00', note: '结晶 / Genesis Crystal' },
              { title: '3280 + 600 创世结晶', en: '3280 + 600 Genesis Crystals', price: 'RM 180.00', note: '结晶 / Genesis Crystal' },
              { title: '6480 + 1600 创世结晶', en: '6480 + 1600 Genesis Crystals', price: 'RM 350.00', note: '结晶 / Genesis Crystal' },
              { title: '60 - 6480 一条龙', en: 'Full Bundle 60 - 6480 Genesis Crystals', price: 'RM 700.00', note: '一条龙套餐 / Full Bundle' }
            ]
          },
          {
            title: '其他商品',
            subtitle: 'Welkin Moon & Battle Pass',
            icon: '🌙',
            products: [
              { title: '空月祝福', en: 'Blessing of the Welkin Moon', price: 'RM 18.00', note: '月卡 / Monthly Pass' },
              { title: '珍珠纪行', en: 'Gnostic Hymn', price: 'RM 38.00', note: '纪行 / Battle Pass' },
              { title: '珍珠之歌', en: 'Gnostic Chorus', price: 'RM 76.00', note: '纪行升级 / Battle Pass Upgrade' }
            ]
          }
        ]
      },
      {
  id: 'honkai-star-rail',
  name: '崩坏：星穹铁道',
  detailName: '国际服 · 崩坏：星穹铁道',
  description: 'Honkai: Star Rail',
  tag: 'Login Top Up',
  image: 'assets/images/games/honkai-star-rail.jpg',
  detailArt: 'assets/images/games/honkai-star-rail-hero.jpg',
  productSections: [
    {
      title: '古老梦华',
      subtitle: 'Oneiric Shard',
      icon: '◆',
      products: [
        { title: '60 古老梦华', en: '60 Oneiric Shards', price: 'RM 3.80', note: '古老梦华 / Oneiric Shard' },
        { title: '300 + 30 古老梦华', en: '300 + 30 Oneiric Shards', price: 'RM 19.00', note: '古老梦华 / Oneiric Shard' },
        { title: '980 + 110 古老梦华', en: '980 + 110 Oneiric Shards', price: 'RM 57.00', note: '古老梦华 / Oneiric Shard' },
        { title: '1980 + 260 古老梦华', en: '1980 + 260 Oneiric Shards', price: 'RM 114.00', note: '古老梦华 / Oneiric Shard' },
        { title: '3280 + 600 古老梦华', en: '3280 + 600 Oneiric Shards', price: 'RM 180.00', note: '古老梦华 / Oneiric Shard' },
        { title: '6480 + 1600 古老梦华', en: '6480 + 1600 Oneiric Shards', price: 'RM 350.00', note: '古老梦华 / Oneiric Shard' },
        { title: '60 - 6480 一条龙', en: 'Full Bundle 60 - 6480 Oneiric Shards', price: 'RM 700.00', note: '一条龙套餐 / Full Bundle' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Express Supply Pass & Nameless Honor',
      icon: '◆',
      products: [
        { title: '列车补给凭证', en: 'Express Supply Pass', price: 'RM 18.00', note: '月卡 / Monthly Pass' },
        { title: '无名客的荣勋', en: 'Nameless Glory', price: 'RM 38.00', note: '纪行 / Battle Pass' },
        { title: '无名客的奖章', en: 'Nameless Medal', price: 'RM 76.00', note: '纪行升级 / Battle Pass Upgrade' }
      ]
    }
  ]
},
      {
  id: 'zenless-zone-zero',
  name: '绝区零',
  detailName: '国际服 · 绝区零',
  description: 'Zenless Zone Zero',
  tag: 'Login Top Up',
  image: 'assets/images/games/zzz.jpg',
  detailArt: 'assets/images/games/zzz2.jpg',
  productSections: [
    {
      title: '菲林底片',
      subtitle: 'Monochrome',
      icon: '◆',
      products: [
        { title: '60 菲林底片', en: '60 Monochrome', price: 'RM 3.80', note: '菲林底片 / Monochrome' },
        { title: '300 + 30 菲林底片', en: '300 + 30 Monochrome', price: 'RM 19.00', note: '菲林底片 / Monochrome' },
        { title: '980 + 110 菲林底片', en: '980 + 110 Monochrome', price: 'RM 57.00', note: '菲林底片 / Monochrome' },
        { title: '1980 + 260 菲林底片', en: '1980 + 260 Monochrome', price: 'RM 114.00', note: '菲林底片 / Monochrome' },
        { title: '3280 + 600 菲林底片', en: '3280 + 600 Monochrome', price: 'RM 180.00', note: '菲林底片 / Monochrome' },
        { title: '6480 + 1600 菲林底片', en: '6480 + 1600 Monochrome', price: 'RM 350.00', note: '菲林底片 / Monochrome' },
        { title: '60 - 6480 一条龙', en: 'Full Bundle 60 - 6480 Monochrome', price: 'RM 700.00', note: '一条龙套餐 / Full Bundle' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Membership & Plans',
      icon: '◆',
      products: [
        { title: '绳网会员', en: 'Inter-Knot Membership', price: 'RM 18.00', note: '会员 / Membership' },
        { title: '成长计划', en: 'Growth Plan', price: 'RM 38.00', note: '计划 / Plan' },
        { title: '典藏计划', en: 'Premium Plan', price: 'RM 76.00', note: '典藏计划 / Premium Plan' }
      ]
    }
  ]
},
      {
  id: 'wuthering-waves',
  name: '鸣潮',
  detailName: '国际服 · 鸣潮',
  description: 'Wuthering Waves',
  tag: 'Login Top Up',
  image: 'assets/images/games/wuwa.jpg',
  detailArt: 'assets/images/games/wuwa2.jpg',
  productSections: [
    {
      title: '月相',
      subtitle: 'Lunite',
      icon: '◆',
      products: [
        { title: '60 月相', en: '60 Lunite', price: 'RM 3.80', note: '月相 / Lunite' },
        { title: '300 + 30 月相', en: '300 + 30 Lunite', price: 'RM 19.00', note: '月相 / Lunite' },
        { title: '980 + 110 月相', en: '980 + 110 Lunite', price: 'RM 57.00', note: '月相 / Lunite' },
        { title: '1980 + 260 月相', en: '1980 + 260 Lunite', price: 'RM 114.00', note: '月相 / Lunite' },
        { title: '3280 + 600 月相', en: '3280 + 600 Lunite', price: 'RM 180.00', note: '月相 / Lunite' },
        { title: '6480 + 1600 月相', en: '6480 + 1600 Lunite', price: 'RM 350.00', note: '月相 / Lunite' },
        { title: '60 - 6480 一条龙', en: 'Full Bundle 60 - 6480 Lunite', price: 'RM 700.00', note: '一条龙套餐 / Full Bundle' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Subscription & Podcast',
      icon: '◆',
      products: [
        { title: '月相观测卡', en: 'Lunite Subscription', price: 'RM 18.00', note: '月卡 / Monthly Pass' },
        { title: '寰宇频道', en: 'Insider Channel', price: 'RM 38.00', note: '通行证 / Battle Pass' },
        { title: '寰宇特约', en: 'Connoisseur Channel', price: 'RM 76.00', note: '通行证升级 / Premium Battle Pass' }
      ]
    }
  ]
},
      {
  id: 'tower-of-saviors',
  name: '神魔之塔',
  detailName: '神魔之塔',
  description: 'Tower of Saviors',
  tag: 'Login Top Up',
  image: 'assets/images/games/tower-of-saviors-icon.png',
  detailArt: 'assets/images/games/tower-of-saviors-icon.png',
  productSections: [
    {
      title: '魔法石',
      subtitle: 'Magic Stones',
      icon: '◆',
      products: [
        { title: '1 魔法石', en: '1 Magic Stone', price: 'RM 4.50' },
        { title: '6 魔法石', en: '6 Magic Stones', price: 'RM 20' },
        { title: '15 魔法石', en: '15 Magic Stones', price: 'RM 48' },
        { title: '30 魔法石', en: '30 Magic Stones', price: 'RM 84' },
        { title: '60 魔法石', en: '60 Magic Stones', price: 'RM 156' },
        { title: '90 魔法石', en: '90 Magic Stones', price: 'RM 220' },
        { title: '150 魔法石', en: '150 Magic Stones', price: 'RM 323' }
      ]
    }
  ]
},
      {
  id: 'aniimo',
  name: '伊莫',
  detailName: '伊莫',
  description: 'Aniimo',
  tag: 'Login Top Up',
  image: 'assets/images/games/aniimo.jpg',
  detailArt: 'assets/images/games/aniimo2.webp',
  keywords: ['伊莫', 'Aniimo', '辉晶', '同行手册', '官网充值'],
  productSections: [
    {
      title: '辉晶',
      subtitle: 'Lumin Crystals',
      icon: '◆',
      products: [
        { title: '60 + 6 辉晶', en: '60 + 6 Lumin Crystals', price: 'RM 21.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '300 + 30 辉晶', en: '300 + 30 Lumin Crystals', price: 'RM 42.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '980 + 98 辉晶', en: '980 + 98 Lumin Crystals', price: 'RM 63.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '1980 + 198 辉晶', en: '1,980 + 198 Lumin Crystals', price: 'RM 126.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '3280 + 328 辉晶', en: '3,280 + 328 Lumin Crystals', price: 'RM 210.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '6480 + 648 辉晶', en: '6,480 + 648 Lumin Crystals', pricePreset: 'selectedGamesUsd100', note: '官网充值 / Official Shop Top-Up', status: 'soldout' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Passes & Handbook',
      icon: '◆',
      products: [
        { title: '月度之证', en: 'Monthly Pass', price: 'RM 21.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '进阶版同行手册', en: 'Advanced Companion Handbook', price: 'RM 42.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' },
        { title: '典藏版同行手册', en: "Collector's Companion Handbook", price: 'RM 84.00', note: '官网充值 / Official Shop Top-Up', status: 'soldout' }
      ]
    }
  ]
},
      {
  id: 'shan-jiang-sanguo',
  name: '闪将三国',
  detailName: '闪将三国',
  description: 'Shan Jiang Three Kingdoms',
  tag: 'Login Top Up',
  image: 'assets/images/games/shan-jiang-sanguo.png',
  detailArt: 'assets/images/games/shan-jiang-sanguo2.jpg',
  keywords: ['闪将三国', '閃將三國', 'Shan Jiang Three Kingdoms', '金券', '机甲三国'],
  productSections: [
    {
      title: '金券',
      subtitle: 'Gold Vouchers',
      icon: '◆',
      products: [
        { title: '68 + 7 金券', en: '68 + 7 Gold Vouchers', price: 'RM 42.00', note: '登入充值 / Login Top Up' },
        { title: '98 + 12 金券', en: '98 + 12 Gold Vouchers', price: 'RM 63.00', note: '登入充值 / Login Top Up' },
        { title: '128 + 20 金券', en: '128 + 20 Gold Vouchers', price: 'RM 84.00', note: '登入充值 / Login Top Up' },
        { title: '198 + 32 金券', en: '198 + 32 Gold Vouchers', price: 'RM 126.00', note: '登入充值 / Login Top Up' },
        { title: '328 + 62 金券', en: '328 + 62 Gold Vouchers', price: 'RM 210.00', note: '登入充值 / Login Top Up' },
        { title: '648 + 142 金券', en: '648 + 142 Gold Vouchers', pricePreset: 'selectedGamesUsd100', note: '登入充值 / Login Top Up' }
      ]
    }
  ]
},
      {
  id: 'monster-hunter-outlanders',
  name: '魔物猎人 Outlanders',
  detailName: '魔物猎人 Outlanders',
  description: 'Monster Hunter Outlanders',
  tag: 'UID Top Up',
  topupFormType: 'uid',
  image: 'assets/images/games/monster-hunter-outlanders.png',
  detailArt: 'assets/images/games/monster-hunter-outlanders.png',
  keywords: ['MHOutlanders', 'MH Outlanders', 'Monster Hunter Outlanders', '魔物猎人', '魔物獵人', '怪物猎人', '赤翎币'],
  productSections: [
    {
      title: '赤翎币',
      subtitle: '赤翎币',
      icon: '◆',
      products: [
        { title: '60 赤翎币', en: '60 赤翎币', price: 'RM 4.50', note: 'UID 充值 / UID Top Up' },
        { title: '300 赤翎币', en: '300 赤翎币', price: 'RM 20.00', note: 'UID 充值 / UID Top Up' },
        { title: '980 赤翎币', en: '980 赤翎币', price: 'RM 60.00', note: 'UID 充值 / UID Top Up' },
        { title: '1280 赤翎币', en: '1,280 赤翎币', price: 'RM 80.00', note: 'UID 充值 / UID Top Up' },
        { title: '1980 赤翎币', en: '1,980 赤翎币', price: 'RM 120.00', note: 'UID 充值 / UID Top Up' },
        { title: '3280 赤翎币', en: '3,280 赤翎币', price: 'RM 190.00', note: 'UID 充值 / UID Top Up' },
        { title: '6480 赤翎币', en: '6,480 赤翎币', price: 'RM 380.00', note: 'UID 充值 / UID Top Up' }
      ]
    }
  ]
},
      {
  id: 'identity-v',
  name: '第五人格',
  detailName: '国际服 · 第五人格',
  description: 'Identity V',
  tag: 'UID Top Up',
  topupFormType: 'uid',
  image: 'assets/images/games/identity-v.jpg',
  detailArt: 'assets/images/games/identity-v.jpg',
  keywords: ['第五人格', 'Identity V', 'IDV', '回声', 'Echoes'],
  productSections: [
    {
      title: '回声',
      subtitle: 'Echoes',
      icon: '◆',
      products: [
        { title: '60 + 6 回声', en: '60 + 6 Echoes', price: 'RM 4.50' },
        { title: '185 + 18 回声', en: '185 + 18 Echoes', price: 'RM 12.00' },
        { title: '305 + 30 回声', en: '305 + 30 Echoes', price: 'RM 19.00' },
        { title: '690 + 69 回声', en: '690 + 69 Echoes', price: 'RM 38.00' },
        { title: '2025 + 202 回声', en: '2,025 + 202 Echoes', price: 'RM 114.00' },
        { title: '3330 + 333 回声', en: '3,330 + 333 Echoes', price: 'RM 190.00' },
        { title: '6590 + 659 回声', en: '6,590 + 659 Echoes', price: 'RM 370.00' }
      ]
    },
    {
      title: '礼包',
      subtitle: 'Gift Packs',
      icon: '◆',
      products: [
        { title: '灵感礼包', en: 'Inspirations Package', price: 'RM 4.50' },
        { title: '线索礼包', en: 'Clues Package', price: 'RM 19.00' },
        { title: '珍宝礼包', en: 'Memory Sphere Package', price: 'RM 38.00' }
      ]
    }
  ]
},
      {
  id: 'roblox',
  name: 'Roblox',
  detailName: 'Roblox',
  description: 'Roblox Robux',
  tag: 'Robux Top Up',
  image: 'assets/images/games/roblox.jpg',
  detailArt: 'assets/images/games/roblox.jpg',
  keywords: ['Roblox', 'Robux', '罗布乐思', '快充', '慢充'],
  productSections: [
    {
      title: 'Robux 快充',
      subtitle: 'Robux Fast Top-Up',
      icon: '◆',
      products: [
        { title: '500 Robux', en: '500 Robux', price: 'RM 19.00' },
        { title: '1000 Robux', en: '1,000 Robux', price: 'RM 38.00' },
        { title: '2000 Robux', en: '2,000 Robux', price: 'RM 76.00' },
        { title: '3000 Robux', en: '3,000 Robux', price: 'RM 114.00' },
        { title: '4000 Robux', en: '4,000 Robux', price: 'RM 152.00' },
        { title: '4500 Robux', en: '4,500 Robux', price: 'RM 190.00' },
        { title: '10000 Robux', en: '10,000 Robux', price: 'RM 370.00' }
      ]
    },
    {
      title: 'Robux 慢充',
      subtitle: 'Robux Slow Top-Up',
      icon: '◆',
      products: [
        { title: '24000 Robux', en: '24,000 Robux', price: 'RM 740.00' }
      ]
    }
  ]
},
      {
  id: 'pokemon-tcg-pocket',
  name: 'Pokémon TCG Pocket',
  detailName: 'Pokémon TCG Pocket',
  description: 'Pokémon TCG Pocket',
  tag: 'Login Top Up',
  image: 'assets/images/games/TCG.jpg',
  detailArt: 'assets/images/games/tcg2.jpg',
  productSections: [
    {
      title: 'Poké Gold',
      subtitle: 'Poké Gold',
      icon: '◆',
      products: [
        { title: '5 Poké Gold', en: '5 Poké Gold', price: 'RM 4.00', note: 'Poké Gold / Top-Up' },
        { title: '25 + 1 Poké Gold', en: '25 + 1 Poké Gold', price: 'RM 19.00', note: '额外 +1 / Bonus +1' },
        { title: '50 + 7 Poké Gold', en: '50 + 7 Poké Gold', price: 'RM 38.00', note: '额外 +7 / Bonus +7' },
        { title: '100 + 20 Poké Gold', en: '100 + 20 Poké Gold', price: 'RM 76.00', note: '额外 +20 / Bonus +20' },
        { title: '200 + 50 Poké Gold', en: '200 + 50 Poké Gold', price: 'RM 144.00', note: '额外 +50 / Bonus +50' },
        { title: '500 + 190 Poké Gold', en: '500 + 190 Poké Gold', price: 'RM 350.00', note: 'HOT 推荐 / Bonus +190' }
      ]
    },
    {
      title: '礼包',
      subtitle: 'Gift Pack',
      icon: '◆',
      products: [
        { title: '礼包', en: 'Gift Pack', price: 'RM 87.00', note: '礼包 / Gift Pack' }
      ]
    }
  ]
},

      {
  id: 'honor-of-kings-global',
  name: '王者荣耀国际服',
  detailName: '国际服 · 王者荣耀',
  description: 'Honor of Kings Global',
  tag: 'UID Top Up',
  image: 'assets/images/games/hok.jpg',
  detailArt: 'assets/images/games/hok2.jpg',
  productSections: [
    {
      title: '点券',
      subtitle: 'Tokens',
      icon: '◆',
      products: [
        { title: '80 点券', en: '80 Tokens', price: 'RM 5.00', note: '国际服点券 / Global Tokens' },
        { title: '240 点券', en: '240 Tokens', price: 'RM 13.00', note: '国际服点券 / Global Tokens' },
        { title: '400 点券', en: '400 Tokens', price: 'RM 22.00', note: '国际服点券 / Global Tokens' },
        { title: '560 点券', en: '560 Tokens', price: 'RM 32.00', note: '国际服点券 / Global Tokens' },
        { title: '830 点券', en: '830 Tokens', price: 'RM 47.00', note: '国际服点券 / Global Tokens' },
        { title: '1245 点券', en: '1245 Tokens', price: 'RM 63.00', note: '国际服点券 / Global Tokens' },
        { title: '2508 点券', en: '2508 Tokens', price: 'RM 126.00', note: '国际服点券 / Global Tokens' },
        { title: '4180 点券', en: '4180 Tokens', price: 'RM 200.00', note: 'HOT 推荐 / Most Popular' },
        { title: '8360 点券', en: '8360 Tokens', price: 'RM 395.00', note: 'BEST VALUE 推荐 / Best Value' }
      ]
    }
  ]
},
      {
  id: 'pubg-mobile',
  name: 'PUBG Mobile',
  detailName: 'PUBG Mobile',
  description: 'PUBG Mobile UC',
  tag: 'UID Top Up',
  image: 'assets/images/games/PUBG.jpg',
  detailArt: 'assets/images/games/PUBG2.jpg',
  productSections: [
    {
      title: 'UC',
      subtitle: 'UC',
      icon: '◆',
      products: [
        { title: '60 UC', en: '60 UC', price: 'RM 4.30', note: 'UC 充值 / UC Top-Up' },
        { title: '300 + 25 UC', en: '300 + 25 UC', price: 'RM 20.00', note: 'UC 充值 / UC Top-Up' },
        { title: '600 + 60 UC', en: '600 + 60 UC', price: 'RM 39.00', note: 'UC 充值 / UC Top-Up' },
        { title: '1500 + 300 UC', en: '1500 + 300 UC', price: 'RM 97.50', note: 'UC 充值 / UC Top-Up' },
        { title: '3000 + 850 UC', en: '3000 + 850 UC', price: 'RM 190.00', note: 'UC 充值 / UC Top-Up' },
        { title: '6000 + 2100 UC', en: '6000 + 2100 UC', price: 'RM 380.00', note: 'HOT 推荐 / UC Top-Up' },
        { title: '12000 + 4200 UC', en: '12000 + 4200 UC', price: 'RM 760.00', note: 'UC 充值 / UC Top-Up' },
        { title: '18000 + 6300 UC', en: '18000 + 6300 UC', price: 'RM 1140.00', note: 'UC 充值 / UC Top-Up' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Other Items',
      icon: '◆',
      products: [
        { title: '普通会员 1 月', en: 'Normal Membership 1 Month', price: 'RM 4.30', note: '会员 / Membership' },
        { title: '普通会员 12 月', en: 'Normal Membership 12 Months', price: 'RM 51.60', note: '会员 / Membership' },
        { title: '高级会员 1 月', en: 'Prime Membership 1 Month', price: 'RM 42.00', note: '高级会员 / Prime Membership' },
        { title: '高级会员 12 月', en: 'Prime Membership 12 Months', price: 'RM 490.00', note: '高级会员 / Prime Membership' },
        { title: '其他礼包', en: 'Other Gift Packs', price: '详情询问', note: '其他礼包 / Please Ask Customer Service' }
      ]
    }
  ]
},
      {
  id: 'garena-free-fire',
  name: 'Garena Free Fire',
  detailName: 'Garena Free Fire',
  description: 'Free Fire Diamonds & Memberships',
  tag: 'UID Top Up',
  topupFormType: 'uid',
  image: 'assets/images/games/garena-free-fire-16x9.png',
  detailArt: 'assets/images/games/garena-free-fire-detail-16x9.png',
  keywords: ['Free Fire', 'Garena Free Fire', '钻石', '周卡', '月卡', '小周卡'],
  productSections: [
    {
      title: '钻石',
      subtitle: 'Diamonds',
      icon: '◆',
      products: [
        { title: '25 钻石', en: '25 Diamonds', price: 'RM 1.50', note: '钻石充值 / Diamond Top-Up' },
        { title: '100 钻石', en: '100 Diamonds', price: 'RM 4.20', note: '钻石充值 / Diamond Top-Up' },
        { title: '310 钻石', en: '310 Diamonds', price: 'RM 12.70', note: '钻石充值 / Diamond Top-Up' },
        { title: '520 钻石', en: '520 Diamonds', price: 'RM 21.20', note: '钻石充值 / Diamond Top-Up' },
        { title: '1,060 钻石', en: '1,060 Diamonds', price: 'RM 42.00', note: '钻石充值 / Diamond Top-Up' },
        { title: '2,180 钻石', en: '2,180 Diamonds', price: 'RM 85.00', note: '钻石充值 / Diamond Top-Up' },
        { title: '5,600 钻石', en: '5,600 Diamonds', price: 'RM 200.00', note: '钻石充值 / Diamond Top-Up' },
        { title: '11,500 钻石', en: '11,500 Diamonds', price: 'RM 408.50', note: '钻石充值 / Diamond Top-Up' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Other Items',
      icon: '◆',
      products: [
        { title: '周卡', en: 'Weekly Membership', price: 'RM 8.60', note: '周卡 / Weekly Membership' },
        { title: '月卡', en: 'Monthly Membership', price: 'RM 43.00', note: '月卡 / Monthly Membership' },
        { title: '小周卡', en: 'Weekly Lite', price: 'RM 2.80', note: '小周卡 / Weekly Lite' }
      ]
    }
  ]
},
      {
  id: 'garena-codm',
  name: 'Garena 使命召唤',
  detailName: 'Garena 使命召唤',
  description: 'Garena CODM',
  tag: 'UID Top Up',
  image: 'assets/images/games/codm.jpg',
  detailArt: 'assets/images/games/codm2.jpg',
  productSections: [
    {
      title: 'CP',
      subtitle: 'CP',
      icon: '◆',
      products: [
        { title: '114 CP', en: '114 CP', price: 'RM 6.00', note: 'CP 充值 / CP Top-Up' },
        { title: '230 + 23 CP', en: '230 + 23 CP', price: 'RM 10.80', note: 'CP 充值 / CP Top-Up' },
        { title: '460 + 69 CP', en: '460 + 69 CP', price: 'RM 20.50', note: 'CP 充值 / CP Top-Up' },
        { title: '690 + 104 CP', en: '690 + 104 CP', price: 'RM 31.00', note: 'CP 充值 / CP Top-Up' },
        { title: '1150 + 173 CP', en: '1150 + 173 CP', price: 'RM 51.00', note: 'CP 充值 / CP Top-Up' },
        { title: '2300 + 460 CP', en: '2300 + 460 CP', price: 'RM 103.00', note: 'CP 充值 / CP Top-Up' },
        { title: '4600 + 1840 CP', en: '4600 + 1840 CP', price: 'RM 205.00', note: 'HOT 推荐 / CP Top-Up' }
      ]
    }
  ]
},
      {
  id: 'garena-delta-force',
  name: 'Garena 三角洲',
  detailName: 'Garena 三角洲',
  description: 'Garena Delta Force',
  tag: 'UID Top Up',
  image: 'assets/images/games/三角洲1.jpg',
  detailArt: 'assets/images/games/三角洲2.jpg',
  productSections: [
    {
      title: 'Delta Coin',
      subtitle: 'Delta Coin',
      icon: '◆',
      products: [
        { title: '60 Delta Coin', en: '60 Delta Coin', price: 'RM 4.50', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '300 + 20 Delta Coin', en: '300 + 20 Delta Coin', price: 'RM 22.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '420 + 40 Delta Coin', en: '420 + 40 Delta Coin', price: 'RM 30.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '680 + 70 Delta Coin', en: '680 + 70 Delta Coin', price: 'RM 43.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '1280 + 200 Delta Coin', en: '1280 + 200 Delta Coin', price: 'RM 86.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '1680 + 300 Delta Coin', en: '1680 + 300 Delta Coin', price: 'RM 106.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '3280 + 670 Delta Coin', en: '3280 + 670 Delta Coin', price: 'RM 213.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' },
        { title: '6480 + 1620 Delta Coin', en: '6480 + 1620 Delta Coin', price: 'RM 400.00', note: 'HOT 推荐 / Delta Coin Top-Up' },
        { title: '12960 + 3888 Delta Coin', en: '12960 + 3888 Delta Coin', price: 'RM 810.00', note: 'HOT 推荐 / Delta Coin Top-Up' },
        { title: '19440 + 5832 Delta Coin', en: '19440 + 5832 Delta Coin', price: 'RM 1215.00', note: 'Delta Coin 充值 / Delta Coin Top-Up' }
      ]
    }
  ]
},
      {
  id: 'garena-haikyu-fly-high',
  name: '排球少年!! FLY HIGH',
  detailName: '排球少年!! FLY HIGH（Garena）',
  description: 'HAIKYU!! FLY HIGH',
  tag: 'UID Top Up',
  image: 'assets/images/games/garena-haikyu-fly-high.webp',
  detailArt: 'assets/images/games/garena-haikyu-fly-high-hero.webp',
  keywords: ['排球少年', 'HAIKYU', 'FLY HIGH', 'Garena', 'Star Gems'],
  productSections: [
    {
      title: '星钻充值',
      subtitle: 'Star Gems',
      icon: '◆',
      // https://shop.garena.my/?app=100153 — [base Star Gems, Shells].
      products: [
        ['60', 54], ['300', 274], ['980', 824], ['1,980', 1649], ['3,280', 2749], ['6,480', 5499]
      ].map(([gems, shells]) => ({
        title: `${gems} 星钻`,
        en: `${gems} Star Gems`,
        price: garenaShellPrice(shells),
        note: '星钻充值 / Star Gems Top-Up'
      }))
    }
  ]
},
      {
  id: 'garena-undawn',
  name: 'Garena 黎明觉醒',
  detailName: 'Garena 黎明觉醒（Undawn）',
  description: 'Garena Undawn',
  tag: 'UID Top Up',
  image: 'assets/images/games/garena-undawn.webp',
  detailArt: 'assets/images/games/garena-undawn-hero.webp',
  keywords: ['黎明觉醒', '黎明覺醒', 'Undawn', 'Garena', 'RC'],
  productSections: [
    {
      title: 'RC',
      subtitle: 'RC',
      icon: '◆',
      // https://shop.garena.my/?app=100105 — [base RC, Shells]; excludes temporary bonus RC.
      products: [
        ['90', 65], ['180', 130], ['360', 260], ['540', 390], ['900', 650],
        ['1,800', 1300], ['3,600', 2600], ['7,200', 5200], ['36,000', 26000], ['72,000', 52000]
      ].map(([rc, shells]) => ({
        title: `${rc} RC`,
        en: `${rc} RC`,
        price: garenaShellPrice(shells),
        note: 'RC 充值 / RC Top-Up'
      }))
    }
  ]
},
      {
  id: 'garena-aov',
  name: 'Garena 传说对决',
  detailName: 'Garena 传说对决（AOV）',
  description: 'Garena AOV - Arena of Valor',
  tag: 'Login Top Up',
  image: 'assets/images/games/garena-aov.webp',
  detailArt: 'assets/images/games/garena-aov-hero.webp',
  keywords: ['传说对决', '傳說對決', 'Arena of Valor', 'AOV', 'Garena'],
  productSections: [
    {
      title: '点券充值',
      subtitle: 'Vouchers',
      icon: '◆',
      // https://shop.garena.my/?app=100057 — [Vouchers, Shells].
      products: [
        [91, 100], [230, 200], [345, 290], [599, 500], [873, 725]
      ].map(([vouchers, shells]) => ({
        title: `${vouchers} 点券`,
        en: `${vouchers} Vouchers`,
        price: garenaShellPrice(shells),
        note: '点券充值 / Voucher Top-Up'
      }))
    }
  ]
},
      {
  id: 'delta-force-global-pc',
  name: '三角洲行动国际服（PC）',
  detailName: 'Delta Force Global (PC)',
  description: 'Delta Force Global (PC)',
  tag: 'UID Top Up',
  image: 'assets/images/games/delta-force-global-pc.png',
  detailArt: 'assets/images/games/delta-force-global-pc2.jpg',
  keywords: ['三角洲', '三角洲行动', 'Delta Force', 'Global', 'PC', 'Steam', '非 Garena', '三角币'],
  productSections: [
    {
      title: '三角币',
      subtitle: 'Delta Coins',
      icon: '◆',
      products: [
        { title: '300 + 20 三角币', en: '300 + 20 Delta Coins', price: 'RM 19', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '420 + 40 三角币', en: '420 + 40 Delta Coins', price: 'RM 27', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '680 + 70 三角币', en: '680 + 70 Delta Coins', price: 'RM 38', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '1280 + 200 三角币', en: '1,280 + 200 Delta Coins', price: 'RM 76', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '1680 + 300 三角币', en: '1,680 + 300 Delta Coins', price: 'RM 95', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '3280 + 670 三角币', en: '3,280 + 670 Delta Coins', price: 'RM 190', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '6480 + 1620 三角币', en: '6,480 + 1,620 Delta Coins', price: 'RM 350', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '12960 + 3240 三角币', en: '12,960 + 3,240 Delta Coins', price: 'RM 760', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' },
        { title: '19440 + 4860 三角币', en: '19,440 + 4,860 Delta Coins', price: 'RM 1140', note: '国际服 PC · UID 充值 / Global PC · UID Top-Up' }
      ]
    }
  ]
},
      {
  id: 'mobile-legends',
  name: 'Mobile Legends',
  detailName: 'Mobile Legends BangBang',
  description: 'MLBB GLOBAL',
  tag: 'UID Top Up',
  image: 'assets/images/games/mlbb.jpg',
  detailArt: 'assets/images/games/mlbb2.jpg',
  productSections: [
    {
      title: '钻石',
      subtitle: 'Diamonds',
      icon: '◆',
      products: [
  { title: '254 + 30 Diamond', en: '254 + 30 Diamond', price: 'RM 20.00', note: 'Diamond Top-Up' },
  { title: '317 + 38 Diamond', en: '317 + 38 Diamond', price: 'RM 25.00', note: 'Diamond Top-Up' },
  { title: '383 + 46 Diamond', en: '383 + 46 Diamond', price: 'RM 30.00', note: 'Diamond Top-Up' },
  { title: '633 + 83 Diamond', en: '633 + 83 Diamond', price: 'RM 50.00', note: 'Diamond Top-Up' },
  { title: '1252 + 194 Diamond', en: '1252 + 194 Diamond', price: 'RM 100.00', note: 'Diamond Top-Up' },
  { title: '2501 + 475 Diamond', en: '2501 + 475 Diamond', price: 'RM 200.00', note: 'HOT 推荐 / Diamond Top-Up' },
  { title: '5002 + 950 Diamond', en: '5002 + 950 Diamond', price: 'RM 400.00', note: 'BEST VALUE 推荐 / Diamond Top-Up' },
  { title: '7503 + 1425 Diamond', en: '7503 + 1425 Diamond', price: 'RM 600.00', note: 'BEST VALUE 推荐 / Diamond Top-Up' }
]
    },
    {
      title: '其他商品',
      subtitle: 'Other Items',
      icon: '◆',
      products: [
        { title: 'Weekly Diamond Pass', en: 'Weekly Diamond Pass', price: 'RM 10.00', note: '周卡 / Weekly Pass' },
        { title: 'Weekly Limited Elite Bundle', en: 'Weekly Limited Elite Bundle', price: 'RM 5.00', note: '礼包 / Bundle' },
        { title: 'Monthly Limited Epic Bundle', en: 'Monthly Limited Epic Bundle', price: 'RM 25.00', note: '礼包 / Bundle' },
        { title: 'Twilight Pass', en: 'Twilight Pass', price: 'RM 45.00', note: '通行证 / Pass' }
      ]
    }
  ]
},

{
  id: 'valorant',
  name: 'Valorant',
  detailName: 'Valorant',
  description: 'Valorant',
  tag: 'UID Top Up',
  image: 'assets/images/games/valorant.jpg',
  detailArt: 'assets/images/games/valorant2.jpg',
  productSections: [
    {
      title: 'VP',
      subtitle: 'Valorant Points',
      icon: '◆',
      products: [
        { title: '475 VP', en: '475 VP', price: 'RM 18.90', note: 'VALORANT 点券 / VALORANT Points' },
        { title: '1000 VP', en: '1000 VP', price: 'RM 38.90', note: 'VALORANT 点券 / VALORANT Points' },
        { title: '2050 VP', en: '2050 VP', price: 'RM 75.90', note: 'VALORANT 点券 / VALORANT Points' },
        { title: '3650 VP', en: '3650 VP', price: 'RM 132.50', note: 'VALORANT 点券 / VALORANT Points' },
        { title: '5350 VP', en: '5350 VP', price: 'RM 189.00', note: 'VALORANT 点券 / VALORANT Points' },
        { title: '11000 VP', en: '11000 VP', price: 'RM 378.90', note: 'VALORANT 点券 / VALORANT Points' }
      ]
    }
  ]
},

{
        id: 'pokemon-go',
        name: 'Pokemon Go',
        description: 'Pokémon GO',
        tag: 'Login Top Up',
        image: 'assets/images/games/go.jpg',
        detailArt: 'assets/images/games/go2.jpg',
        products: [
          { title: '110 宝可币', en: '110 PokéCoins', price: 'RM 1.90', webStoreBonus: 10 },
          { title: '600 宝可币', en: '600 PokéCoins', price: 'RM 9.90', webStoreBonus: 50 },
          { title: '1,300 宝可币', en: '1,300 PokéCoins', price: 'RM 18.90', webStoreBonus: 100 },
          { title: '2,700 宝可币', en: '2,700 PokéCoins', price: 'RM 37.90', webStoreBonus: 200 },
          { title: '5,600 宝可币', en: '5,600 PokéCoins', price: 'RM 76.90', webStoreBonus: 400 },
          { title: '14,500 宝可币', en: '14,500 PokéCoins', price: 'RM 150.00' },
          { title: '15,500 宝可币', en: '15,500 PokéCoins', price: 'RM 150.00', webStoreBonus: 1000 }
        ]
      },

      {
  id: 'last-war-survival',
  name: '最后的战争',
  detailName: '最后的战争',
  description: 'Last War: Survival',
  tag: 'Login Top Up',
  image: 'assets/images/games/last.jpg',
  detailArt: 'assets/images/games/last2.jpg',
  productSections: [
    {
      title: '美金礼包',
      subtitle: 'USD Packages',
      icon: '◆',
      products: [
        { title: '4.99 美金礼包', en: '4.99 USD Hot Package', price: 'RM 18.00', note: '4.99 USD 进位计算 / Hot Package' },
        { title: '9.99 美金礼包', en: '9.99 USD Package', price: 'RM 36.00', note: '9.99 USD 进位计算 / USD Package' },
        { title: '19.99 美金礼包', en: '19.99 USD Package', price: 'RM 72.00', note: '19.99 USD 进位计算 / USD Package' },
        { title: '24.99 美金礼包', en: '24.99 USD Package', price: 'RM 90.00', note: '24.99 USD 进位计算 / USD Package' },
        { title: '49.99 美金礼包', en: '49.99 USD Package', price: 'RM 180.00', note: '49.99 USD 进位计算 / USD Package' },
        { title: '99.99 美金礼包', en: '99.99 USD Package', price: 'RM 360.00', note: '99.99 USD 进位计算 / USD Package' }
      ]
    }
  ]
},

{
  id: 'kingshot',
  name: '国王战争',
  detailName: '国王战争',
  description: 'KingShot',
  tag: 'Login Top Up',
  image: 'assets/images/games/king.jpg',
  detailArt: 'assets/images/games/king2.jpg',
  productSections: [
    {
      title: '美金礼包',
      subtitle: 'USD Packages',
      icon: '◆',
      products: [
        { title: '4.99 美金礼包', en: '4.99 USD Hot Package', price: 'RM 21.00', note: '4.99 USD 进位计算 / Hot Package' },
        { title: '9.99 美金礼包', en: '9.99 USD Package', price: 'RM 41.00', note: '9.99 USD 进位计算 / USD Package' },
        { title: '19.99 美金礼包', en: '19.99 USD Package', price: 'RM 81.00', note: '19.99 USD 进位计算 / USD Package' },
        { title: '24.99 美金礼包', en: '24.99 USD Package', price: 'RM 102.00', note: '24.99 USD 进位计算 / USD Package' },
        { title: '49.99 美金礼包', en: '49.99 USD Package', price: 'RM 203.00', note: '49.99 USD 进位计算 / USD Package' },
        { title: '99.99 美金礼包', en: '99.99 USD Package', price: 'RM 405.00', note: '99.99 USD 进位计算 / USD Package' }
      ]
    }
  ]
},

{
  id: 'whiteout-survival',
  name: '寒霜启示录',
  detailName: '寒霜启示录',
  description: 'Whiteout Survival',
  tag: 'Login Top Up',
  image: 'assets/images/games/white.jpg',
  detailArt: 'assets/images/games/white2.jpg',
  productSections: [
    {
      title: '美金礼包',
      subtitle: 'USD Packages',
      icon: '◆',
      products: [
        { title: '4.99 美金礼包', en: '4.99 USD Hot Package', price: 'RM 21.00', note: '4.99 USD 进位计算 / Hot Package' },
        { title: '9.99 美金礼包', en: '9.99 USD Package', price: 'RM 41.00', note: '9.99 USD 进位计算 / USD Package' },
        { title: '19.99 美金礼包', en: '19.99 USD Package', price: 'RM 81.00', note: '19.99 USD 进位计算 / USD Package' },
        { title: '24.99 美金礼包', en: '24.99 USD Package', price: 'RM 102.00', note: '24.99 USD 进位计算 / USD Package' },
        { title: '49.99 美金礼包', en: '49.99 USD Package', price: 'RM 203.00', note: '49.99 USD 进位计算 / USD Package' },
        { title: '99.99 美金礼包', en: '99.99 USD Package', price: 'RM 405.00', note: '99.99 USD 进位计算 / USD Package' }
      ]
    }
  ]
},

      {
  id: 'neverness-to-everness',
  name: 'NTE 异环',
  detailName: 'NTE 异环',
  description: 'Neverness to Everness',
  tag: 'Login Top Up',
  image: 'assets/images/games/nte.jpg',
  detailArt: 'assets/images/games/nte2.jpg',
  productSections: [
    {
      title: '异晶充值',
      subtitle: 'Riftcrystal Top-Up',
      icon: '◆',
      products: [
        { title: '60 异晶', en: '60 Riftcrystals', price: 'RM 4.00', note: '异晶充值 / Riftcrystal Top-Up' },
        { title: '300 + 30 异晶', en: '300 + 30 Riftcrystals', price: 'RM 18.00', note: '异晶充值 / Riftcrystal Top-Up' },
        { title: '980 + 110 异晶', en: '980 + 110 Riftcrystals', price: 'RM 54.00', note: '异晶充值 / Riftcrystal Top-Up' },
        { title: '1980 + 260 异晶', en: '1980 + 260 Riftcrystals', price: 'RM 105.00', note: '异晶充值 / Riftcrystal Top-Up' },
        { title: '3280 + 600 异晶', en: '3280 + 600 Riftcrystals', price: 'RM 170.00', note: '异晶充值 / Riftcrystal Top-Up' },
        { title: '6480 + 1600 异晶', en: '6480 + 1600 Riftcrystals', price: 'RM 320.00', note: 'HOT 推荐 / Riftcrystal Top-Up' }
      ]
    },
    {
      title: '凭证与猎人补给',
      subtitle: 'Passes & Hunter Supplies',
      icon: '◆',
      products: [
        { title: '异晶开采凭证', en: 'Riftcrystal Mining Permit', price: 'RM 18.00', note: '月度凭证 / Monthly Permit' },
        { title: '精英猎人补给', en: 'Elite Hunter Supplies', price: 'RM 38.00', note: '猎人补给 / Hunter Supplies' },
        { title: '荣誉猎人补给', en: 'Honor Hunter Supplies', price: 'RM 76.00', note: '猎人补给 / Hunter Supplies' }
      ]
    }
  ]
},

{
  id: 'zhang-jian-chuan-shuo',
  name: '仗剑传说',
  detailName: '仗剑传说',
  description: 'Sword X Staff',
  tag: 'Login Top Up',
  image: 'assets/images/games/仗剑.jpg',
  detailArt: 'assets/images/games/仗剑2.jpg',
  productSections: [
    {
      title: '代金券',
      subtitle: 'Voucher',
      icon: '◆',
      products: [
        { title: '299 + 15 代金券', en: '299 + 15 Vouchers', price: 'RM 12.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '999 + 40 代金券', en: '999 + 40 Vouchers', price: 'RM 38.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '1499 + 60 代金券', en: '1499 + 60 Vouchers', price: 'RM 57.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '1999 + 100 代金券', en: '1999 + 100 Vouchers', price: 'RM 76.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '2999 + 140 代金券', en: '2999 + 140 Vouchers', price: 'RM 114.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '4999 + 250 代金券', en: '4999 + 250 Vouchers', price: 'RM 190.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '9999 + 500 代金券', en: '9999 + 500 Vouchers', pricePreset: 'selectedGamesUsd100', note: 'HOT 推荐 / Voucher Top-Up' },
        { title: '29999 + 1500 代金券', en: '29999 + 1500 Vouchers', pricePreset: 'selectedGamesUsd300', note: 'HOT 推荐 / Voucher Top-Up' }
      ]
    },
    {
      title: '特惠礼包',
      subtitle: 'Special Packs',
      icon: '◆',
      products: [
        { title: '特惠技能礼包', en: 'Special Skill Pack', price: 'RM 20.00', note: '特惠礼包 / Special Pack' },
        { title: '特惠遗物礼包', en: 'Special Relic Pack', price: 'RM 38.00', note: '特惠礼包 / Special Pack' },
        { title: '特惠幻兽礼包', en: 'Special Phantom Beast Pack', price: 'RM 114.00', note: '特惠礼包 / Special Pack' }
      ]
    }
  ]
},

{
  id: 'kai-tian',
  name: '开天',
  detailName: '开天',
  description: 'Kai Tian',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/kai-tian.png',
  detailArt: 'assets/images/games/kai-tian.png',
  keywords: ['开天', '開天', 'Kai Tian', '仙玉', '仙云币', '仙雲幣', '光线游戏'],
  // 数量与赠送内容核对自 https://www.raysgametopup.com/#/（2026-10-21）。
  // 售价参考仗剑传说：约 1 USD = RM 3.80，整 RM 向上取整；100 USD 使用独立共用价。
  productSections: [
    {
      title: '仙玉',
      subtitle: 'Immortal Jade',
      icon: '◆',
      products: [
        { title: '60 + 6 仙玉', en: '60 + 6 Immortal Jade', price: 'RM 4.00', note: '官网充值 / Official Shop Top-Up' },
        { title: '300 + 30 仙玉', en: '300 + 30 Immortal Jade', price: 'RM 19.00', note: '官网充值 / Official Shop Top-Up' },
        { title: '980 + 98 仙玉', en: '980 + 98 Immortal Jade', price: 'RM 57.00', note: '官网充值 / Official Shop Top-Up' },
        { title: '1980 + 198 仙玉', en: '1,980 + 198 Immortal Jade', price: 'RM 114.00', note: '官网充值 / Official Shop Top-Up' },
        { title: '3280 + 328 仙玉', en: '3,280 + 328 Immortal Jade', price: 'RM 190.00', note: '官网充值 / Official Shop Top-Up' },
        { title: '6480 + 648 仙玉', en: '6,480 + 648 Immortal Jade', pricePreset: 'selectedGamesUsd100', note: '官网充值 / Official Shop Top-Up' }
      ]
    },
    {
      title: '仙云币',
      subtitle: 'Immortal Cloud Coins',
      icon: '◆',
      products: [
        { title: '6 仙云币', en: '6 Immortal Cloud Coins', price: 'RM 4.00', note: '额外赠送 6 仙玉 / Bonus: 6 Immortal Jade' },
        { title: '30 仙云币', en: '30 Immortal Cloud Coins', price: 'RM 19.00', note: '额外赠送 30 仙玉 / Bonus: 30 Immortal Jade' },
        { title: '98 仙云币', en: '98 Immortal Cloud Coins', price: 'RM 57.00', note: '额外赠送 98 仙玉 / Bonus: 98 Immortal Jade' },
        { title: '198 仙云币', en: '198 Immortal Cloud Coins', price: 'RM 114.00', note: '额外赠送 198 仙玉 / Bonus: 198 Immortal Jade' },
        { title: '328 仙云币', en: '328 Immortal Cloud Coins', price: 'RM 190.00', note: '额外赠送 328 仙玉 / Bonus: 328 Immortal Jade' },
        { title: '648 仙云币', en: '648 Immortal Cloud Coins', pricePreset: 'selectedGamesUsd100', note: '额外赠送 648 仙玉 / Bonus: 648 Immortal Jade' }
      ]
    },
    {
      title: '礼包',
      subtitle: 'Packs',
      icon: '◆',
      products: [
        { title: '超值礼包1', en: 'Value Pack 1', price: 'RM 12.00', note: '仙玉×180、绑玉×200、属性灵果×1 / 180 Jade, 200 Bound Jade, 1 Attribute Spirit Fruit' },
        { title: '超值礼包2', en: 'Value Pack 2', price: 'RM 38.00', note: '仙玉×680、随机三系灵宠×1、属性灵果×2 / 680 Jade, 1 Random Three-Element Pet, 2 Attribute Spirit Fruits' },
        { title: '超值礼包3', en: 'Value Pack 3', price: 'RM 114.00', note: '仙玉×1980、启灵仙石×2、属性仙果×1 / 1,980 Jade, 2 Awakening Stones, 1 Attribute Immortal Fruit' },
        { title: '超值战力礼包', en: 'Value Power Pack', price: 'RM 38.00', note: '契铃×10、洗髓丹×60 / 10 Contract Bells, 60 Marrow-Cleansing Pills' },
        { title: '惊喜战力礼包', en: 'Surprise Power Pack', price: 'RM 76.00', note: '极品灵宠自选×2、洗髓丹×120 / 2 Premium Pet Selection Boxes, 120 Marrow-Cleansing Pills' },
        { title: '豪气战力礼包', en: 'Grand Power Pack', price: 'RM 114.00', note: '日曜剑魂×1、流光玄晶×150、剑魂礼包×5 / 1 Sun Sword Soul, 150 Radiant Crystals, 5 Sword Soul Packs' },
        { title: '尊享战力礼包', en: 'Premium Power Pack', price: 'RM 190.00', note: '混沌宝晶×10、古宝精粹×150000 / 10 Chaos Crystals, 150,000 Ancient Treasure Essence' }
      ]
    }
  ]
},

{
  id: 'wen-jian-chang-sheng',
  name: '问剑长生',
  detailName: '问剑长生',
  description: '问剑长生 · 御剑斗法',
  tag: 'Login Top Up',
  image: 'assets/images/games/问剑.jpg',
  detailArt: 'assets/images/games/问剑2.jpg',
  productSections: [
    {
      title: '代金券',
      subtitle: 'Voucher',
      icon: '◆',
      products: [
        { title: '499 代金券', en: '499 Vouchers', price: 'RM 19.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '999 代金券', en: '999 Vouchers', price: 'RM 38.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '1,999 代金券', en: '1,999 Vouchers', price: 'RM 76.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '2,998 代金券', en: '2,998 Vouchers', price: 'RM 114.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '4,999 代金券', en: '4,999 Vouchers', price: 'RM 190.00', note: '代金券充值 / Voucher Top-Up' },
        { title: '9,999 代金券', en: '9,999 Vouchers', pricePreset: 'selectedGamesUsd100', note: 'HOT 推荐 / Voucher Top-Up' },
        { title: '19,999 代金券', en: '19,999 Vouchers', pricePreset: 'selectedGamesUsd200', note: '代金券充值 / Voucher Top-Up' },
        { title: '29,999 代金券', en: '29,999 Vouchers', pricePreset: 'selectedGamesUsd300', note: '代金券充值 / Voucher Top-Up' },
        { title: '49,999 代金券', en: '49,999 Vouchers', price: 'RM 1850 .00', note: '代金券充值 / Voucher Top-Up' },
        { title: '99,998 代金券', en: '99,998 Vouchers', pricePreset: 'selectedGamesUsd1000', note: 'HOT 推荐 / Voucher Top-Up' }
      ]
    }
  ]
},

{
  id: 'tian-long-ba-bu',
  name: '天龍八部2',
  detailName: '天龍八部2：血戰江湖',
  description: 'Tian Long Ba Bu 2',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/tian-long-ba-bu-16x9.png',
  detailArt: 'assets/images/games/tian-long-ba-bu2.jpg',
  productSections: [
    {
      title: '代金券',
      subtitle: 'Vouchers',
      icon: '◆',
      products: [
        { title: '30 代金券', en: '30 Vouchers', price: 'RM 20.00' },
        { title: '50 代金券', en: '50 Vouchers', price: 'RM 32.00' },
        { title: '98 代金券', en: '98 Vouchers', price: 'RM 57.00' },
        { title: '198 代金券', en: '198 Vouchers', price: 'RM 114.00' },
        { title: '328 代金券', en: '328 Vouchers', price: 'RM 190.00' },
        { title: '648 代金券', en: '648 Vouchers', pricePreset: 'selectedGamesUsd100' },
        { title: '998 代金券', en: '998 Vouchers', pricePreset: 'selectedGamesUsd150' },
        { title: '1998 代金券', en: '1998 Vouchers', pricePreset: 'selectedGamesUsd300' },
        { title: '2998 代金券', en: '2998 Vouchers', pricePreset: 'selectedGamesUsd450' }
      ]
    },
    {
      title: '其他礼包',
      subtitle: 'Other Packs',
      icon: '◆',
      products: [
        { title: '重楼链 + 9980 元宝 + 40 万金币', en: 'Chong Lou Necklace + 9,980 Ingots + 400,000 Gold', pricePreset: 'selectedGamesUsd150' },
        { title: '重楼链 + 19980 元宝 + 45 万金币', en: 'Chong Lou Necklace + 19,980 Ingots + 450,000 Gold', pricePreset: 'selectedGamesUsd300' },
        { title: '重楼链 + 29980 元宝 + 50 万金币', en: 'Chong Lou Necklace + 29,980 Ingots + 500,000 Gold', pricePreset: 'selectedGamesUsd450' }
      ]
    }
  ]
},

{
  id: 'perfect-world-w',
  name: '完美世界W',
  detailName: '完美世界W',
  description: 'Perfect World W',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/perfect-world-w-16x9.png',
  detailArt: 'assets/images/games/perfect-world-w2.jpg',
  productSections: [
    {
      title: '诸神币',
      subtitle: 'Login Top Up',
      icon: '◆',
      products: [
        { title: '499 诸神币 + 30 绑定元宝', en: '499 Pantheon Coins + 30 Bound Ingots', price: 'RM 20.00' },
        { title: '999 诸神币 + 68 绑定元宝', en: '999 Pantheon Coins + 68 Bound Ingots', price: 'RM 38.00' },
        { title: '1499 诸神币 + 98 绑定元宝', en: '1,499 Pantheon Coins + 98 Bound Ingots', price: 'RM 57.00' },
        { title: '2999 诸神币 + 198 绑定元宝', en: '2,999 Pantheon Coins + 198 Bound Ingots', price: 'RM 114.00' },
        { title: '4999 诸神币 + 328 绑定元宝', en: '4,999 Pantheon Coins + 328 Bound Ingots', price: 'RM 190.00' },
        { title: '9999 诸神币 + 648 绑定元宝', en: '9,999 Pantheon Coins + 648 Bound Ingots', pricePreset: 'selectedGamesUsd100' },
        { title: '29999 诸神币 + 1950 绑定元宝', en: '29,999 Pantheon Coins + 1,950 Bound Ingots', pricePreset: 'selectedGamesUsd300' }
      ]
    }
  ]
},

{
  id: 'where-winds-meet',
  name: '燕云十六声',
  detailName: '国际服 · 燕云十六声',
  description: 'Where Winds Meet',
  tag: 'Login Top Up',
  image: 'assets/images/games/16.jpg',
  detailArt: 'assets/images/games/162.jpg',
  productSections: [
    {
      title: '长鸣珠',
      subtitle: 'Echo Beads',
      icon: '◆',
      products: [
        { title: '60 长鸣珠', en: '60 Echo Beads', price: 'RM 4.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '180 长鸣珠', en: '180 Echo Beads', price: 'RM 12.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '300 长鸣珠', en: '300 Echo Beads', price: 'RM 19.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '600 长鸣珠', en: '600 Echo Beads', price: 'RM 38.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '900 长鸣珠', en: '900 Echo Beads', price: 'RM 57.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '1800 长鸣珠', en: '1800 Echo Beads', price: 'RM 114.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '3000 长鸣珠', en: '3000 Echo Beads', price: 'RM 190.00', note: '长鸣珠 / Changming Pearl', status: 'soldout' },
        { title: '6000 长鸣珠', en: '6000 Echo Beads', price: 'RM 380.00', note: 'HOT 推荐 / Changming Pearl' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Other Items',
      icon: '◆',
      products: [
        { title: '月度礼金【月卡】', en: 'Monthly Pass', price: 'RM 19.00', note: '月卡 / Monthly Pass' },
        { title: '精英战令', en: 'Elite Battle Pass', price: 'RM 38.00', note: '战令 / Battle Pass' },
        { title: '典藏战令', en: 'Premium Battle Pass', price: 'RM 76.00', note: '典藏战令 / Premium Battle Pass' }
      ]
    }
  ]
},

{
  id: 'crystal-of-atlan',
  name: '晶核',
  detailName: '国际服 · 晶核',
  description: 'Crystal of Atlan',
  tag: 'Login Top Up',
  image: 'assets/images/games/coa.jpg',
  detailArt: 'assets/images/games/coa2.jpg',
  productSections: [
    {
      title: '欧泊',
      subtitle: 'Opals',
      icon: '◆',
      products: [
        { title: '60 欧泊', en: '60 Opals', price: 'RM 4.00', note: '赠送 9 / Bonus +9' },
        { title: '300 欧泊', en: '300 Opals', price: 'RM 19.00', note: '赠送 60 / Bonus +60' },
        { title: '980 欧泊', en: '980 Opals', price: 'RM 57.00', note: '赠送 229 / Bonus +229' },
        { title: '1980 欧泊', en: '1980 Opals', price: 'RM 114.00', note: '赠送 499 / Bonus +499' },
        { title: '3280 欧泊', en: '3280 Opals', price: 'RM 190.00', note: '赠送 965 / Bonus +965' },
        { title: '6480 欧泊', en: '6480 Opals', price: 'RM 380.00', note: '赠送 2126 / Bonus +2126' }
      ]
    },
    {
      title: '代金券',
      subtitle: 'Vouchers',
      icon: '◆',
      products: [
        { title: '60 代金券', en: '60 Vouchers', price: 'RM 4.00', note: '赠送 5 / Bonus +5' },
        { title: '300 代金券', en: '300 Vouchers', price: 'RM 19.00', note: '赠送 25 / Bonus +25' },
        { title: '980 代金券', en: '980 Vouchers', price: 'RM 57.00', note: '赠送 81 / Bonus +81' },
        { title: '1980 代金券', en: '1980 Vouchers', price: 'RM 114.00', note: '赠送 165 / Bonus +165' },
        { title: '3280 代金券', en: '3280 Vouchers', price: 'RM 190.00', note: '赠送 273 / Bonus +273' },
        { title: '6480 代金券', en: '6480 Vouchers', price: 'RM 380.00', note: '赠送 540 / Bonus +540' }
      ]
    },
    {
      title: '幻晶月令',
      subtitle: 'Phantasium Pass',
      icon: '◆',
      products: [
        { title: '15 天幻晶月令', en: '15-Day Phantasium Pass', price: 'RM 13.00', note: '赠送 8 欧泊 / Bonus +8 Opals' },
        { title: '30 天幻晶月令', en: '30-Day Phantasium Pass', price: 'RM 22.00', note: '赠送 14 欧泊 / Bonus +14 Opals' }
      ]
    }
  ]
},

{
  id: 'sword-of-justice',
  name: '逆水寒·国际服',
  detailName: 'Sword Of Justice',
  description: 'Sword Of Justice',
  tag: 'Login Top Up',
  image: 'assets/images/games/soj.jpg',
  detailArt: 'assets/images/games/soj.jpg',
  productSections: [
    {
      title: '纹玉',
      subtitle: 'Ornate Jade',
      icon: '◆',
      products: [
        { title: '60 + 3 纹玉', en: '60 + 3 Ornate Jades', price: 'RM 4.00', note: '纹玉 / Ornate Jade', status: 'soldout' },
        { title: '300 + 18 纹玉', en: '300 + 18 Ornate Jades', price: 'RM 19.00', note: '纹玉 / Ornate Jade', status: 'soldout' },
        { title: '980 + 58 纹玉', en: '980 + 58 Ornate Jades', price: 'RM 57.00', note: '纹玉 / Ornate Jade', status: 'soldout' },
        { title: '1980 + 118 纹玉', en: '1980 + 118 Ornate Jades', price: 'RM 114.00', note: '纹玉 / Ornate Jade', status: 'soldout' },
        { title: '3280 + 196 纹玉', en: '3280 + 196 Ornate Jades', price: 'RM 190.00', note: '纹玉 / Ornate Jade', status: 'soldout' },
        { title: '6480 + 388 纹玉', en: '6480 + 388 Ornate Jades', price: 'RM 380.00', note: 'HOT 推荐 / Ornate Jade' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Passes & Other Items',
      icon: '◆',
      products: [
        { title: '月卡', en: 'Monthly Pass', price: 'RM 18.00', note: '月卡 / Monthly Pass', status: 'soldout' },
        { title: '基础战令', en: 'Basic Battle Pass', price: 'RM 38.00', note: '战令 / Battle Pass', status: 'soldout' },
        { title: '战令升级', en: 'Battle Pass Upgrade', price: 'RM 54.00', note: '战令升级 / Battle Pass Upgrade', status: 'soldout' },
        { title: '进阶战令', en: 'Advanced Battle Pass', price: 'RM 95.00', note: '进阶战令 / Advanced Battle Pass', status: 'soldout' },
        { title: '绮珍秘宝·一', en: 'Exquisite Treasures I', price: 'RM 18.00', note: '其他商品 / Other Item', status: 'soldout' },
        { title: '绮珍秘宝·二', en: 'Exquisite Treasures II', price: 'RM 18.00', note: '其他商品 / Other Item', status: 'soldout' }
      ]
    }
  ]
},

{
  id: 'ro-the-new-world',
  name: 'RO The New World',
  detailName: 'RO New World',
  description: 'Ragnarok The New World',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/ro-the-new-world.jpg',
  detailArt: 'assets/images/games/ro-the-new-world2.jpg',
  productSections: [
    {
      title: '星石',
      subtitle: 'Login Top Up',
      icon: '◆',
      products: [
        { title: '60 星石', en: '60 Star Stones', price: 'RM 3.80', status: 'soldout' },
        { title: '300 星石', en: '300 Star Stones', price: 'RM 19.00', status: 'soldout' },
        { title: '980 星石', en: '980 Star Stones', price: 'RM 57.00', status: 'soldout' },
        { title: '1980 星石', en: '1,980 Star Stones', price: 'RM 114.00', status: 'soldout' },
        { title: '3280 星石', en: '3,280 Star Stones', price: 'RM 190.00', status: 'soldout' },
        { title: '6480 星石', en: '6,480 Star Stones', price: 'RM 360.00', status: 'soldout' },
        { title: '12980 星石', en: '12,980 Star Stones', price: 'RM 720.00', status: 'soldout' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Passes & Monthly Cards',
      icon: '◆',
      products: [
        { title: '7天特权卡', en: '7-Day Privilege Pass', price: 'RM 7.60', status: 'soldout' },
        { title: '30天特权卡', en: '30-Day Privilege Pass', price: 'RM 19.00', status: 'soldout' },
        { title: '卡普拉月卡', en: 'Kafra Monthly', price: 'RM 19.00', status: 'soldout' },
        { title: '典藏卡普拉月卡', en: "Collector's Kafra Monthly", price: 'RM 57.00', status: 'soldout' },
        { title: '仙境巡礼【小】', en: 'Wonder Tour Deluxe Edition', price: 'RM 40.00', status: 'soldout' },
        { title: '仙境巡礼【大】', en: "Wonder Tour Collector's Edition", price: 'RM 60.00', status: 'soldout' }
      ]
    }
  ]
},

{
  id: 'arknights-endfield',
  name: '明日方舟：终末地',
  detailName: '明日方舟：终末地',
  description: 'Arknights: Endfield',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/arknights-endfield.jpg',
  detailArt: 'assets/images/games/arknights-endfield2.jpg',
  productSections: [
    {
      title: '衍质源石',
      subtitle: 'Login Top Up',
      icon: '◆',
      products: [
        { title: '4 衍质源石 + 2 赠送', price: 'RM 8.00' },
        { title: '21 衍质源石 + 5 赠送', price: 'RM 34.20' },
        { title: '34 衍质源石 + 34 赠送', price: 'RM 49.40' },
        { title: '57 衍质源石 + 11 赠送', price: 'RM 79.80' },
        { title: '92 衍质源石 + 20 赠送', price: 'RM 129.20' },
        { title: '194 衍质源石 + 48 赠送', price: 'RM 252.00' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Login Top Up',
      icon: '◆',
      products: [
        { title: '月卡', price: 'RM 19.00' },
        { title: '通行证付费档', price: 'RM 38.00' }
      ]
    }
  ]
},

{
  id: 'x-hero-epic-hero',
  name: 'X-Hero',
  detailName: 'X-Hero',
  description: 'Epic Hero',
  tag: 'UID Top Up',
  image: 'assets/images/games/x-hero-epic-hero.jpg',
  detailArt: 'assets/images/games/x-hero-epic-hero2.jpg',
  productSections: [
    {
      title: '红钻',
      subtitle: 'Red Diamond',
      icon: '◆',
      products: [
        { title: '20 + 1 红钻', en: '20 + 1 Red Diamonds', price: 'RM 4.00' },
        { title: '50 + 2 红钻', en: '50 + 2 Red Diamonds', price: 'RM 19.50' },
        { title: '100 + 4 红钻', en: '100 + 4 Red Diamonds', price: 'RM 38.00' },
        { title: '150 + 6 红钻', en: '150 + 6 Red Diamonds', price: 'RM 57.00' },
        { title: '200 + 8 红钻', en: '200 + 8 Red Diamonds', price: 'RM 76.00' },
        { title: '250 + 10 红钻', en: '250 + 10 Red Diamonds', price: 'RM 95.00' },
        { title: '500 + 20 红钻', en: '500 + 20 Red Diamonds', price: 'RM 190.00' },
        { title: '1000 + 40 红钻', en: '1,000 + 40 Red Diamonds', pricePreset: 'selectedGamesUsd100' },
        { title: '2000 + 80 红钻', en: '2,000 + 80 Red Diamonds', pricePreset: 'selectedGamesUsd200' },
        { title: '4000 + 160 红钻', en: '4,000 + 160 Red Diamonds', price: 'RM 1560.00' },
        { title: '6000 + 240 红钻', en: '6,000 + 240 Red Diamonds', price: 'RM 2280.00' }
      ]
    }
  ]
},

{
  id: 'ragnarok-go',
  name: 'Ragnarok: Go',
  detailName: 'Ragnarok: Go（东南亚服）',
  description: 'Ragnarok: Go SEA',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/ragnarok-go.jpg',
  detailArt: 'assets/images/games/ragnarok-go.jpg',
  keywords: ['Ragnarok Go', 'RO GO', '仙境传说 GO', '东南亚服'],
  productSections: [
    {
      title: '礼券充值',
      subtitle: 'Voucher Packs',
      icon: '◆',
      products: [
        { title: '30 + 1 礼券', en: '30 + 1 Vouchers', price: 'RM 4.50' },
        { title: '60 + 2 礼券', en: '60 + 2 Vouchers', price: 'RM 8.00' },
        { title: '90 + 4 礼券', en: '90 + 4 Vouchers', price: 'RM 12.00' },
        { title: '150 + 7 礼券', en: '150 + 7 Vouchers', price: 'RM 19.00' },
        { title: '300 + 14 礼券', en: '300 + 14 Vouchers', price: 'RM 38.00' },
        { title: '450 + 22 礼券', en: '450 + 22 Vouchers', price: 'RM 57.00' },
        { title: '600 + 30 礼券', en: '600 + 30 Vouchers', price: 'RM 76.00' },
        { title: '900 + 45 礼券', en: '900 + 45 Vouchers', price: 'RM 114.00' },
        { title: '1500 + 75 礼券', en: '1,500 + 75 Vouchers', price: 'RM 190.00' },
        { title: '3000 + 150 礼券', en: '3,000 + 150 Vouchers', pricePreset: 'selectedGamesUsd100' }
      ]
    }
  ]
},
{
  id: 'ragnarok-origin-classic',
  name: 'ROOC',
  detailName: 'Ragnarok Origin Classic',
  description: 'Ragnarok Origin Classic',
  tag: 'Login Top Up',
  image: 'assets/images/games/rooc-16x9.png',
  detailArt: 'assets/images/games/rooc-detail-16x9.png',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Other Items',
      icon: '◆',
      products: [
        { title: '月卡', en: 'Bounty Hunter Pass', price: 'RM 57.00', note: '月卡 / Monthly Pass' }
      ]
    }
  ]
},
{
  id: 'dark-war-survival',
  name: 'Dark War Survival',
  detailName: 'Dark War Survival',
  description: 'Dark War Survival',
  tag: 'Login Top Up',
  image: 'assets/images/games/darkwar.jpg',
  detailArt: 'assets/images/games/dark-war-survival-detail-16x9.png',
  productSections: [
    {
      title: '美金礼包',
      subtitle: 'USD Packages',
      icon: '◆',
      products: [
        { title: '4.99 美金礼包', en: '4.99 USD Hot Package', price: 'RM 19.00' },
        { title: '9.99 美金礼包', en: '9.99 USD Package', price: 'RM 38.00' },
        { title: '19.99 美金礼包', en: '19.99 USD Package', price: 'RM 76.00' },
        { title: '24.99 美金礼包', en: '24.99 USD Package', price: 'RM 95.00' },
        { title: '49.99 美金礼包', en: '49.99 USD Package', price: 'RM 190.00' },
        { title: '99.99 美金礼包', en: '99.99 USD Package', price: 'RM 375.00' }
      ]
    }
  ]
},
{
  id: 'heartopia',
  name: '心动小镇',
  detailName: '心动小镇 Heartopia',
  description: 'Heartopia',
  tag: 'Login Top Up',
  image: 'assets/images/games/heartopia2.jpg',
  detailArt: 'assets/images/games/heartopia.jpg',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},
{
  id: 'douluo-liehun-shijie',
  name: '斗罗大陆 · 猎魂世界',
  detailName: '斗罗大陆 · 猎魂世界',
  description: 'Douluo Dalu Liehun Shijie',
  tag: 'Login Top Up',
  image: 'assets/images/games/dldl.jpg',
  detailArt: 'assets/images/games/dldl2.jpg',
  productSections: [
    {
      title: '海神币',
      subtitle: 'Sea God Coins',
      icon: '◆',
      products: [
        { title: '33 海神币', en: '33 Sea God Coins', price: 'RM 4.50', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '100 海神币', en: '100 Sea God Coins', price: 'RM 12.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '170 海神币', en: '170 Sea God Coins', price: 'RM 20.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '230 海神币', en: '230 Sea God Coins', price: 'RM 28.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '330 海神币', en: '330 Sea God Coins', price: 'RM 40.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '390 海神币', en: '390 Sea God Coins', price: 'RM 48.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '670 海神币', en: '670 Sea God Coins', price: 'RM 80.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '990 海神币', en: '990 Sea God Coins', price: 'RM 120.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '1690 海神币', en: '1690 Sea God Coins', price: 'RM 200.00', note: '海神币充值 / Sea God Coin Top-Up', status: 'soldout' },
        { title: '3290 海神币', en: '100 USD Package', price: 'RM 360.00', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},
{
  id: 'jianxia-qingyuan',
  name: '剑侠情缘',
  detailName: '剑侠情缘',
  description: 'Jianxia Qingyuan',
  tag: 'Login Top Up',
  image: 'assets/images/games/jianxia2.jpg',
  detailArt: 'assets/images/games/jianxia2.jpg',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},
{
  id: 'legends-of-mushroom',
  name: '蘑菇传奇',
  detailName: 'Legends of Mushroom',
  description: 'Legends of Mushroom',
  tag: 'Login Top Up',
  image: 'assets/images/games/mogu.jpg',
  detailArt: 'assets/images/games/mogu.jpg',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},
{
  id: 'zombie-wave',
  name: 'Zombie Wave',
  detailName: 'Zombie Wave',
  description: 'Zombie Wave',
  tag: 'Login Top Up',
  image: 'assets/images/games/zombie.jpg',
  detailArt: 'assets/images/games/zombie2.jpg',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},
{
  id: 'ni-shui-han-tw',
  name: '逆水寒 台服',
  detailName: '逆水寒 台服',
  description: 'Ni Shui Han Taiwan',
  tag: 'Login Top Up',
  image: 'assets/images/games/nsh.jpg',
  detailArt: 'assets/images/games/nsh2.jpg',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},
{
  id: 'lands-of-jails',
  name: 'Lands Of Jails',
  detailName: 'Lands Of Jails',
  description: 'Lands Of Jails',
  tag: 'Login Top Up',
  image: 'assets/images/games/lands-of-jails-16x9.png',
  detailArt: 'assets/images/games/jail2.jpg',
  productSections: [
    {
      title: '礼包',
      subtitle: 'Package',
      icon: '◆',
      products: [
        { title: '100 美金礼包', en: '100 USD Package', pricePreset: 'loginTopupUsd100', note: '100 美金 / 100 USD Package' }
      ]
    }
  ]
},

{
  id: 'three-kingdoms-tactics',
  name: '三国志战略版',
  detailName: '三国志战略版',
  description: 'Three Kingdoms Tactics',
  tag: 'Login Top Up',
  image: 'assets/images/games/three-kingdoms-tactics-16x9.png',
  detailArt: 'assets/images/games/three-kingdoms-tactics2.jpg',
  productSections: [
    {
      title: '玉璧',
      subtitle: 'Jade',
      icon: '◆',
      products: [
        { title: '60 玉璧', en: '60 Jade', price: 'RM 4.00', note: 'Login Top Up', status: 'soldout'  },
        { title: '300 玉璧', en: '300 Jade', price: 'RM 19.00', note: 'Login Top Up', status: 'soldout'  },
        { title: '980 玉璧', en: '980 Jade', price: 'RM 57.00', note: 'Login Top Up' , status: 'soldout' },
        { title: '1980 玉璧', en: '1980 Jade', price: 'RM 114.00', note: 'Login Top Up' , status: 'soldout' },
        { title: '3280 玉璧', en: '3280 Jade', price: 'RM 185.00', note: 'HOT 推荐 / Login Top Up' , status: 'soldout' },
        { title: '6480 玉璧', en: '6480 Jade', price: 'RM 365.00', note: 'BEST VALUE 推荐 / Login Top Up', status: 'soldout' }
      ]
    },
    {
      title: '印记礼包',
      subtitle: 'Others Packages',
      icon: '◆',
      products: [
        { title: '银印礼包', en: 'Silver Seal Pack', price: 'RM 12.00', note: 'Login Top Up' , status: 'soldout' },
        { title: '金印礼包', en: 'Gold Seal Pack', price: 'RM 19.00', note: 'Login Top Up', status: 'soldout' }
      ]
    }
  ]
},

{
  id: 'one-punch-man-the-strongest',
  name: '一拳超人',
  detailName: '一拳超人 One Punch Man: The Strongest',
  description: 'One Punch:The Strongest',
  tag: 'UID Top Up',
  image: 'assets/images/games/one-punch-man-16x9.png',
  detailArt: 'assets/images/games/strongest2.jpg',
  productSections: [
    {
      title: 'Coupon',
      subtitle: 'Coupon Top-Up',
      icon: '◆',
      products: [
        { title: '6 Coupon', en: '6 Coupon', price: 'RM 4.50', note: 'Coupon / Top-Up' },
        { title: '37 Coupon', en: '37 Coupon', price: 'RM 20.00', note: 'Coupon / Top-Up' },
        { title: '109 Coupon', en: '109 Coupon', price: 'RM 57.00', note: 'Coupon / Top-Up' },
        { title: '362 Coupon', en: '362 Coupon', price: 'RM 190.00', note: 'Coupon / Top-Up' },
        { title: '904 Coupon', en: '904 Coupon', price: 'RM 450.00', note: 'Coupon / Top-Up' }
      ]
    }
  ]
},

{
  id: 'dragon-nest-m-classic',
  name: '龙之谷 M：经典版',
  detailName: '龙之谷 M：经典版',
  description: 'Dragon Nest M: Classic',
  tag: 'UID Top Up',
  image: 'assets/images/games/dragon-nest-m-classic-16x9.png',
  detailArt: 'assets/images/games/dnmc2.jpg',
  productSections: [
    {
      title: 'Gems',
      subtitle: 'UID Top Up',
      icon: '◆',
      products: [
        { title: '600 + 26 Gems', en: '600 + 26 Gems', price: 'RM 5.00', note: 'UID Top Up' },
        { title: '3000 + 130 Gems', en: '3000 + 130 Gems', price: 'RM 25.00', note: 'UID Top Up' },
        { title: '6000 + 366 Gems', en: '6000 + 366 Gems', price: 'RM 50.00', note: 'UID Top Up' },
        { title: '12000 + 800 Gems', en: '12000 + 800 Gems', price: 'RM 98.00', note: 'UID Top Up' },
        { title: '18000 + 1500 Gems', en: '18000 + 1500 Gems', price: 'RM 148.00', note: 'UID Top Up' },
        { title: '30000 + 2900 Gems', en: '30000 + 2900 Gems', price: 'RM 238.00', note: 'UID Top Up' },
        { title: '60000 + 6000 Gems', en: '60000 + 6000 Gems', price: 'RM 450.00', note: 'BEST VALUE 推荐 / UID Top Up' }
      ]
    }
  ]
},

{
  id: 'rf-online-next',
  name: 'RF Online Next',
  detailName: 'RF Online Next',
  description: 'RF Online Next',
  tag: 'Login Top Up',
  topupFormType: 'login',
  image: 'assets/images/games/rf-online-next.jpg',
  detailArt: 'assets/images/games/rf-online-next2.jpg',
  productSections: [
    {
      title: '钻石',
      subtitle: 'Diamonds',
      icon: '◆',
      products: [
        { title: '109 Diamonds', en: '109 Diamonds', price: 'RM 4.00' },
        { title: '436 Diamonds', en: '436 Diamonds', price: 'RM 16.00' },
        { title: '2110 Diamonds', en: '2,110 Diamonds', price: 'RM 72.20' },
        { title: '3750 Diamonds', en: '3,750 Diamonds', price: 'RM 121.60' },
        { title: '7950 Diamonds', en: '7,950 Diamonds', price: 'RM 266.00' }
      ]
    },
    {
      title: '周卡 / 月卡',
      subtitle: 'Weekly / Monthly Pass',
      icon: '◆',
      products: [
        { title: 'Weekly Summon Ticket Pack', en: 'Weekly Summon Ticket Pack', price: 'RM 136.80' },
        { title: 'Monthly Summon Ticket Pack', en: 'Monthly Summon Ticket Pack', price: 'RM 136.80' },
        { title: 'Monthly Artifact Package', en: 'Monthly Artifact Package', price: 'RM 136.80' }
      ]
    },
    {
      title: '其他礼包',
      subtitle: 'Other Packages',
      icon: '◆',
      products: [
        { title: "Arca's Privilege", en: "Arca's Privilege", price: 'RM 20.00' },
        { title: "Arca's Supply Package", en: "Arca's Supply Package", price: 'RM 247.00' },
        { title: 'Character Name Change Ticket', en: 'Character Name Change Ticket', price: 'RM 83.60' }
      ]
    }
  ]
},

{
  id: 'age-of-empires-mobile',
  name: '世纪帝国 Mobile',
  detailName: '世纪帝国 Mobile',
  description: 'Age of Empires Mobile',
  tag: 'UID Top Up',
  image: 'assets/images/games/age-of-empires-mobile-16x9.png',
  detailArt: 'assets/images/games/age-of-empires-mobile2.jpg',
  productSections: [
    {
      title: 'Empire Coins',
      subtitle: 'Empire Coins',
      icon: '◆',
      products: [
        { title: '400 Empire Coins', en: '400 Empire Coins', price: 'RM 4.80', note: 'UID Top Up' },
        { title: '2100 Empire Coins', en: '2100 Empire Coins', price: 'RM 22.00', note: 'UID Top Up' },
        { title: '4400 Empire Coins', en: '4400 Empire Coins', price: 'RM 42.00', note: 'UID Top Up' },
        { title: '9200 Empire Coins', en: '9200 Empire Coins', price: 'RM 80.00', note: 'UID Top Up' },
        { title: '24000 Empire Coins', en: '24000 Empire Coins', price: 'RM 190.00', note: 'UID Top Up' },
        { title: '50000 Empire Coins', en: '50000 Empire Coins', price: 'RM 380.00', note: 'UID Top Up' }
      ]
    },
    {
      title: '至高币',
      subtitle: 'Apex Coins',
      icon: '◆',
      products: [
        { title: '99 Apex Coins', en: '99 Apex Coins', price: 'RM 4.80', note: '首充该档位可能双倍 / UID Top Up' },
        { title: '499 Apex Coins', en: '499 Apex Coins', price: 'RM 22.00', note: '首充该档位可能双倍 / UID Top Up' },
        { title: '999 Apex Coins', en: '999 Apex Coins', price: 'RM 42.00', note: '首充该档位可能双倍 / UID Top Up' },
        { title: '1999 Apex Coins', en: '1999 Apex Coins', price: 'RM 80.00', note: '首充该档位可能双倍 / UID Top Up' },
        { title: '4999 Apex Coins', en: '4999 Apex Coins', price: 'RM 190.00', note: '首充该档位可能双倍 / UID Top Up' },
        { title: '9999 Apex Coins', en: '9999 Apex Coins', price: 'RM 380.00', note: '首充该档位可能双倍 / UID Top Up' }
      ]
    }
  ]
},

{
  id: 'arena-breakout',
  name: '暗区突围',
  detailName: '暗区突围',
  description: 'Arena Breakout',
  tag: 'UID Top Up',
  image: 'assets/images/games/arena-breakout-16x9.png',
  detailArt: 'assets/images/games/arena-breakout2.jpg',
  productSections: [
    {
      title: 'Bonds',
      subtitle: 'Bonds',
      icon: '◆',
      products: [
        { title: '60 + 6 Bonds', en: '60 + 6 Bonds', price: 'RM 4.50', note: 'UID Top Up' },
        { title: '310 + 25 Bonds', en: '310 + 25 Bonds', price: 'RM 20.00', note: 'UID Top Up' },
        { title: '630 + 45 Bonds', en: '630 + 45 Bonds', price: 'RM 38.00', note: 'UID Top Up' },
        { title: '1580 + 110 Bonds', en: '1580 + 110 Bonds', price: 'RM 95.00', note: 'UID Top Up' },
        { title: '3200 + 200 Bonds', en: '3200 + 200 Bonds', price: 'RM 185.00', note: 'HOT 推荐 / UID Top Up' },
        { title: '6500 + 320 Bonds', en: '6500 + 320 Bonds', price: 'RM 360.00', note: 'BEST VALUE 推荐 / UID Top Up' }
      ]
    }
  ]
},

{
  id: 'arena-breakout-infinite',
  name: '暗区突围：无限（PC）',
  detailName: '暗区突围：无限 · PC 国际服',
  description: 'Arena Breakout: Infinite',
  keywords: ['暗区PC', '暗区端游', '暗區突圍無限', 'ABI', 'Bonds'],
  tag: 'Login Top Up',
  image: 'assets/images/games/arena-breakout-infinite.jpg',
  detailArt: 'assets/images/games/arena-breakout-infinite.jpg',
  productSections: [
    {
      title: '债券',
      subtitle: 'Bonds',
      icon: '◆',
      products: [
        { title: '100 债券', en: '100 Bonds', price: 'RM 3.86', status: 'soldout' },
        { title: '500 + 10 债券', en: '500 + 10 Bonds', price: 'RM 19.48', status: 'soldout' },
        { title: '1000 + 40 债券', en: '1000 + 40 Bonds', price: 'RM 39.00', status: 'soldout' },
        { title: '2500 + 125 债券', en: '2500 + 125 Bonds', price: 'RM 97.56', status: 'soldout' },
        { title: '5000 + 300 债券', en: '5000 + 300 Bonds', price: 'RM 195.16', status: 'soldout' },
        { title: '10000 + 800 债券', en: '10000 + 800 Bonds', price: 'RM 390.36', status: 'soldout' },
      ]
    }
  ]
},
{
  id: 'titan-war',
  name: '暗影英雄：突袭',
  detailName: '暗影英雄：突袭 · Titan War',
  description: 'Titan War',
  keywords: ['暗影英雄', '暗影英雄突襲', 'Titan War', '红钻'],
  tag: 'UID Top Up',
  image: 'assets/images/games/titan-war.jpg',
  detailArt: 'assets/images/games/titan-war.jpg',
  productSections: [{
    title: '红钻',
    subtitle: 'Red Diamonds',
    icon: '◆',
    products: [
      { title: '20 + 1 红钻', en: '20 + 1 Red Diamonds', price: 'RM 8.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '50 + 3 红钻', en: '50 + 3 Red Diamonds', price: 'RM 19.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '100 + 5 红钻', en: '100 + 5 Red Diamonds', price: 'RM 38.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '150 + 8 红钻', en: '150 + 8 Red Diamonds', price: 'RM 57.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '200 + 10 红钻', en: '200 + 10 Red Diamonds', price: 'RM 76.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '250 + 13 红钻', en: '250 + 13 Red Diamonds', price: 'RM 95.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '500 + 25 红钻', en: '500 + 25 Red Diamonds', price: 'RM 190.00', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '1000 + 50 红钻', en: '1000 + 50 Red Diamonds', pricePreset: 'selectedGamesUsd100', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '2000 + 100 红钻', en: '2000 + 100 Red Diamonds', pricePreset: 'selectedGamesUsd200', note: '服务器 + 角色 ID / Server + Character ID' },
      { title: '4000 + 200 红钻', en: '4000 + 200 Red Diamonds', pricePreset: 'selectedGamesUsd400', note: '服务器 + 角色 ID / Server + Character ID' },
    ]
  }]
},
{
  id: 'kingdom-go',
  name: '主公快逃',
  detailName: '主公快逃 · 港台国际服',
  description: 'Kingdom Go',
  keywords: ['主公快逃', '銀票', 'Kingdom Go'],
  tag: 'UID Top Up',
  image: 'assets/images/games/kingdom-go.jpg',
  detailArt: 'assets/images/games/kingdom-go.jpg',
  productSections: [{
    title: '银票',
    subtitle: 'Silver Tickets',
    icon: '◆',
    products: [
      { title: '299 + 5 银票', en: '299 + 5 Silver Tickets', price: 'RM 12.00', note: '官网活动赠送 / Web shop bonus' },
      { title: '999 + 799 银票', en: '999 + 799 Silver Tickets', price: 'RM 38.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '1499 + 799 银票', en: '1499 + 799 Silver Tickets', price: 'RM 57.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '1999 + 999 银票', en: '1999 + 999 Silver Tickets', price: 'RM 76.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '4999 + 1499 银票', en: '4999 + 1499 Silver Tickets', price: 'RM 190.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '9999 + 1499 银票', en: '9999 + 1499 Silver Tickets', pricePreset: 'selectedGamesUsd100', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
    ]
  }]
},
{
  id: 'silver-palace',
  name: '白银之城',
  detailName: '国际服 · 白银之城',
  description: 'Silver Palace',
  keywords: ['白銀之城', '哲人石', 'Silver Palace'],
  tag: 'Login Top Up',
  image: 'assets/images/games/silver-palace.jpg',
  detailArt: 'assets/images/games/silver-palace.jpg',
  productSections: [{
    title: '哲人石',
    subtitle: "Philosopher's Stones",
    icon: '◆',
    products: [
      { title: '60 哲人石', en: "60 Philosopher's Stones", price: 'RM 4.90', note: '登入充值 / Login Top Up' },
      { title: '300 哲人石', en: "300 Philosopher's Stones", price: 'RM 19.90', note: '登入充值 / Login Top Up' },
      { title: '980 哲人石', en: "980 Philosopher's Stones", price: 'RM 59.90', note: '登入充值 / Login Top Up' },
      { title: '1980 哲人石', en: "1980 Philosopher's Stones", price: 'RM 129.90', note: '登入充值 / Login Top Up' },
      { title: '3280 哲人石', en: "3280 Philosopher's Stones", price: 'RM 199.90', note: '登入充值 / Login Top Up' },
      { title: '6480 哲人石', en: "6480 Philosopher's Stones", price: 'RM 380.00', note: '登入充值 / Login Top Up' },
    ]
  }, {
    title: '其他商品',
    subtitle: 'Other Items',
    icon: '◆',
    products: [
      { title: '启幕珍赏', en: "Grand Opening", price: 'RM 4.90', note: '登入充值 / Login Top Up' },
      { title: '新月的特许（月卡）', en: "Luna's Grace", price: 'RM 19.90', note: '登入充值 / Login Top Up' },
      { title: '真理的信标', en: "Beacon of Truth", price: 'RM 39.90', note: '登入充值 / Login Top Up' },
      { title: '真相审视之匣', en: "Verity's Box", price: 'RM 59.90', note: '登入充值 / Login Top Up' },
      { title: '解谜探真之匣', en: "Puzzler's Box", price: 'RM 59.90', note: '登入充值 / Login Top Up' },
      { title: '真理的蓝图', en: "Vision of Truth", price: 'RM 79.90', note: '登入充值 / Login Top Up' },
    ]
  }]
},
{
  id: 'eggy-party',
  name: '蛋仔派对国际服',
  detailName: '国际服 · 蛋仔派对',
  description: 'Eggy Party Global',
  keywords: ['蛋仔派对', '蛋仔派對', 'Eggy Party', '蛋币'],
  tag: 'UID Top Up',
  image: 'assets/images/games/eggy-party.jpg',
  detailArt: 'assets/images/games/eggy-party.jpg',
  productSections: [{
    title: '蛋币',
    subtitle: 'Eggy Coins',
    icon: '◆',
    products: [
      { title: '120 + 6 蛋币', en: '120 + 6 Eggy Coins', price: 'RM 8.40', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
      { title: '300 + 24 蛋币', en: '300 + 24 Eggy Coins', price: 'RM 20.00', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
      { title: '700 + 57 蛋币', en: '700 + 57 Eggy Coins', price: 'RM 38.00', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
      { title: '1380 + 144 蛋币', en: '1380 + 144 Eggy Coins', price: 'RM 76.00', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
      { title: '2080 + 216 蛋币', en: '2080 + 216 Eggy Coins', price: 'RM 114.00', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
      { title: '3450 + 423 蛋币', en: '3450 + 423 Eggy Coins', price: 'RM 190.00', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
      { title: '6880 + 903 蛋币', en: '6880 + 903 Eggy Coins', price: 'RM 360.00', note: 'Global · 玩家 ID 充值 / Player ID Top-Up' },
    ]
  }]
},
{
  id: 'dragonheir-silent-gods',
  name: '龙息神迹国际服',
  detailName: '国际服 · 龙息神迹',
  description: 'Dragonheir: Silent Gods',
  keywords: ['龙息神迹', '龍息神跡', 'Dragonheir', '龙晶石'],
  tag: 'UID Top Up',
  image: 'assets/images/games/dragonheir-silent-gods.jpg',
  detailArt: 'assets/images/games/dragonheir-silent-gods.jpg',
  productSections: [{
    title: '龙晶石',
    subtitle: 'Dragon Crystals',
    icon: '◆',
    products: [
      { title: '70 龙晶石', en: '70 Dragon Crystals', price: 'RM 4.50', note: '首充及渠道赠送以结算为准 / First top-up and channel bonuses subject to checkout' },
      { title: '350 龙晶石', en: '350 Dragon Crystals', price: 'RM 19.00', note: '首充及渠道赠送以结算为准 / First top-up and channel bonuses subject to checkout' },
      { title: '700 龙晶石', en: '700 Dragon Crystals', price: 'RM 38.00', note: '首充及渠道赠送以结算为准 / First top-up and channel bonuses subject to checkout' },
      { title: '1400 龙晶石', en: '1400 Dragon Crystals', price: 'RM 76.00', note: '首充及渠道赠送以结算为准 / First top-up and channel bonuses subject to checkout' },
      { title: '3500 龙晶石', en: '3500 Dragon Crystals', price: 'RM 190.00', note: '首充及渠道赠送以结算为准 / First top-up and channel bonuses subject to checkout' },
      { title: '7000 龙晶石', en: '7000 Dragon Crystals', pricePreset: 'selectedGamesUsd100', note: '首充及渠道赠送以结算为准 / First top-up and channel bonuses subject to checkout' },
      { title: '14000 龙晶石', en: '14000 Dragon Crystals', pricePreset: 'selectedGamesUsd200', note: '渠道活动赠送以结算为准 / Channel bonuses subject to checkout' },
    ]
  }]
},
{
  id: 'bleach-soul-resonance',
  name: 'BLEACH：境界刀鸣',
  detailName: 'BLEACH：境界刀鸣 · Nuverse 版',
  description: 'BLEACH: Soul Resonance',
  keywords: ['BLEACH', '境界刀鸣', '境界刀鳴', 'Nuverse', '付费灵玉', '高级灵玉'],
  tag: 'UID Top Up',
  image: 'assets/images/games/bleach-soul-resonance.png',
  detailArt: 'assets/images/games/bleach-soul-resonance.png',
  productSections: [{
    title: '付费灵玉',
    subtitle: 'Premium Spiritual Jade',
    icon: '◆',
    products: [
      { title: '60 付费灵玉', en: '60 Premium Spiritual Jade', price: 'RM 4.50', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
      { title: '300 付费灵玉', en: '300 Premium Spiritual Jade', price: 'RM 19.00', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
      { title: '980 付费灵玉', en: '980 Premium Spiritual Jade', price: 'RM 57.00', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
      { title: '1980 付费灵玉', en: '1980 Premium Spiritual Jade', price: 'RM 114.00', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
      { title: '3280 付费灵玉', en: '3280 Premium Spiritual Jade', price: 'RM 190.00', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
      { title: '6480 付费灵玉', en: '6480 Premium Spiritual Jade', pricePreset: 'selectedGamesUsd100', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
      { title: '12800 付费灵玉', en: '12800 Premium Spiritual Jade', pricePreset: 'selectedGamesUsd200', note: 'Nuverse 版 · 官方额外赠送以结算为准 / Official bonus subject to checkout' },
    ]
  }]
},
{
  id: 'hero-clash',
  name: '超能世界（海外版）',
  detailName: '超能世界 · Hero Clash 亚洲服',
  description: 'Hero Clash',
  keywords: ['超能世界', 'Hero Clash', '红钻'],
  tag: 'UID Top Up',
  image: 'assets/images/games/hero-clash.png',
  detailArt: 'assets/images/games/hero-clash.png',
  productSections: [{
    title: '红钻',
    subtitle: 'Red Diamonds',
    icon: '◆',
    products: [
      { title: '299 + 5 红钻', en: '299 + 5 Red Diamonds', price: 'RM 12.00', note: '官网渠道赠送 / Web shop bonus' },
      { title: '499 + 499 红钻', en: '499 + 499 Red Diamonds', price: 'RM 19.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '999 + 799 红钻', en: '999 + 799 Red Diamonds', price: 'RM 38.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '1499 + 799 红钻', en: '1499 + 799 Red Diamonds', price: 'RM 57.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '1999 + 999 红钻', en: '1999 + 999 Red Diamonds', price: 'RM 76.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '2499 + 999 红钻', en: '2499 + 999 Red Diamonds', price: 'RM 95.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '4999 + 1499 红钻', en: '4999 + 1499 Red Diamonds', price: 'RM 190.00', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '9999 + 1499 红钻', en: '9999 + 1499 Red Diamonds', pricePreset: 'selectedGamesUsd100', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '19999 + 2999 红钻', en: '19999 + 2999 Red Diamonds', pricePreset: 'selectedGamesUsd200', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
      { title: '39999 + 5999 红钻', en: '39999 + 5999 Red Diamonds', pricePreset: 'selectedGamesUsd400', note: '官网活动赠送 · 限购 1 次 / Web shop bonus · Limit 1' },
    ]
  }]
},
{
  id: 'seven-knights-rebirth',
  name: '七骑士 Re:BIRTH',
  detailName: '国际服 · 七骑士 Re:BIRTH',
  description: 'Seven Knights Re:BIRTH',
  keywords: ['七骑士', '七騎士', 'Seven Knights', '彩钻', '棱镜', 'Prism'],
  tag: 'Login Top Up',
  image: 'assets/images/games/seven-knights-rebirth.jpg',
  detailArt: 'assets/images/games/seven-knights-rebirth.jpg',
  productSections: [{
    title: '彩钻',
    subtitle: 'Prisms',
    icon: '◆',
    products: [
      { title: '27 彩钻', en: '27 Prisms', price: 'RM 8.00', note: '官网商城 · 登入充值 / Official web shop · Login top-up' },
      { title: '109 彩钻', en: '109 Prisms', price: 'RM 31.00', note: '官网商城 · 登入充值 / Official web shop · Login top-up' },
      { title: '273 彩钻', en: '273 Prisms', price: 'RM 76.00', note: '官网商城 · 登入充值 / Official web shop · Login top-up' },
      { title: '409 彩钻', en: '409 Prisms', price: 'RM 114.00', note: '官网商城 · 登入充值 / Official web shop · Login top-up' },
      { title: '718 彩钻', en: '718 Prisms', price: 'RM 190.00', note: '官网商城 · 登入充值 / Official web shop · Login top-up' },
      { title: '990 彩钻', en: '990 Prisms', price: 'RM 266.00', note: '官网商城 · 登入充值 / Official web shop · Login top-up' },
    ]
  }]
},
{
  id: 'plants-on-fire',
  name: '果燃很派',
  detailName: '国际服 · 果燃很派',
  description: 'Plants on Fire',
  keywords: ['果燃很派', '果然很派', 'Plants on Fire', '钻石'],
  tag: 'Login Top Up',
  image: 'assets/images/games/plants-on-fire.png',
  detailArt: 'assets/images/games/plants-on-fire.png',
  productSections: [{
    title: '钻石',
    subtitle: 'Diamonds',
    icon: '◆',
    products: [
      { title: '120 钻石', en: '120 Diamonds', price: 'RM 8.00' },
      { title: '300 钻石', en: '300 Diamonds', price: 'RM 19.00' },
      { title: '680 钻石', en: '680 Diamonds', price: 'RM 38.00' },
      { title: '1280 钻石', en: '1280 Diamonds', price: 'RM 76.00' },
      { title: '3280 钻石', en: '3280 Diamonds', price: 'RM 190.00' },
      { title: '6480 钻石', en: '6480 Diamonds', pricePreset: 'selectedGamesUsd100' },
    ]
  }, {
    title: '代金券',
    subtitle: 'Web Vouchers',
    icon: '◆',
    products: [
      { title: '1 代金券', en: '1 Web Vouchers', price: 'RM 4.50' },
      { title: '2 代金券', en: '2 Web Vouchers', price: 'RM 8.00' },
      { title: '3 代金券', en: '3 Web Vouchers', price: 'RM 12.00' },
      { title: '4 代金券', en: '4 Web Vouchers', price: 'RM 16.00' },
      { title: '5 代金券', en: '5 Web Vouchers', price: 'RM 19.00' },
      { title: '7 代金券', en: '7 Web Vouchers', price: 'RM 27.00' },
      { title: '10 代金券', en: '10 Web Vouchers', price: 'RM 38.00' },
      { title: '19 代金券', en: '19 Web Vouchers', price: 'RM 73.00' },
      { title: '20 代金券', en: '20 Web Vouchers', price: 'RM 76.00' },
      { title: '25 代金券', en: '25 Web Vouchers', price: 'RM 95.00' },
      { title: '100 + 10 代金券', en: '100 + 10 Web Vouchers', pricePreset: 'selectedGamesUsd100' },
      { title: '200 + 20 代金券', en: '200 + 20 Web Vouchers', pricePreset: 'selectedGamesUsd200' },
      { title: '300 + 30 代金券', en: '300 + 30 Web Vouchers', pricePreset: 'selectedGamesUsd300' },
    ]
  }, {
    title: '月卡与通行证',
    subtitle: 'Memberships & Passes',
    icon: '◆',
    products: [
      { title: '金币月卡', en: 'Gold Membership', price: 'RM 19.00', note: '最多同时生效 3 份 / Up to 3 active' },
      { title: '高级会员', en: 'Premier Membership', price: 'RM 19.00', note: '最多同时生效 3 份 / Up to 3 active' },
      { title: 'Magic Fortune赛季荣耀黄金证', en: 'Magic Fortune Glory Gold Pass', price: 'RM 38.00', note: '官网限购 1 次 / Official purchase limit: 1' },
      { title: 'Magic Fortune赛季荣耀红钻证', en: 'Magic Fortune Glory Ruby Pass', price: 'RM 76.00', note: '官网限购 1 次 / Official purchase limit: 1' },
      { title: 'Magic Fortune赛季乱斗黄金证', en: 'Magic Fortune Rumble Gold Pass', price: 'RM 38.00', note: '官网限购 1 次 / Official purchase limit: 1' },
      { title: 'Magic Fortune赛季乱斗红钻证', en: 'Magic Fortune Rumble Ruby Pass', price: 'RM 57.00', note: '官网限购 1 次 / Official purchase limit: 1' },
    ]
  }, {
    title: '网页商店专属礼包',
    subtitle: 'Web Shop Exclusive Packs',
    icon: '◆',
    products: [
      { title: '专属传说礼包', en: 'Exclusive Legendary Pack', price: 'RM 8.00', note: '官网限购 1 次 / Official purchase limit: 1' },
      { title: '至尊专属传说礼包', en: 'Supreme Exclusive Legendary Pack', price: 'RM 152.00', note: '官网限购 1 次 / Official purchase limit: 1' },
      { title: '专属钻石礼包', en: 'Exclusive Diamond Pack', pricePreset: 'selectedGamesUsd200' },
    ]
  }]
},
{
  id: 'maplestory-m',
  name: '枫之谷 M',
  detailName: '国际服 · 枫之谷 M',
  description: 'MapleStory M',
  keywords: ['枫之谷', '楓之谷', '冒险岛 M', 'MapleStory M', '水晶点数'],
  tag: 'UID Top Up',
  topupFormType: 'maplestoryMember',
  image: 'assets/images/games/maplestory-m-products/cover.png',
  detailArt: 'assets/images/games/maplestory-m-products/cover.png',
  productSections: [{
    title: '水晶点数',
    subtitle: 'Maple M Cash Points (MC)',
    icon: '◆',
    products: [
      { title: '90 水晶点数', en: '90 Maple M Cash Points', price: 'RM 12.00' },
      { title: '410 水晶点数', en: '410 Maple M Cash Points', price: 'RM 50.00' },
      { title: '1,590 水晶点数', en: '1,590 Maple M Cash Points', price: 'RM 190.00' },
      { title: '1,990 水晶点数', en: '1,990 Maple M Cash Points', price: 'RM 228.00' },
      { title: '3,190 水晶点数', en: '3,190 Maple M Cash Points', pricePreset: 'selectedGamesUsd100' },
      { title: '6,390 水晶点数', en: '6,390 Maple M Cash Points', pricePreset: 'selectedGamesUsd200' },
      { title: '9,790 水晶点数', en: '9,790 Maple M Cash Points', price: 'RM 1159.00' }
    ]
  }]
},
{
  id: 'kingdom-w',
  name: '王国 W：血盟之誓',
  detailName: '港台澳 · 王国 W：血盟之誓',
  description: 'Kingdom W',
  keywords: ['王国W', '王國W', '血盟之誓', 'Kingdom W'],
  tag: 'Login Top Up',
  image: 'assets/images/games/kingdom-w.jpg',
  detailArt: 'assets/images/games/kingdom-w.jpg',
  productSections: [{
    title: '美金礼包',
    subtitle: 'USD Packs',
    icon: '◆',
    products: [
      ['2.99', { price: 'RM 12.00' }],
      ['4.99', { price: 'RM 19.00' }],
      ['9.99', { price: 'RM 38.00' }],
      ['29.99', { price: 'RM 114.00' }],
      ['49.99', { price: 'RM 190.00' }],
      ['99.99', { pricePreset: 'selectedGamesUsd100' }],
      ['299.99', { pricePreset: 'selectedGamesUsd300' }]
    ].map(([amount, pricing]) => ({
      title: `${amount} 美金礼包`,
      en: `USD ${amount} Pack`,
      ...pricing
    }))
  }]
},
{
  id: 'zhen-de-jiang-shan',
  name: '朕的江山',
  detailName: '朕的江山',
  description: 'Three Kingdoms Overlord',
  tag: 'UID Top Up',
  image: 'assets/images/games/zhen-de-jiang-shan.jpg',
  detailArt: 'assets/images/games/zhen-de-jiang-shan2.jpg',
  productSections: [
    {
      title: '元宝',
      subtitle: 'UID Top Up',
      icon: '◆',
      products: [
        { title: '220 元宝', en: '220 Yuanbao', price: 'RM 19.00', note: 'UID Top Up' },
        { title: '500 元宝', en: '500 Yuanbao', price: 'RM 38.00', note: 'UID Top Up' },
        { title: '1100 元宝', en: '1100 Yuanbao', price: 'RM 76.00', note: 'UID Top Up' },
        { title: '3000 元宝', en: '3000 Yuanbao', price: 'RM 185.00', note: 'HOT 推荐 / UID Top Up' },
        { title: '6500 元宝', en: '6500 Yuanbao', price: 'RM 365.00', note: 'BEST VALUE 推荐 / UID Top Up' }
      ]
    },
    {
      title: '礼包币',
      subtitle: 'UID Top Up',
      icon: '◆',
      products: [
        { title: '220 礼包币', en: '220 Gift Coins', price: 'RM 19.00', note: 'UID Top Up' },
        { title: '500 礼包币', en: '500 Gift Coins', price: 'RM 38.00', note: 'UID Top Up' },
        { title: '1100 礼包币', en: '1100 Gift Coins', price: 'RM 76.00', note: 'UID Top Up' },
        { title: '3000 礼包币', en: '3000 Gift Coins', price: 'RM 185.00', note: 'HOT 推荐 / UID Top Up' },
        { title: '6500 礼包币', en: '6500 Gift Coins', price: 'RM 365.00', note: 'BEST VALUE 推荐 / UID Top Up' }
      ]
    }
  ]
},

{
  id: 'astral-guardians-cyber-fantasy',
  name: '星界守护者',
  detailName: '星界守护者',
  description: 'Astral Guardians',
  tag: 'UID Top Up',
  image: 'assets/images/games/astral-guardians-16x9.png',
  detailArt: 'assets/images/games/astral-guardians2.jpg',
  productSections: [
    {
      title: 'Diamonds',
      subtitle: 'UID Top Up',
      icon: '◆',
      products: [
        { title: '90 Diamonds', en: '90 Diamonds', price: 'RM 4.50', note: 'UID Top Up' },
        { title: '450 Diamonds', en: '450 Diamonds', price: 'RM 22.50', note: 'UID Top Up' },
        { title: '900 Diamonds', en: '900 Diamonds', price: 'RM 45.00', note: 'UID Top Up' },
        { title: '1350 Diamonds', en: '1350 Diamonds', price: 'RM 68.00', note: 'UID Top Up' },
        { title: '1840 Diamonds', en: '1840 Diamonds', price: 'RM 90.00', note: 'UID Top Up' },
        { title: '4800 Diamonds', en: '4800 Diamonds', price: 'RM 217.00', note: 'HOT 推荐 / UID Top Up' },
        { title: '9800 Diamonds', en: '9800 Diamonds', price: 'RM 432.00', note: 'BEST VALUE 推荐 / UID Top Up' }
      ]
    }
  ]
},

{
  id: 'goddess-of-victory-nikke',
  name: '胜利女神：妮姬',
  detailName: '胜利女神：妮姬',
  description: 'GODDESS OF VICTORY: NIKKE',
  tag: 'Login Top Up',
  image: 'assets/images/games/nikke.jpg',
  detailArt: 'assets/images/games/nikke.jpg',
  keywords: ['NIKKE', '妮姬', '胜利女神', 'Goddess of Victory'],
  productSections: [
    {
      title: '珠宝',
      subtitle: 'Gems',
      icon: '◆',
      products: [
        { title: '60 珠宝（首购另赠 60）', en: '60 Gems (First Purchase Bonus +60)', price: 'RM 4.50', note: '登入充值 / Login Top Up' },
        { title: '120 珠宝（首购另赠 120）', en: '120 Gems (First Purchase Bonus +120)', price: 'RM 9.00', note: '登入充值 / Login Top Up' },
        { title: '320 珠宝（首购另赠 320）', en: '320 Gems (First Purchase Bonus +320)', price: 'RM 19.00', note: '登入充值 / Login Top Up' },
        { title: '720 珠宝（首购另赠 720）', en: '720 Gems (First Purchase Bonus +720)', price: 'RM 38.00', note: '登入充值 / Login Top Up' },
        { title: '1500 珠宝（首购另赠 1500）', en: '1,500 Gems (First Purchase Bonus +1,500)', price: 'RM 76.00', note: '登入充值 / Login Top Up' },
        { title: '2300 珠宝（首购另赠 2300）', en: '2,300 Gems (First Purchase Bonus +2,300)', price: 'RM 114.00', note: '登入充值 / Login Top Up' },
        { title: '2370 珠宝（首购另赠 2370）', en: '2,370 Gems (First Purchase Bonus +2,370)', price: 'RM 118.00', note: '登入充值 / Login Top Up' },
        { title: '4200 珠宝（首购另赠 4200）', en: '4,200 Gems (First Purchase Bonus +4,200)', price: 'RM 209.00', note: '登入充值 / Login Top Up' },
        { title: '6200 珠宝（首购另赠 6200）', en: '6,200 Gems (First Purchase Bonus +6,200)', price: 'RM 288.00', note: '登入充值 / Login Top Up' }
      ]
    },
    {
      title: '月卡',
      subtitle: 'Monthly Pass',
      icon: '◆',
      products: [
        { title: '月卡', en: 'Monthly Pass', price: 'RM 19.00', note: '登入充值 / Login Top Up' }
      ]
    },
    {
      title: '独家礼包',
      subtitle: 'Exclusive Packages',
      icon: '◆',
      products: [
        { title: '强化模组礼包', en: 'Enhanced Module Set', price: 'RM 209.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '技术支援礼包 S I', en: 'Technical Support S I', price: 'RM 209.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '技术支援礼包 S II', en: 'Technical Support S II', price: 'RM 380.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '技术大师礼包', en: 'Technical Master', price: 'RM 38.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '成长精选礼包', en: 'Grow Selection Set', price: 'RM 76.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '企业后备礼包', en: 'Manufacturer Backup', price: 'RM 209.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '职业研究礼包', en: 'Class Research Set', price: 'RM 76.00', note: '每个自然月限购一次 / Once per calendar month' },
        { title: '企业研究礼包', en: 'Manufacturer Research Set', price: 'RM 114.00', note: '每个自然月限购一次 / Once per calendar month' }
      ]
    }
  ]
},

{
  id: 'yulgang-w',
  name: 'YulGang W',
  detailName: 'YulGang W',
  description: '热血江湖 W',
  tag: 'Login Top Up',
  image: 'assets/images/games/yulgang-w.png',
  detailArt: 'assets/images/games/yulgang-w.png',
  keywords: ['YulGang W', 'Yulgang', '热血江湖 W', '热血江湖', '热血币'],
  productSections: [
    {
      title: '热血币',
      subtitle: 'YulGang Coins',
      icon: '◆',
      products: [
        { title: '66 热血币', en: '66 YulGang Coins', price: 'RM 38.00', note: '登入充值 / Login Top Up' },
        { title: '169 热血币', en: '169 YulGang Coins', price: 'RM 95.00', note: '登入充值 / Login Top Up' },
        { title: '339 热血币', en: '339 YulGang Coins', price: 'RM 190.00', note: '登入充值 / Login Top Up' },
        { title: '690 热血币', en: '690 YulGang Coins', price: 'RM 380.00', note: '登入充值 / Login Top Up' },
        { title: '1380 热血币', en: '1,380 YulGang Coins', price: 'RM 760.00', note: '登入充值 / Login Top Up' },
        { title: '2070 热血币', en: '2,070 YulGang Coins', price: 'RM 1140.00', note: '登入充值 / Login Top Up' },
        { title: '3450 热血币', en: '3,450 YulGang Coins', price: 'RM 1900.00', note: '登入充值 / Login Top Up' }
      ]
    }
  ]
},

{
  id: 'ddtank-origin-malaysia',
  name: '弹弹堂 Origin',
  detailName: '弹弹堂 Origin',
  description: 'DDTank Origin Malaysia',
  tag: 'UID Top Up',
  image: 'assets/images/games/ddtank-origin.png',
  detailArt: 'assets/images/games/ddtank-origin.png',
  productSections: [
    {
      title: '小鸡币',
      subtitle: 'Chicken Coin',
      icon: '◆',
      products: [
        { title: '1 小鸡币', en: '1 Chicken Coin', price: 'RM 3.50', note: 'UID 充值 / UID Top Up' },
        { title: '3 小鸡币', en: '3 Chicken Coins', price: 'RM 11.00', note: 'UID 充值 / UID Top Up' },
        { title: '6 小鸡币', en: '6 Chicken Coins', price: 'RM 21.00', note: 'UID 充值 / UID Top Up' },
        { title: '11 小鸡币', en: '11 Chicken Coins', price: 'RM 38.00', note: 'UID 充值 / UID Top Up' },
        { title: '14 小鸡币', en: '14 Chicken Coins', price: 'RM 49.00', note: 'UID 充值 / UID Top Up' },
        { title: '18 小鸡币', en: '18 Chicken Coins', price: 'RM 64.00', note: 'UID 充值 / UID Top Up' },
        { title: '36 小鸡币', en: '36 Chicken Coins', price: 'RM 128.00', note: '95折优惠 / UID Top Up' },
        { title: '55 小鸡币', en: '55 Chicken Coins', price: 'RM 195.00', note: '95折优惠 / UID Top Up' },
        { title: '75 小鸡币', en: '75 Chicken Coins', price: 'RM 280.00', note: '95折优惠 / UID Top Up' },
        { title: '100 小鸡币', en: '100 Chicken Coins', price: 'RM 323.00', note: '95折优惠 / UID Top Up' },
        { title: '200 小鸡币', en: '200 Chicken Coins', price: 'RM 608.00', note: '9折优惠 / UID Top Up' },
        { title: '400 小鸡币', en: '400 Chicken Coins', price: 'RM 1210.00', note: '9折优惠 / UID Top Up' }
      ]
    }
  ]
},

    ]
  },
  cn: {
    title: '中国服游戏',
    subtitle: 'Brilliant Gaming 精选热门中国服手游充值。',
    page: 'index.html',
    games: [
      {
  id: 'honor-of-kings-cn',
  name: '王者荣耀',
  detailName: '双系统 · 王者荣耀',
  description: '中国·腾讯 王者荣耀',
  tag: '扫码充值',
  image: 'assets/images/games/王者荣耀.jpg',
  detailArt: 'assets/images/games/王者荣耀2.jpg',
  platformSelector: true,
  productSections: [
    
    {
      platform: 'ios',
      title: '苹果系统快充',
      subtitle: 'iOS Fast Top-Up',
      icon: '◆',
      products: [
        { title: '60 点券', en: '60 点券', pricePreset: 'cny6', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '450 点券 赠送 25', en: '450 点券 + 25 赠送', price: 'RM 32.00', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '680 点券 赠送 35', en: '680 点券 + 35 赠送', pricePreset: 'cny68', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '1180 点券 赠送 60', en: '1180 点券 + 60 赠送', pricePreset: 'cny118', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '1980 点券 赠送 120', en: '1980 点券 + 120 赠送', pricePreset: 'cny198', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '3480 点券 赠送 210', en: '3480 点券 + 210 赠送', pricePreset: 'cny348', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '6480 点券 赠送 388', en: '6480 点券 + 388 赠送', pricePreset: 'cny648', note: 'HOT 推荐 / iOS Fast Top-Up' },
        { title: '8980 点券 赠送 538', en: '8980 点券 + 538 赠送', pricePreset: 'cny898', note: '苹果区快充 / iOS Fast Top-Up' },
        { title: '12980 点券 赠送 778', en: '12980 点券 + 778 赠送', pricePreset: 'cny1298', note: '苹果区快充 / iOS Fast Top-Up' }
      ]
    },

    {
      platform: 'android',
      title: '安卓系统快充',
      subtitle: 'Android Fast Top-Up',
      icon: '◆',
      products: [
        { title: '60 点券', en: '60 点券', pricePreset: 'cny6', note: '安卓快充 / Android Fast Top-Up' },
        { title: '180 点券', en: '180 点券', pricePreset: 'cny18', note: '安卓快充 / Android Fast Top-Up' },
        { title: '300 点券', en: '300 点券', pricePreset: 'cny30', note: '安卓快充 / Android Fast Top-Up' },
        { title: '680 点券', en: '680 点券', pricePreset: 'cny68', note: '安卓快充 / Android Fast Top-Up' },
        { title: '1180 点券', en: '1180 点券', pricePreset: 'cny118', note: '安卓快充 / Android Fast Top-Up' },
        { title: '1980 点券', en: '1980 点券', pricePreset: 'cny198', note: '安卓快充 / Android Fast Top-Up' },
        { title: '3480 点券', en: '3480 点券', pricePreset: 'cny348', note: '安卓快充 / Android Fast Top-Up' },
        { title: '6480 点券', en: '6480 点券', pricePreset: 'cny648', note: 'HOT 推荐 / Android Fast Top-Up' },
        { title: '8980 点券', en: '8980 点券', pricePreset: 'cny898', note: '安卓快充 / Android Fast Top-Up' },
        { title: '12980 点券', en: '12980 点券', pricePreset: 'cny1298', note: '安卓快充 / Android Fast Top-Up' }
      ]
    },
    
    {
      platform: 'shared',
      title: '双系统慢充',
      subtitle: 'Android / iOS Slow Top-Up',
      icon: '◆',
      products: [
        { title: '1000 点券', en: '1000 Tokens', price: 'RM 64.00', note: '双系统慢充，预计 30 分钟至 24 小时完成充值 / Slow Top-Up · 30 min – 24 h' },
        { title: '2000 点券', en: '2000 Tokens', price: 'RM 126.00', note: '双系统慢充，预计 30 分钟至 24 小时完成充值 / Slow Top-Up · 30 min – 24 h' }
      ]
    },
    {
      platform: 'shared',
      title: '皮肤预约',
      subtitle: 'Skin Preorders',
      promotionId: 'hok-cn-skin-preorder',
      icon: '◆',
      products: [
        { title: '王昭君 · 无双', en: 'Wang Zhaojun · Flawless', price: 'RM 250.00', note: '皮肤预约 / Skin Preorder' },
        { title: '瑶 · 珍品传说', en: 'Yao · Premium Legend', price: 'RM 128.00', note: '皮肤预约 / Skin Preorder' },
        { title: '六耳猕猴 · 传说', en: 'Six-Eared Macaque · Legend', price: 'RM 68.00', note: '皮肤预约 / Skin Preorder' }
      ]
    }
  ]
},
      
      {
  id: 'wangzhe-wanxiangqi',
  name: '王者万象棋',
  detailName: '腾讯 · 王者万象棋',
  description: '《王者荣耀》英雄策略对战新游',
  tag: '扫码充值',
  image: 'assets/images/games/wangzhe-wanxiangqi.jpg',
  detailArt: 'assets/images/games/wangzhe-wanxiangqi2.jpg',
  productSections: [
    {
      title: '点券',
      subtitle: 'Tokens',
      icon: '◆',
      products: [
        { title: '10 点券', en: '10 Tokens', pricePreset: 'cny1', note: '点券充值 / Token Top-Up' },
        { title: '60 点券', en: '60 Tokens', pricePreset: 'cny6', note: '点券充值 / Token Top-Up' },
        { title: '300 点券 + 额外 16', en: '300 Tokens + 16 Bonus', pricePreset: 'cny30', note: '开服充值回馈 / Launch Bonus' },
        { title: '680 点券 + 额外 38', en: '680 Tokens + 38 Bonus', pricePreset: 'cny68', note: '开服充值回馈 / Launch Bonus' },
        { title: '1280 点券 + 额外 78', en: '1280 Tokens + 78 Bonus', pricePreset: 'cny128', note: '开服充值回馈 / Launch Bonus' },
        { title: '1980 点券 + 额外 128', en: '1980 Tokens + 128 Bonus', pricePreset: 'cny198', note: '开服充值回馈 / Launch Bonus' },
        { title: '3280 点券 + 额外 216', en: '3280 Tokens + 216 Bonus', pricePreset: 'cny328', note: '开服充值回馈 / Launch Bonus' },
        { title: '6480 点券 + 额外 436', en: '6480 Tokens + 436 Bonus', pricePreset: 'cny648', note: 'HOT 推荐 / 开服充值回馈' }
      ]
    }
  ]
},

      {
  id: 'peace-elite',
  name: '和平精英',
  detailName: '双系统 · 和平精英',
  description: '中国·腾讯 和平精英',
  tag: '扫码充值',
  image: 'assets/images/games/和平精英.jpg',
  detailArt: 'assets/images/games/和平精英2.jpg',
  platformSelector: true,
  productSections: [
    {
      platform: 'ios',
      title: '苹果系统快充',
      subtitle: 'iOS Fast Top-Up',
      icon: '◆',
      products: [
        { title: '60 点券', en: '60 点券', pricePreset: 'cny6', note: '苹果快充 / iOS Fast Top-Up' },
        { title: '300 点券 赠送 16', en: '300 点券 + 16 赠送', pricePreset: 'cny30', note: '苹果快充 / iOS Fast Top-Up' },
        { title: '680 点券 赠送 38', en: '680 点券 + 38 赠送', pricePreset: 'cny68', note: '苹果快充 / iOS Fast Top-Up' },
        { title: '1280 点券 赠送 88', en: '1280 点券 + 88 赠送', pricePreset: 'cny128', note: '苹果快充 / iOS Fast Top-Up' },
        { title: '1980 点券 赠送 138', en: '1980 点券 + 138 赠送', pricePreset: 'cny198', note: 'HOT 推荐 / iOS Fast Top-Up' },
        { title: '3280 点券 赠送 268', en: '3280 点券 + 268 赠送', pricePreset: 'cny328', note: '苹果快充 / iOS Fast Top-Up' },
        { title: '6480 点券 赠送 568', en: '6480 点券 + 568 赠送', pricePreset: 'cny648', note: 'HOT 推荐 / iOS Fast Top-Up' },
        { title: '8980 点券 赠送 788', en: '8980 点券 + 788 赠送', pricePreset: 'cny898', note: '苹果快充 / iOS Fast Top-Up' },
        { title: '12980 点券 赠送 1138', en: '12980 点券 + 1138 赠送', pricePreset: 'cny1298', note: '苹果快充 / iOS Fast Top-Up' }
      ]
    },
    {
      platform: 'android',
      title: '安卓系统快充',
      subtitle: 'Android Fast Top-Up',
      icon: '◆',
      products: [
        { title: '60 点券', en: '60 点券', pricePreset: 'cny6', note: '安卓快充 / Android Fast Top-Up' },
        { title: '300 点券 赠送 16', en: '300 点券 + 16 赠送', pricePreset: 'cny30', note: '安卓快充 / Android Fast Top-Up' },
        { title: '680 点券 赠送 38', en: '680 点券 + 38 赠送', pricePreset: 'cny68', note: '安卓快充 / Android Fast Top-Up' },
        { title: '1280 点券 赠送 88', en: '1280 点券 + 88 赠送', pricePreset: 'cny128', note: '安卓快充 / Android Fast Top-Up' },
        { title: '1980 点券 赠送 138', en: '1980 点券 + 138 赠送', pricePreset: 'cny198', note: 'HOT 推荐 / Android Fast Top-Up' },
        { title: '3280 点券 赠送 268', en: '3280 点券 + 268 赠送', pricePreset: 'cny328', note: '安卓快充 / Android Fast Top-Up' },
        { title: '6480 点券 赠送 568', en: '6480 点券 + 568 赠送', pricePreset: 'cny648', note: 'HOT 推荐 / Android Fast Top-Up' },
        { title: '8980 点券 赠送 788', en: '8980 点券 + 788 赠送', pricePreset: 'cny898', note: '安卓快充 / Android Fast Top-Up' },
        { title: '12980 点券 赠送 1138', en: '12980 点券 + 1138 赠送', pricePreset: 'cny1298', note: '安卓快充 / Android Fast Top-Up' }
      ]
    },
    {
      platform: 'shared',
      title: '双系统慢充',
      subtitle: 'Android / iOS Slow Top-Up',
      icon: '◆',
      products: [
        { title: '1000 点券', en: '1000 Tokens', price: 'RM 64.00', note: '双系统慢充，预计 30 分钟至 24 小时完成充值 / Slow Top-Up · 30 min – 24 h' },
        { title: '2000 点券', en: '2000 Tokens', price: 'RM 126.00', note: '双系统慢充，预计 30 分钟至 24 小时完成充值 / Slow Top-Up · 30 min – 24 h' }
      ]
    },
    {
      platform: 'shared',
      title: '特权精英卡',
      subtitle: 'Elite Privilege Card',
      icon: '◆',
      products: [
        { title: '特权精英卡', en: '特权精英卡 18元', pricePreset: 'cny18', note: '特权精英卡 / Elite Privilege Card' }
      ]
    }
  ]
},

{
  id: 'huoying-renzhe',
  name: '火影忍者手游',
  detailName: '双系统 · 火影忍者手游',
  description: '中国·腾讯 火影忍者手游',
  tag: '扫码充值',
  image: 'assets/images/games/火影.jpg',
  detailArt: 'assets/images/games/火影2.jpg',
  productSections: [
    {
      title: '金币',
      subtitle: '金币',
      icon: '◆',
      products: [
        { title: '60 金币', en: '60 金币', pricePreset: 'cny6', note: '金币充值 / Jinbi Chongzhi' },
        { title: '180 金币', en: '180 金币', pricePreset: 'cny18', note: '金币充值 / Jinbi Chongzhi' },
        { title: '250 金币', en: '250 金币', pricePreset: 'cny25', note: '金币充值 / Jinbi Chongzhi' },
        { title: '500 金币', en: '500 金币', pricePreset: 'cny50', note: '金币充值 / Jinbi Chongzhi' },
        { title: '980 金币', en: '980 金币', pricePreset: 'cny98', note: '金币充值 / Jinbi Chongzhi' },
        { title: '1680 金币', en: '1680 金币', pricePreset: 'cny168', note: '金币充值 / Jinbi Chongzhi' },
        { title: '3280 金币', en: '3280 金币', pricePreset: 'cny328', note: '金币充值 / Jinbi Chongzhi' },
        { title: '6480 金币', en: '6480 金币', pricePreset: 'cny648', note: 'HOT 推荐 / Jinbi Chongzhi' }
      ]
    },
    {
      title: '点券',
      subtitle: '点券',
      icon: '◆',
      products: [
        { title: '60 点券', en: '60 点券', pricePreset: 'cny6', note: '点券充值 / Dianquan Chongzhi' },
        { title: '500 点券', en: '500 点券', pricePreset: 'cny50', note: '点券充值 / Dianquan Chongzhi' },
        { title: '980 点券', en: '980 点券', pricePreset: 'cny98', note: '点券充值 / Dianquan Chongzhi' },
        { title: '1980 点券', en: '1980 点券', pricePreset: 'cny198', note: '点券充值 / Dianquan Chongzhi' },
        { title: '6480 点券', en: '6480 点券', pricePreset: 'cny648', note: 'HOT 推荐 / Dianquan Chongzhi' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Others Items',
      icon: '◆',
      products: [
        { title: '豪华忍法帖', en: '豪华忍法帖 25元', pricePreset: 'cny25', note: 'HOT 推荐 / Haohua Renfatie' },
        { title: '传说忍法帖', en: '传说忍法帖 198元', pricePreset: 'cny198', note: '推荐 / Chuanshuo Renfatie' }
      ]
    }
  ]
},
{
  id: 'jin-chan-chan',
  name: '金铲铲之战',
  detailName: '双系统 · 金铲铲',
  description: '中国·腾讯 金铲铲之战',
  tag: '扫码充值',
  image: 'assets/images/games/金铲铲.jpg',
  detailArt: 'assets/images/games/金铲铲2.jpg',
  productSections: [
    {
      title: '点券',
      subtitle: '点券',
      icon: '◆',
      products: [
        { title: '3000 + 108 点券', en: '3000 + 108 点券', pricePreset: 'cny30', note: '赠送 108 / Dianquan Chongzhi' },
        { title: '6800 + 288 点券', en: '6800 + 288 点券', pricePreset: 'cny68', note: '赠送 288 / Dianquan Chongzhi' },
        { title: '12800 + 588 点券', en: '12800 + 588 点券', pricePreset: 'cny128', note: '赠送 588 / Dianquan Chongzhi' },
        { title: '19800 + 1088 点券', en: '19800 + 1088 点券', pricePreset: 'cny198', note: '赠送 1088 / Dianquan Chongzhi' },
        { title: '32800 + 1788 点券', en: '32800 + 1788 点券', pricePreset: 'cny328', note: '赠送 1788 / Dianquan Chongzhi' },
        { title: '64800 + 3588 点券', en: '64800 + 3588 点券', pricePreset: 'cny648', note: 'HOT 推荐 / 赠送 3588' },
        { title: '89800 + 4973 点券', en: '89800 + 4973 点券', pricePreset: 'cny898', note: '赠送 4973 / Dianquan Chongzhi' },
        { title: '129800 + 7190 点券', en: '129800 + 7190 点券', pricePreset: 'cny1298', note: 'HOT 推荐 / 赠送 7190' },
        { title: '199800 + 11068 点券', en: '199800 + 11068 点券', pricePreset: 'cny1998', note: '赠送 11068 / Dianquan Chongzhi' }
      ]
    }
  ]
},
{
  id: 'luoke-wangguo',
  name: '洛克王国',
  detailName: '双系统 ·洛克王国',
  description: '中国·腾讯 洛克王国',
  tag: '扫码充值',
  image: 'assets/images/games/洛克王国.jpg',
  detailArt: 'assets/images/games/洛克王国2.jpg',
  productSections: [
    {
      title: '洛克钻',
      subtitle: '洛克钻',
      icon: '◆',
      products: [
        { title: '100 洛克钻', en: '100 洛克钻', pricePreset: 'cny10', note: '洛克钻充值 / Luokezuan Chongzhi' },
        { title: '300 洛克钻', en: '300 洛克钻', pricePreset: 'cny30', note: '洛克钻充值 / Luokezuan Chongzhi' },
        { title: '688 洛克钻', en: '688 洛克钻', pricePreset: 'cny68', note: '洛克钻充值 / Luokezuan Chongzhi' },
        { title: '1200 洛克钻', en: '1200 洛克钻', pricePreset: 'cny118', note: '洛克钻充值 / Luokezuan Chongzhi' },
        { title: '2060 洛克钻', en: '2060 洛克钻', pricePreset: 'cny198', note: '洛克钻充值 / Luokezuan Chongzhi' },
        { title: '3725 洛克钻', en: '3725 洛克钻', price: 'RM 219.00', note: '洛克钻充值 / Luokezuan Chongzhi' },
        { title: '7128 洛克钻', en: '7128 洛克钻', pricePreset: 'cny648', note: '推荐 / Luokezuan Chongzhi' },
        { title: '11000 洛克钻', en: '11000 洛克钻', price: 'RM 598.00', note: 'HOT 推荐 / Luokezuan Chongzhi' }
      ]
    }
  ]
},
{
  id: 'delta-force-cn',
  name: '三角洲行动',
  detailName: '双系统 · 三角洲',
  description: '中国·腾讯 三角洲行动',
  tag: '扫码充值',
  image: 'assets/images/games/三角洲.jpg',
  detailArt: 'assets/images/games/三角洲2.jpg',
  productSections: [
    {
      title: '三角币',
      subtitle: '三角币',
      icon: '◆',
      products: [
        { title: '60 三角币', en: '60 三角币', pricePreset: 'cny6', note: '三角币充值 / Sanjiaobi Chongzhi' },
        { title: '300 三角币 赠送 20', en: '300 三角币 + 20 Bonus', pricePreset: 'cny30', note: '赠送 20 / Sanjiaobi Chongzhi' },
        { title: '680 三角币 赠送 70', en: '680 三角币 + 70 Bonus', pricePreset: 'cny68', note: '赠送 70 / Sanjiaobi Chongzhi' },
        { title: '1280 三角币 赠送 200', en: '1280 三角币 + 200 Bonus', pricePreset: 'cny128', note: '赠送 200 / Sanjiaobi Chongzhi' },
        { title: '3280 三角币 赠送 670', en: '3280 三角币 + 670 Bonus', pricePreset: 'cny328', note: '赠送 670 / Sanjiaobi Chongzhi' },
        { title: '6480 三角币 赠送 1620', en: '6480 三角币 + 1620 Bonus', pricePreset: 'cny648', note: 'HOT 推荐 / 赠送 1620' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Others Items',
      icon: '◆',
      products: [
        { title: '小黑卡', en: '小黑卡', price: 'RM 68.00', note: '小黑卡 / Xiaohei Ka' },
        { title: '悦享卡', en: '悦享卡', price: 'RM 68.00', note: '悦享卡 / Yuexiang Ka' },
        { title: '黑曜卡【普通】', en: '黑曜卡【普通】', price: 'RM 937.50', note: '黑曜卡普通 / Heiyao Ka Putong' },
        { title: '黑曜卡【豪华】', en: '黑曜卡【豪华】', price: 'RM 1875.00', note: '黑曜卡豪华 / Heiyao Ka Haohua' }
      ]
    }
  ]
},
{
  id: 'wangzhe-rongyao-shijie',
  name: '王者荣耀世界',
  detailName: '双系统 · 王者荣耀世界',
  description: '中国·腾讯 王者荣耀世界',
  tag: '扫码充值',
  image: 'assets/images/games/王者荣耀世界.jpg',
  detailArt: 'assets/images/games/王者荣耀世界2.jpg',
  productSections: [
    {
      title: '璇晶',
      subtitle: 'Xuanjing',
      icon: '◆',
      products: [
        { title: '60 璇晶', en: '60 Xuanjing', pricePreset: 'cny6', note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '180 璇晶', en: '180 Xuanjing', pricePreset: 'cny18', officialJingpoBonus: 10, note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '300 璇晶', en: '300 Xuanjing', pricePreset: 'cny30', officialJingpoBonus: 16, note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '680 璇晶', en: '680 Xuanjing', pricePreset: 'cny68', officialJingpoBonus: 38, note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '980 璇晶', en: '980 Xuanjing', pricePreset: 'cny98', officialJingpoBonus: 58, note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '1980 璇晶', en: '1980 Xuanjing', pricePreset: 'cny198', officialJingpoBonus: 128, note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '3280 璇晶', en: '3280 Xuanjing', pricePreset: 'cny328', officialJingpoBonus: 258, note: '璇晶充值 / Xuanjing Top-Up' },
        { title: '6480 璇晶', en: '6480 Xuanjing', pricePreset: 'cny648', officialJingpoBonus: 518, note: '璇晶充值 / Xuanjing Top-Up' }
      ]
    }
  ]
},
{
  id: 'wuwei-qiyue',
  name: '无畏契约手游',
  detailName: '双系统 · 无畏契约手游',
  description: '中国·腾讯 无畏契约手游',
  tag: '扫码充值',
  image: 'assets/images/games/无畏契约.jpg',
  detailArt: 'assets/images/games/无畏契约2.jpg',
  productSections: [
    {
      title: '点券',
      subtitle: '点券',
      icon: '◆',
      products: [
        { title: '60 点券', en: '60 点券', pricePreset: 'cny6', note: '点券充值 / Dianquan Chongzhi' },
        { title: '100 点券', en: '100 点券', pricePreset: 'cny10', note: '点券充值 / Dianquan Chongzhi' },
        { title: '300 + 8 点券', en: '300 + 8 点券', pricePreset: 'cny30', note: '赠送 8 / Dianquan Chongzhi' },
        { title: '680 + 20 点券', en: '680 + 20 点券', pricePreset: 'cny68', note: '赠送 20 / Dianquan Chongzhi' },
        { title: '1280 + 38 点券', en: '1280 + 38 点券', pricePreset: 'cny128', note: '赠送 38 / Dianquan Chongzhi' },
        { title: '1980 + 80 点券', en: '1980 + 80 点券', pricePreset: 'cny198', note: '赠送 80 / Dianquan Chongzhi' },
        { title: '3280 + 238 点券', en: '3280 + 238 点券', pricePreset: 'cny328', note: '赠送 238 / Dianquan Chongzhi' },
        { title: '6480 + 738 点券', en: '6480 + 738 点券', pricePreset: 'cny648', note: 'HOT 推荐 / 赠送 738' }
      ]
    },
    {
      title: '其他商品',
      subtitle: 'Others Items',
      icon: '◆',
      products: [
        { title: '无畏先行卡', en: '无畏先行卡', pricePreset: 'cny18', note: '无畏先行卡 / Wuwei Xianxing Ka' }
      ]
    }
  ]
},
{
  id: 'yuanmeng-zhixing',
  name: '元梦之星',
  detailName: '双系统 · 元梦之星',
  description: '中国·腾讯 元梦之星',
  tag: '扫码充值',
  image: 'assets/images/games/元梦之星.jpg',
  detailArt: 'assets/images/games/元梦之星2.jpg',
  productSections: [
    {
      title: '星钻',
      subtitle: '星钻',
      icon: '◆',
      products: [
        { title: '60 星钻', en: '60 Star Diamonds', pricePreset: 'cny6', note: '星钻充值 / Xingzuan Chongzhi' },
        { title: '300 星钻 赠送 22', en: '300 Star Diamonds + 22 Bonus', pricePreset: 'cny30', note: '含赠送 / Xingzuan Chongzhi' },
        { title: '680 星钻 赠送 55', en: '680 Star Diamonds + 55 Bonus', pricePreset: 'cny68', note: '含赠送 / Xingzuan Chongzhi' },
        { title: '1180 星钻 赠送 105', en: '1180 Star Diamonds + 105 Bonus', pricePreset: 'cny118', note: '含赠送 / Xingzuan Chongzhi' },
        { title: '1980 星钻 赠送 180', en: '1980 Star Diamonds + 180 Bonus', pricePreset: 'cny198', note: '含赠送 / Xingzuan Chongzhi' },
        { title: '3480 星钻 赠送 328', en: '3480 Star Diamonds + 328 Bonus', pricePreset: 'cny348', note: '含赠送 / Xingzuan Chongzhi' },
        { title: '6480 星钻 赠送 700', en: '6480 Star Diamonds + 700 Bonus', pricePreset: 'cny648', note: 'HOT 推荐 / Xingzuan Chongzhi' }
      ]
    }
  ]
}






    ]
  },
  live: {
    title: '直播充值',
    subtitle: '抖音、虎牙、斗鱼与快手直播平台充值。',
    page: 'index.html',
    games: [
      {
        id: 'douyin-live',
        name: '抖音',
        detailName: '抖音',
        description: 'Douyin Live Top-Up',
        tag: '直播充值',
        topupFormType: 'live',
        image: 'assets/images/games/douyin-live-v3.png',
        detailArt: 'assets/images/games/douyin-live-detail-v3.png',
        keywords: ['抖音币', '抖币', 'Douyin Coins', 'TikTok China'],
        productSections: [
          {
            title: '抖音币',
            subtitle: 'Douyin Coins',
            icon: '◆',
            products: [
              { title: '100 抖音币', en: '100 Douyin Coins', pricePreset: 'liveCny10', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '300 抖音币', en: '300 Douyin Coins', pricePreset: 'liveCny30', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '500 抖音币', en: '500 Douyin Coins', pricePreset: 'liveCny50', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '1000 抖音币', en: '1,000 Douyin Coins', pricePreset: 'liveCny100', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '2000 抖音币', en: '2,000 Douyin Coins', pricePreset: 'liveCny200', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '5000 抖音币', en: '5,000 Douyin Coins', pricePreset: 'liveCny500', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '10000 抖音币', en: '10,000 Douyin Coins', pricePreset: 'liveCny1000', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '20000 抖音币', en: '20,000 Douyin Coins', pricePreset: 'liveCny2000', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '50000 抖音币', en: '50,000 Douyin Coins', pricePreset: 'liveCny5000', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '100000 抖音币', en: '100,000 Douyin Coins', pricePreset: 'liveCny10000', note: '抖音币充值 / Douyin Coins Top-Up' },
              { title: '自定义人民币数额', en: 'Custom RMB Amount', price: '联系客服报价', status: 'inquiry', customAmount: true, coinRate: 10, coinNameZh: '抖音币', coinNameEn: 'Douyin Coins', note: '输入金额后询价 / Enter an amount for a quote' }
            ]
          }
        ]
      },
      {
        id: 'huya-live',
        name: '虎牙',
        detailName: '虎牙',
        description: 'Huya Live Top-Up',
        tag: '直播充值',
        topupFormType: 'live',
        image: 'assets/images/games/huya-live-v3.png',
        detailArt: 'assets/images/games/huya-live-detail-v3.png',
        keywords: ['虎牙币', 'Huya Coins', 'Huya Live'],
        productSections: [
          {
            title: '虎牙币',
            subtitle: 'Huya Coins',
            icon: '◆',
            products: [
              { title: '10 虎牙币', en: '10 Huya Coins', pricePreset: 'liveCny10', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '30 虎牙币', en: '30 Huya Coins', pricePreset: 'liveCny30', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '50 虎牙币', en: '50 Huya Coins', pricePreset: 'liveCny50', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '100 虎牙币', en: '100 Huya Coins', pricePreset: 'liveCny100', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '200 虎牙币', en: '200 Huya Coins', pricePreset: 'liveCny200', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '500 虎牙币', en: '500 Huya Coins', pricePreset: 'liveCny500', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '1000 虎牙币', en: '1,000 Huya Coins', pricePreset: 'liveCny1000', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '2000 虎牙币', en: '2,000 Huya Coins', pricePreset: 'liveCny2000', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '5000 虎牙币', en: '5,000 Huya Coins', pricePreset: 'liveCny5000', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '10000 虎牙币', en: '10,000 Huya Coins', pricePreset: 'liveCny10000', note: '虎牙币充值 / Huya Coins Top-Up' },
              { title: '自定义人民币数额', en: 'Custom RMB Amount', price: '联系客服报价', status: 'inquiry', customAmount: true, coinRate: 1, coinNameZh: '虎牙币', coinNameEn: 'Huya Coins', note: '输入金额后询价 / Enter an amount for a quote' }
            ]
          }
        ]
      },
      {
        id: 'douyu-live',
        name: '斗鱼',
        detailName: '斗鱼',
        description: 'Douyu Live Top-Up',
        tag: '直播充值',
        topupFormType: 'live',
        image: 'assets/images/games/douyu-live-v3.png',
        detailArt: 'assets/images/games/douyu-live-detail-v3.png',
        keywords: ['鱼翅', 'Douyu Yuchi', 'Douyu Live'],
        productSections: [
          {
            title: '鱼翅',
            subtitle: 'Yuchi',
            icon: '◆',
            products: [
              { title: '10 鱼翅', en: '10 Yuchi', pricePreset: 'liveCny10', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '30 鱼翅', en: '30 Yuchi', pricePreset: 'liveCny30', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '50 鱼翅', en: '50 Yuchi', pricePreset: 'liveCny50', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '100 鱼翅', en: '100 Yuchi', pricePreset: 'liveCny100', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '200 鱼翅', en: '200 Yuchi', pricePreset: 'liveCny200', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '500 鱼翅', en: '500 Yuchi', pricePreset: 'liveCny500', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '1000 鱼翅', en: '1,000 Yuchi', pricePreset: 'liveCny1000', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '2000 鱼翅', en: '2,000 Yuchi', pricePreset: 'liveCny2000', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '5000 鱼翅', en: '5,000 Yuchi', pricePreset: 'liveCny5000', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '10000 鱼翅', en: '10,000 Yuchi', pricePreset: 'liveCny10000', note: '鱼翅充值 / Douyu Yuchi Top-Up' },
              { title: '自定义人民币数额', en: 'Custom RMB Amount', price: '联系客服报价', status: 'inquiry', customAmount: true, coinRate: 1, coinNameZh: '鱼翅', coinNameEn: 'Yuchi', note: '输入金额后询价 / Enter an amount for a quote' }
            ]
          }
        ]
      },
      {
        id: 'kuaishou-live',
        name: '快手',
        detailName: '快手',
        description: 'Kuaishou Live Top-Up',
        tag: '直播充值',
        topupFormType: 'live',
        image: 'assets/images/games/kuaishou-live-v3.png',
        detailArt: 'assets/images/games/kuaishou-live-detail-v3.png',
        keywords: ['快币', 'Kuaishou Coins', 'Kuaishou Live'],
        productSections: [
          {
            title: '快币',
            subtitle: 'Kuaishou Coins',
            icon: '◆',
            products: [
              { title: '100 快币', en: '100 Kuaishou Coins', pricePreset: 'liveCny10', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '300 快币', en: '300 Kuaishou Coins', pricePreset: 'liveCny30', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '500 快币', en: '500 Kuaishou Coins', pricePreset: 'liveCny50', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '1000 快币', en: '1,000 Kuaishou Coins', pricePreset: 'liveCny100', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '2000 快币', en: '2,000 Kuaishou Coins', pricePreset: 'liveCny200', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '5000 快币', en: '5,000 Kuaishou Coins', pricePreset: 'liveCny500', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '10000 快币', en: '10,000 Kuaishou Coins', pricePreset: 'liveCny1000', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '20000 = 20,000 快币', en: '20,000 Kuaishou Coins', pricePreset: 'liveCny2000', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '50000 = 50,000 快币', en: '50,000 Kuaishou Coins', pricePreset: 'liveCny5000', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '100000 快币', en: '100,000 Kuaishou Coins', pricePreset: 'liveCny10000', note: '快币充值 / Kuaishou Coins Top-Up' },
              { title: '自定义人民币数额', en: 'Custom RMB Amount', price: '联系客服报价', status: 'inquiry', customAmount: true, coinRate: 10, coinNameZh: '快币', coinNameEn: 'Kuaishou Coins', note: '输入金额后询价 / Enter an amount for a quote' }
            ]
          }
        ]
      }
    ]
  },
  wallet: {
    title: '人民币充值',
    subtitle: '微信与支付宝人民币充值，输入金额后自动套用阶梯汇率。',
    page: 'index.html',
    games: [
      {
        id: 'wechat-rmb-topup',
        name: '微信充值',
        detailName: '微信人民币充值',
        description: 'WeChat RMB Top-Up',
        tag: '人民币充值',
        topupFormType: 'wallet',
        image: 'assets/images/games/wechat-rmb-topup-v1.png',
        detailArt: 'assets/images/games/wechat-rmb-topup-v1.png',
        keywords: ['微信充值', '微信人民币', '微信钱包', 'WeChat Pay', 'WeChat RMB Top-Up', '人民币充值'],
        productSections: [
          {
            title: '自定义人民币金额',
            subtitle: 'Custom RMB Amount',
            icon: '◆',
            products: [
              {
                title: '输入人民币金额',
                en: 'Enter RMB Amount',
                price: '自动计算',
                tieredExchangeAmount: true,
                exchangeTiers: walletExchangeTiers,
                note: '阶梯汇率自动计算 / Automatic tiered rate'
              }
            ]
          }
        ]
      },
      {
        id: 'alipay-rmb-topup',
        name: '支付宝充值',
        detailName: '支付宝人民币充值',
        description: 'Alipay RMB Top-Up',
        tag: '人民币充值',
        topupFormType: 'wallet',
        image: 'assets/images/games/alipay-rmb-topup-v1.png',
        detailArt: 'assets/images/games/alipay-rmb-topup-v1.png',
        keywords: ['支付宝充值', '支付宝人民币', '支付宝余额', 'Alipay', 'Alipay RMB Top-Up', '人民币充值'],
        productSections: [
          {
            title: '自定义人民币金额',
            subtitle: 'Custom RMB Amount',
            icon: '◆',
            products: [
              {
                title: '输入人民币金额',
                en: 'Enter RMB Amount',
                price: '自动计算',
                tieredExchangeAmount: true,
                exchangeTiers: walletExchangeTiers,
                note: '阶梯汇率自动计算 / Automatic tiered rate'
              }
            ]
          }
        ]
      }
    ]
  },
  cards: {
    title: '点数 / 点卡',
    subtitle: 'Brilliant Gaming 精选点数、点卡与账号相关服务。',
    page: 'index.html',
    games: [

      {
  id: 'razer-gold-top-up-pin',
  name: 'Razer Gold 点卡',
  detailName: 'Razer Gold 点卡',
  description: 'Razer Gold Top-Up PIN',
  tag: '点数/点卡',
  image: 'assets/images/games/razer-gold.jpg',
  detailArt: 'assets/images/games/razer-gold2.jpg',
  productSections: [
    {
      title: 'Razer Gold Top-Up PIN',
      subtitle: 'Direct Top-Up PIN',
      icon: '◆',
      products: [
        { title: 'RM 3 Razer Gold PIN', en: 'Direct Top-Up PIN - 3', price: 'RM 3.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 5 Razer Gold PIN', en: 'Direct Top-Up PIN - 5', price: 'RM 5.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 7 Razer Gold PIN', en: 'Direct Top-Up PIN - 7', price: 'RM 7.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 10 Razer Gold PIN', en: 'Direct Top-Up PIN - 10', price: 'RM 10.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 20 Razer Gold PIN', en: 'Direct Top-Up PIN - 20', price: 'RM 20.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 30 Razer Gold PIN', en: 'Direct Top-Up PIN - 30', price: 'RM 30.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 40 Razer Gold PIN', en: 'Direct Top-Up PIN - 40', price: 'RM 40.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 50 Razer Gold PIN', en: 'Direct Top-Up PIN - 50', price: 'RM 50.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 100 Razer Gold PIN', en: 'Direct Top-Up PIN - 100', price: 'RM 100.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 200 Razer Gold PIN', en: 'Direct Top-Up PIN - 200', price: 'RM 200.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 300 Razer Gold PIN', en: 'Direct Top-Up PIN - 300', price: 'RM 300.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 500 Razer Gold PIN', en: 'Direct Top-Up PIN - 500', price: 'RM 500.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 1000 Razer Gold PIN', en: 'Direct Top-Up PIN - 1000', price: 'RM 1000.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 2000 Razer Gold PIN', en: 'Direct Top-Up PIN - 2000', price: 'RM 2000.00', note: 'Razer Gold Top-Up PIN' },
        { title: 'RM 3000 Razer Gold PIN', en: 'Direct Top-Up PIN - 3000', price: 'RM 3000.00', note: 'Razer Gold Top-Up PIN' }
      ]
    }
  ]
},

      {
        id: 'china-apple-gift-card',
        name: '苹果卡',
        detailName: '中国苹果卡',
        description: 'Apple Gift Card',
        tag: '点数/点卡',
        image: 'assets/images/games/china-apple-gift-card-16x9.png',
        detailArt: 'assets/images/games/pgk2.jpg',
        keywords: ['苹果卡', 'Apple Gift Card', 'China Apple Gift Card', '中国 Apple Card', '点数', '点卡'],
        productSections: [
          {
            id: '1-苹果卡充值',
            title: '中国苹果卡',
            subtitle: 'China Apple Gift Card',
            icon: '◆',
            products: [
              { title: '6 元 苹果卡', en: '6 RMB Apple Card', price: formatRmbTopupPrice(6), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '10 元 苹果卡', en: '10 RMB Apple Card', price: formatRmbTopupPrice(10), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '30 元 苹果卡', en: '30 RMB Apple Card', price: formatRmbTopupPrice(30), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '50 元 苹果卡', en: '50 RMB Apple Card', price: formatRmbTopupPrice(50), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '68 元 苹果卡', en: '68 RMB Apple Card', price: formatRmbTopupPrice(68), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '100 元 苹果卡', en: '100 RMB Apple Card', price: formatRmbTopupPrice(100), note: 'HOT 推荐 / Apple Card Top Up' },
              { title: '200 元 苹果卡', en: '200 RMB Apple Card', price: formatRmbTopupPrice(200), note: 'HOT 推荐 / Apple Card Top Up' },
              { title: '330 元 苹果卡', en: '330 RMB Apple Card', price: formatRmbTopupPrice(330), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '350 元 苹果卡', en: '350 RMB Apple Card', price: formatRmbTopupPrice(350), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '500 元 苹果卡', en: '500 RMB Apple Card', price: formatRmbTopupPrice(500), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '648 元 苹果卡', en: '648 RMB Apple Card', price: formatRmbTopupPrice(648), note: 'HOT 推荐 / Apple Card Top Up' },
              { title: '900 元 苹果卡', en: '900 RMB Apple Card', price: formatRmbTopupPrice(900), note: '苹果卡充值 / Apple Card Top Up' },
              { title: '1000 元 苹果卡', en: '1000 RMB Apple Card', price: formatRmbTopupPrice(1000), note: 'HOT 推荐 / Apple Card Top Up' },
              { title: '1300 元 苹果卡', en: '1300 RMB Apple Card', price: formatRmbTopupPrice(1300), note: '苹果卡充值 / Apple Card Top Up' }
            ]
          },
          {
            title: '其他服务',
            subtitle: 'Other Service',
            icon: '◆',
            products: [
              { title: '中国区 Apple ID（已实名）', en: 'China Region Apple ID (Verified)', price: 'RM 20.00', note: '其他服务 / Other Service' }
            ]
          }
        ]
      }
    ]
  }
};

const tencentIdentityVerificationSection = {
  id: 'identity-verification',
  title: '实名认证',
  subtitle: 'Identity Verification',
  platform: 'shared',
  icon: '◆',
  products: [
    { title: '健康系统', en: 'Health System', price: 'RM 10.00', note: '健康系统 / Health System' },
    { title: '首次人脸识别', en: 'First-time Facial Verification', price: 'RM 60.00', note: '首次人脸识别 / First-time Facial Verification' },
    { title: '人脸识别', en: 'Facial Verification', price: 'RM 80.00–150.00', status: 'inquiry', note: '联系客服核对 / Contact customer service to confirm' }
  ]
};

for (const game of categories.cn.games) {
  game.productSections.push(tencentIdentityVerificationSection);
}

// 保留各平台到账比例；自定义金额与固定档位使用同一套直播汇率。
for (const game of Object.values(categories).flatMap((category) => category.games)) {
  if (!['douyin-live', 'huya-live', 'douyu-live', 'kuaishou-live'].includes(game.id)) continue;
  for (const product of game.productSections.flatMap((section) => section.products)) {
    if (!product.customAmount) continue;
    product.tieredExchangeAmount = true;
    product.exchangeTiers = walletExchangeTiers;
    product.price = '自动计算';
    product.status = 'active';
    product.note = '阶梯汇率自动计算 / Automatic tiered rate';
  }
}

// Petit Planet follows Genshin's storefront prices, not its bonus quantities.
{
  const [currency, extras] = categories.intl.games.find(({ id }) => id === 'genshin').productSections;
  const passNames = [
    ['星球培育通行证', 'Planet Nurturing Pass', '30 天月卡 / 30-Day Pass'],
    ['同伴通行证', 'Companion Pass', '通行证 / Pass'],
    ['高级同伴通行证', 'Wonder Companion Pass', '高级通行证 / Premium Pass']
  ];
  categories.intl.games.push({
    id: 'petit-planet',
    name: '星布谷地',
    detailName: '国际服 · 星布谷地',
    description: 'Petit Planet',
    tag: 'Login Top Up',
    image: 'assets/images/games/petit-planet.png',
    detailArt: 'assets/images/games/petit-planet.png',
    productSections: [
      {
        title: '星果',
        subtitle: 'Starberry',
        icon: '◆',
        products: [
          ...[60, 300, 980, 1980, 3280, 6480].map((amount, index) => ({
            title: `${amount} 星果`,
            en: `Starberry ×${amount}`,
            price: currency.products[index].price,
            note: '星果 / Starberry'
          })),
          { title: '60 - 6480 一条龙', en: 'Starberry Full Bundle 60 - 6480', price: currency.products[6].price, note: '六档各一份 / One of each pack' }
        ]
      },
      {
        title: '其他商品',
        subtitle: 'Passes',
        icon: '◆',
        products: passNames.map(([title, en, note], index) => ({ title, en, note, price: extras.products[index].price }))
      }
    ]
  });
}

// Six standard UID currency packs plus the monthly pass.
const uidCurrencyGameIds = new Set(['genshin', 'honkai-star-rail', 'zenless-zone-zero', 'wuthering-waves', 'petit-planet']);
// Official MYR prices for Genshin and ZZZ; the user confirmed HSR and WuWa
// should use the same prices as ZZZ.
const zenlessUidPrices = ['RM 4.90', 'RM 19.90', 'RM 59.90', 'RM 129.90', 'RM 199.90', 'RM 399.90'];
const genshinUidPrices = ['RM 3.90', ...zenlessUidPrices.slice(1)];
const officialUidCurrencyPrices = {
  genshin: genshinUidPrices,
  'petit-planet': genshinUidPrices,
  'honkai-star-rail': zenlessUidPrices,
  'zenless-zone-zero': zenlessUidPrices,
  'wuthering-waves': zenlessUidPrices
};
const uidMonthlyPassTitles = {
  'petit-planet': '星球培育通行证',
  genshin: '空月祝福',
  'honkai-star-rail': '列车补给凭证',
  'zenless-zone-zero': '绳网会员',
  'wuthering-waves': '月相观测卡'
};
for (const game of categories.intl.games.filter(({ id }) => uidCurrencyGameIds.has(id))) {
  const section = game.productSections[0];
  const currencyTitle = section.title;
  const currencyEn = ({
    'petit-planet': 'Starberry',
    genshin: 'Genesis Crystals',
    'honkai-star-rail': 'Oneiric Shards',
    'zenless-zone-zero': 'Monochrome',
    'wuthering-waves': 'Lunite'
  })[game.id];
  section.id ||= `1-${currencyTitle}`;
  section.title = `${currencyTitle}·登入充值`;
  section.subtitle = `${currencyEn} · Login Top-Up`;
  // Keep existing cart section keys stable for other products.
  game.productSections.slice(1).forEach((existing, index) => {
    existing.id ||= `${index + 2}-${existing.title}`;
  });
  const prices = officialUidCurrencyPrices[game.id];
  if (prices) {
    const monthlyPass = game.productSections.flatMap(({ products }) => products)
      .find(({ title }) => title === uidMonthlyPassTitles[game.id]);
    game.productSections.splice(1, 0, {
      id: 'uid-currency',
      title: `${currencyTitle}·UID充值`,
      subtitle: `${currencyEn} · UID Top-Up`,
      icon: section.icon,
      products: [
        ...section.products.slice(0, prices.length).map((product, index) => ({
          ...product,
          price: prices[index]
        })),
        { ...monthlyPass, price: 'RM 19.90' }
      ]
    });
  }
}

const homeFeaturedIds = [
  'genshin',
  'honkai-star-rail',
  'zenless-zone-zero',
  'wuthering-waves',
  'pokemon-tcg-pocket',
  'honor-of-kings-global',
  'honor-of-kings-cn',
  'peace-elite',
  'pubg-mobile',
  'garena-codm',
  'garena-delta-force',
  'mobile-legends'
];

  globalThis.BGE_CATALOG_DATA = {
    pricePresets,
    categories,
    homeFeaturedIds
  };
})();
