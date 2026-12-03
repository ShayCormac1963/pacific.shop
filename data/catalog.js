// Pacific Rim (环太平洋直采) — 所罗门群岛供应链与集单展示目录数据
// 汇率与联系号均为演示可配置项，正式上线前可随时在此替换真实公司数据

window.PR_CATALOG = {
  brand: {
    nameEn: "PACIFIC RIM",
    nameZh: "环太平洋直采",
    routeEn: "China Direct → Honiara Port (LCL)",
    routeZh: "中国源头仓 → 霍尼亚拉港（海运拼箱）"
  },
  rates: {
    USD: 1,
    SBD: 8.15,
    RMB: 7.20
  },
  freightRatePerCbmUsd: 295,
  minFreightCbm: 0.2,
  contact: {
    // 演示占位号码，正式上线时替换为真实 WhatsApp / Messenger 账号
    whatsapp: "8613800000000",
    messengerUrl: "https://m.me/pacificrimdirect",
    demoNotice: true
  },
  categories: [
    { id: "solar", en: "Solar & Power", zh: "离网太阳能与电力" },
    { id: "hardware", en: "Hardware & Agro", zh: "五金建材与农渔" },
    { id: "apparel", en: "Island Apparel", zh: "大码礼拜与定制" },
    { id: "logistics", en: "China LCL & Sourcing", zh: "中国拼箱与代采" }
  ],
  products: [
    {
      id: "pr-sol-300",
      sku: "PR-SOL-300",
      cat: "solar",
      mode: "both",
      badge: "HOT",
      img: "assets/img/products/pr-sol-300.jpg",
      retailUsd: 42,
      wholesaleUsd: 26,
      moq: 10,
      cbm: 0.032,
      unit: { en: "set", zh: "套" },
      title: {
        en: "300W Die-Cast Solar Flood & Street Light Kit",
        zh: "300W 压铸铝工业级户外太阳能投光路灯"
      },
      shortDesc: {
        en: "Zero electricity bill. IP67 waterproof housing with high-efficiency monocrystalline panel & remote control.",
        zh: "彻底摆脱高额电费，IP67防台风暴雨机身，配单晶硅快充板与无线遥控。"
      },
      specs: {
        en: ["IP67 Heavy Rain & Salt Mist Proof", "12–14 hrs night runtime on single charge", "Die-cast aluminum + tempered glass", "10+ sets unlock factory pallet price"],
        zh: ["IP67 防暴雨防盐雾腐蚀", "单日充电可连续照明 12–14 小时", "加厚压铸铝外壳 + 钢化玻璃", "10 套起直接享中国工厂批发价"]
      }
    },
    {
      id: "pr-sol-fan",
      sku: "PR-SOL-FAN",
      cat: "solar",
      mode: "both",
      badge: "SOLAR",
      img: "assets/img/products/pr-sol-fan.jpg?v=6",
      retailUsd: 58,
      wholesaleUsd: 38,
      moq: 6,
      cbm: 0.055,
      unit: { en: "set", zh: "套" },
      title: {
        en: "16\" Rechargeable Solar Pedestal Fan + Panel",
        zh: "16寸交直流两用太阳能充电落地风扇"
      },
      shortDesc: {
        en: "Built for tropical nights and grid outages. Runs on solar panel or AC, includes USB phone charging port.",
        zh: "专为热带停电夜打造，支持光伏板/市电双充，自带手机USB应急输出口。"
      },
      specs: {
        en: ["Brushless quiet motor · 3 speeds", "8–12 hrs battery backup + LED night light", "Includes 20W solar panel & 5m cable", "Easy knock-down carton for LCL sea freight"],
        zh: ["静音无刷电机 · 3档风力调节", "内置大容量电池续航 8–12 小时", "标配 20W 太阳能板与 5 米延长线", "拆装紧凑纸箱包装，海运拼箱省体积"]
      }
    },
    {
      id: "pr-sol-kit",
      sku: "PR-SOL-KIT",
      cat: "solar",
      mode: "both",
      badge: "BEST",
      img: "assets/img/products/pr-sol-kit.jpg",
      retailUsd: 49,
      wholesaleUsd: 31,
      moq: 10,
      cbm: 0.028,
      unit: { en: "kit", zh: "套" },
      title: {
        en: "Home Off-Grid Solar Lighting System (4 Bulbs)",
        zh: "家用离网太阳能供电照明套件（一拖四灯泡）"
      },
      shortDesc: {
        en: "Lights up 4 rooms + charges phones & radios simultaneously. High demand across Honiara and outer provinces.",
        zh: "一机带亮 4 个房间并支持手机/收音机充电，霍尼亚拉及外岛家庭刚需爆款。"
      },
      specs: {
        en: ["4 × 3W high-lumen LED bulbs with switches", "Built-in LiFePO4 battery + USB dual ports", "Compact power box with FM/MP3 function", "Safe sea-freight certified battery pack"],
        zh: ["配 4 个带独立开关高亮 LED 灯泡", "长寿命磷酸铁锂电芯 + 双 USB 快充", "集成广播与手电筒实用功能", "带海运合规电池认证，稳妥拼箱出货"]
      }
    },
    {
      id: "pr-sol-lan",
      sku: "PR-SOL-LAN",
      cat: "solar",
      mode: "both",
      badge: "HOT",
      img: "assets/img/products/pr-sol-lan.jpg?v=6",
      retailUsd: 16,
      wholesaleUsd: 9.5,
      moq: 20,
      cbm: 0.012,
      unit: { en: "pcs", zh: "个" },
      title: {
        en: "Heavy-Duty Waterproof Solar Emergency Lantern",
        zh: "户外重型防水太阳能露营应急提灯"
      },
      shortDesc: {
        en: "Fast-moving Facebook group-buy star. Top solar charging + Type-C backup, drop-resistant ABS shell.",
        zh: "Facebook 社区拼团跑量利器！顶部太阳能充 + Type-C 补电，耐摔防水。"
      },
      specs: {
        en: ["360° warm/white dual lighting modes", "IPX5 splash & rain resistant body", "Hangable steel handle for tents & boats", "Low unit weight · ideal for group buys"],
        zh: ["360° 暖光/白光双模式无极切换", "IPX5 防泼水防雨结构", "加粗金属提手，船用/庭院/停电通用", "单品轻量低运费，极易成团走量"]
      }
    },
    {
      id: "pr-hw-tarp",
      sku: "PR-HW-TARP",
      cat: "hardware",
      mode: "both",
      badge: "TYPHOON",
      img: "assets/img/products/pr-hw-tarp.jpg?v=6",
      retailUsd: 28,
      wholesaleUsd: 16.5,
      moq: 15,
      cbm: 0.025,
      unit: { en: "pcs", zh: "张" },
      title: {
        en: "Reinforced Typhoon-Grade Waterproof Tarpaulin (6×8m)",
        zh: "防台风加厚双面 PE 货场防水篷布（6×8米）"
      },
      shortDesc: {
        en: "180GSM heavy weave with UV coating, heat-sealed edges, and rust-proof brass grommets every 1m.",
        zh: "180克重型抗撕裂编织，防晒涂层加包边金属扣眼，防暴雨防风硬通货。"
      },
      specs: {
        en: ["Size: 6m × 8m (custom sizes available)", "Double-sided waterproof & UV resistant", "Reinforced rope-in-hem edges", "Ideal for construction, boats & market stalls"],
        zh: ["标准 6×8 米大尺寸（支持定制规格）", "双面防水防紫外线，抗热带暴晒", "四周包绳热合封边，抗拉不易撕裂", "工地、渔船、集市遮雨高复购刚需"]
      }
    },
    {
      id: "pr-hw-cut",
      sku: "PR-HW-CUT",
      cat: "hardware",
      mode: "b2b",
      badge: "B2B",
      img: "assets/img/products/pr-hw-cut.jpg",
      retailUsd: 145,
      wholesaleUsd: 98,
      moq: 4,
      cbm: 0.14,
      unit: { en: "set", zh: "台" },
      title: {
        en: "52cc Heavy-Duty Backpack Brush Cutter & Blades Set",
        zh: "52cc 重型背负式汽油割草机（配全套刀片）"
      },
      shortDesc: {
        en: "High-torque 2-stroke engine built for thick tropical grass and plantation clearing. Includes spare blades.",
        zh: "大扭矩二冲程发动机，专攻热带茂密草丛与农场开荒，随箱附多款合金刀头。"
      },
      specs: {
        en: ["52cc 2-stroke air-cooled engine", "Includes nylon head + 3T metal + 40T saw blade", "Padded ergonomic harness for long shifts", "Spare carburetors & pull starters available"],
        zh: ["52cc 强动力风冷二冲程发动机", "标配打草头 + 三叶刀片 + 40齿合金锯片", "加厚减震背带，长时间作业更省力", "支持同步批发起重配火花塞等易损件"]
      }
    },
    {
      id: "pr-hw-pmp",
      sku: "PR-HW-PMP",
      cat: "hardware",
      mode: "b2b",
      badge: "B2B",
      img: "assets/img/products/pr-hw-pmp.jpg?v=6",
      retailUsd: 178,
      wholesaleUsd: 122,
      moq: 3,
      cbm: 0.16,
      unit: { en: "set", zh: "台" },
      title: {
        en: "2-Inch Portable Petrol Agricultural Water Pump",
        zh: "2寸便携式汽油农用/工程大流量抽水泵"
      },
      shortDesc: {
        en: "7.0HP reliable 4-stroke pump with heavy steel roll cage. Ready for farms, building sites & emergency drainage.",
        zh: "7匹马力四冲程金属泵体+防撞铁架，农场灌溉、建筑工地排水抢险专用。"
      },
      specs: {
        en: ["Max flow 30m³/h · Total head 28m", "2-inch (50mm) inlet & outlet aluminum flanges", "Low-oil auto shutoff engine protection", "Strong B2B margin for local hardware stores"],
        zh: ["每小时最大流量 30 立方 · 扬程 28 米", "2 寸标准进出水铝接口，配抱箍滤网", "机油不足自动停机保护，耐用少返修", "当地五金店/工程队极佳 B2B 供货单品"]
      }
    },
    {
      id: "pr-hw-kit",
      sku: "PR-HW-KIT",
      cat: "hardware",
      mode: "b2b",
      badge: "MARINE",
      img: "assets/img/products/pr-hw-kit.jpg",
      retailUsd: 85,
      wholesaleUsd: 54,
      moq: 6,
      cbm: 0.04,
      unit: { en: "box", zh: "箱" },
      title: {
        en: "316 Marine-Grade Stainless Fastener & Wrench Kit",
        zh: "316船用级防锈不锈钢紧固件与扳手工具箱"
      },
      shortDesc: {
        en: "Built for coastal humidity. Heavy steel toolbox packed with 316 marine bolts, nuts & CR-V ratchet wrenches.",
        zh: "针对海岛高盐湿气候打造，铁质工具箱搭配 316 防锈船用螺栓与棘轮扳手。"
      },
      specs: {
        en: ["A4-80 / 316 marine stainless hardware assortment", "CR-V chrome vanadium metric socket & wrench set", "Powder-coated lockable steel tool chest", "Zero rust guarantee for coastal & boat repair"],
        zh: ["内置 316 船用级不锈钢螺母螺栓组合", "铬钒钢公制棘轮套筒扳手全系列", "防锈喷塑加厚金属手提工具箱", "解决普通碳钢工具在岛国极易生锈痛点"]
      }
    },
    {
      id: "pr-app-bula",
      sku: "PR-APP-BULA",
      cat: "apparel",
      mode: "both",
      badge: "PLUS SIZE",
      img: "assets/img/products/pr-app-bula.jpg?v=6",
      retailUsd: 19,
      wholesaleUsd: 10.5,
      moq: 20,
      cbm: 0.004,
      unit: { en: "pcs", zh: "件" },
      title: {
        en: "Tropical Floral Island Shirt (Extended Size XL–6XL)",
        zh: "南太热带岛国风情大码短袖花衬衫（XL–6XL）"
      },
      shortDesc: {
        en: "Breathable cotton-linen blend tailored specifically for Pacific island builds. Ideal for church, office & events.",
        zh: "透气棉麻面料，专版加宽加肥适配太平洋岛民体格，教堂礼拜/商务体面首选。"
      },
      specs: {
        en: ["Full Pacific sizing from XL up to 6XL", "Breathable fade-resistant reactive print", "Custom church/company logo embroidery (50+ pcs)", "Ultra-compact volume · high margin per CBM"],
        zh: ["完整大码尺码体系：XL 直至 6XL", "活性印染不掉色，透气舒爽抗闷热", "50 件起支持教堂/企业徽标刺绣定制", "单件体积极小，海运拼箱利润率极高"]
      }
    },
    {
      id: "pr-app-drs",
      sku: "PR-APP-DRS",
      cat: "apparel",
      mode: "both",
      badge: "CHURCH",
      img: "assets/img/products/pr-app-drs.jpg?v=6",
      retailUsd: 26,
      wholesaleUsd: 14.5,
      moq: 15,
      cbm: 0.006,
      unit: { en: "pcs", zh: "条" },
      title: {
        en: "Elegant Sunday Church Maxi Dress (Plus Size XL–5XL)",
        zh: "南太教堂礼拜典雅大码印花长裙（XL–5XL）"
      },
      shortDesc: {
        en: "Modest, vibrant island patterns that outperform stale local shop styles. Guaranteed hit on Sunday church groups.",
        zh: "端庄大方的南太典雅鎏金热带印花长裙，版型远超当地陈旧库存货，周日礼拜圈必爆款。"
      },
      specs: {
        en: ["Flattering loose-fit drape · XL to 5XL", "Soft silky-touch breathable polyester-cotton", "Multiple tropical colorways per batch", "Easy Facebook group pre-order item"],
        zh: ["宽松显气质剪裁，覆盖 XL–5XL 大码", "垂感顺滑、亲肤透气的混纺面料", "每批提供多种鲜亮热带花色可选", "非常适合在女性 Facebook 群组开拼团"]
      }
    },
    {
      id: "pr-log-lcl",
      sku: "PR-LOG-LCL",
      cat: "logistics",
      mode: "service",
      badge: "LCL",
      img: "assets/img/products/pr-log-lcl.svg",
      retailUsd: 295,
      wholesaleUsd: 245,
      moq: 3,
      cbm: 1.0,
      unit: { en: "CBM", zh: "立方(CBM)" },
      title: {
        en: "China → Honiara Sea Freight LCL Consolidation (Per CBM)",
        zh: "中国广州/深圳仓 → 霍尼亚拉港 海运拼箱专线（按方计价）"
      },
      shortDesc: {
        en: "Free warehousing in Guangzhou/Shenzhen. We combine Taobao, 1688 & factory parcels into one sea LCL shipment.",
        zh: "广州/深圳免费集货仓储，将多家 1688/淘宝散货打托合并，一条龙拼箱海运到霍尼亚拉。"
      },
      specs: {
        en: ["Transit time: 20–35 days to Honiara Port", "Free 30-day consolidation & repacking", "3+ CBM tier drops rate to $245/CBM", "ISPM-15 compliant export pallets & docs"],
        zh: ["船期约 20–35 天抵达霍尼亚拉港", "提供 30 天免费代收、拆包合箱减重服务", "单票满 3 个方以上直接享 $245/方合约价", "提供正规装箱单、发票及熏蒸合规文件"]
      }
    },
    {
      id: "pr-log-src",
      sku: "PR-LOG-SRC",
      cat: "logistics",
      mode: "service",
      badge: "AGENT",
      img: "assets/img/products/pr-log-src.svg",
      retailUsd: 35,
      wholesaleUsd: 20,
      moq: 5,
      cbm: 0.05,
      unit: { en: "order", zh: "单" },
      title: {
        en: "1688 / Taobao Sourcing, QC & Photo Verification Service",
        zh: "1688 / 淘宝全品类代采 + 验货拍图合箱服务"
      },
      shortDesc: {
        en: "Send us any China link or product photo. We negotiate factory pricing, inspect goods on arrival & pack for sea freight.",
        zh: "发国内购物链接或实拍图即可代采！帮砍出厂价、到仓拆箱拍照验货后装柜发走。"
      },
      specs: {
        en: ["Direct factory negotiation in Chinese", "Live photo/video QC before shipping", "Supports multi-supplier consolidation", "Transparent 5%–8% sourcing service fee"],
        zh: ["专业团队直接用中文与源头工厂议价砍价", "货到深圳/广州仓先拍实物图验货再出海", "支持几十家供应商包裹免费合并打包", "透明服务费，杜绝外商自采被坑或发错货"]
      }
    }
  ]
};
