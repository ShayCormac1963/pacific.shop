/* PACIFIC RIM (环太平洋直采) — 双语三币种混合跨境供应链展示系统 */
(() => {
  "use strict";

  const DATA = window.PR_CATALOG || { categories: [], products: [], rates: { USD: 1, SBD: 8.15, RMB: 7.2 } };
  const RATES = DATA.rates || { USD: 1, SBD: 8.15, RMB: 7.2 };
  const FREIGHT_RATE = DATA.freightRatePerCbmUsd || 295;
  const MIN_CBM = DATA.minFreightCbm || 0.2;
  const CONTACT = DATA.contact || { whatsapp: "8613800000000", messengerUrl: "https://m.me/pacificrimdirect" };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  /* ---------------- 图标库 ---------------- */
  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    bag: '<path d="M6 7h12l1 14H5z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    ship: '<path d="M2 20l2-2c1.5 1 3.5 1 5 0 1.5 1 3.5 1 5 0 1.5 1 3.5 1 5 0l2 2"/><path d="M4 17l-1-6h18l-1 6"/><path d="M7 11V6h10v5M12 6V3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    factory: '<path d="M3 21V9l6 4V9l6 4V5h6v16H3z"/><path d="M17 14h2M17 17h2"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h5v3h-5z"/><path d="M3 9h14"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h2M12 10h2M16 10h0M8 14h2M12 14h2M16 14h0M8 18h2M12 18h6"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  };
  const WA_SVG = '<svg class="i" viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.1-3.6-8.4z"/></svg>';
  const MS_SVG = '<svg class="i" viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.5 0 10-4.1 10-9.2C22 6.1 17.5 2 12 2zm1 12.4l-2.5-2.7-4.9 2.7 5.4-5.7 2.6 2.7 4.8-2.7-5.4 5.7z"/></svg>';
  const icon = (n) => (n === "whatsapp" ? WA_SVG : n === "messenger" ? MS_SVG : `<svg class="i" viewBox="0 0 24 24">${ICONS[n] || ""}</svg>`);
  const hydrateIcons = (root = document) => $$("[data-icon]", root).forEach((el) => {
    if (!el.querySelector("svg")) el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
  });

  /* ---------------- 中英双语词典 ---------------- */
  const I18N = {
    en: {
      brandSub: "CHINA → HONIARA SUPPLY CHAIN",
      skip: "Skip to content",
      searchPh: "Search solar lights, tarps, Bula shirts, SKU…",
      langBtn: "中文",
      langBtnMobile: "切换中文",
      navAll: "All Products",
      navLcl: "LCL Calculator",
      navPartner: "Local Partners",
      menuTitle: "Navigation",
      drawerTitle: "Order & Quote List",
      announcements: [
        "🚢 China Warehouse Direct → Honiara Port LCL (20–35 Days)",
        "💳 Local Settlement: M-SELEN · BSP Bank · Cash · USD Wire TT",
        "📦 Free Guangzhou / Shenzhen Consolidation & Pre-shipment QC"
      ],
      eyebrowTag: "DIRECT SUPPLY",
      eyebrowText: "China Sourcing + LCL Sea Freight to Honiara",
      heroTitle: "Factory-Direct Goods for <em>Solomon Islands</em>.",
      heroLead: "Built for local wholesalers, community group-buys & overseas Chinese partners. Browse factory tiers, calculate sea LCL volume, and settle via M-SELEN, BSP or USD.",
      heroBtnShop: "Browse Catalog",
      heroBtnCalc: "LCL Freight Calc",
      stat1Val: "12", stat1Lbl: "Core Sample SKUs",
      stat2Val: "20–35d", stat2Lbl: "To Honiara Port",
      stat3Val: "M-SELEN", stat3Lbl: "BSP / Cash / USD",
      badge1: "Guangzhou & Shenzhen Hub",
      badge2: "Honiara Customs Support",
      trust: [
        ["factory", "Factory Direct Tiers", "1688/factory pricing · unlock wholesale at MOQ"],
        ["ship", "GZ / SZ Consolidation", "Free 30-day warehousing & pallet packing"],
        ["wallet", "Local Payment Friendly", "M-SELEN · BSP Bank · Cash · USD Wire TT"],
        ["shield", "Honiara Delivery", "Licensed clearance & Honiara pickup points"]
      ],
      catTitle: "Hybrid Wholesale & Group-Buy Catalog",
      catSub: "Dual pricing: Community group-buy rate + B2B factory tier. Reference FX: 1 USD ≈ 8.15 SBD ≈ 7.20 RMB.",
      modeAll: "All Modes",
      modeGroup: "Group-Buy + B2B",
      modeB2b: "B2B Wholesale",
      modeService: "LCL & Sourcing",
      sortFeatured: "Featured",
      sortLow: "Price: Low → High",
      sortSave: "Best Wholesale Margin",
      retailLbl: "Group-Buy / 1+",
      wholesaleLbl: "Wholesale",
      moqPrefix: "MOQ",
      addBtn: "Add to Quote",
      viewBtn: "Details",
      lclTitle: "China → Honiara Sea LCL Workflow & Calculator",
      lclSub: "Transparent volume pricing for importers, church groups & overseas Chinese traders.",
      lclSteps: [
        ["01", "Select or Send 1688 Link", "Pick catalog items or send any China supplier link for direct factory negotiation."],
        ["02", "GZ / SZ Warehouse QC", "Goods arrive at our China hub for photo verification, repacking & volume reduction."],
        ["03", "Sea LCL to Honiara", "Weekly consolidated containers with ISPM-15 export docs (20–35 days transit)."],
        ["04", "Honiara Clearance & Pickup", "Clear through licensed Honiara broker, settle via M-SELEN/BSP & collect cargo."]
      ],
      calcTitle: "Sea LCL Volume & Freight Estimator",
      calcNote: "Est. $295/CBM (min. 0.2 CBM reference). Final rate depends on commodity & customs.",
      calcL: "Length (cm)", calcW: "Width (cm)", calcH: "Height (cm)", calcBox: "Cartons",
      calcVolLbl: "Estimated Volume",
      calcFeeLbl: "Est. Sea Freight",
      calcBtnWa: "Send Calc via WhatsApp",
      calcBtnCopy: "Copy Calc for Messenger",
      partnerTitle: "Become a Solomon Islands Local Partner / Agent",
      partnerSub: "For Honiara shop owners, community leaders & overseas Chinese families — zero inventory risk.",
      partnerPoints: [
        "Share this catalog in Facebook groups or with local hardware/church buyers",
        "Collect local pre-orders via M-SELEN or BSP and earn 30%–50% margin spread",
        "Direct support from our China sourcing & freight forwarding operations team"
      ],
      pName: "Your Name *", pCity: "City / Province (e.g. Honiara)",
      pRole: "Role",
      pRoles: ["Local Agent / Group Leader", "Shop / Hardware Owner", "Overseas Chinese Partner", "Church / Team Buyer"],
      pContact: "WhatsApp or Messenger *", pNote: "What products or monthly volume are you looking at?",
      pSubmit: "Generate Partner Application",
      emptyCartTitle: "Your quote list is empty",
      emptyCartSub: "Add items or try increasing qty to unlock wholesale factory tiers.",
      tierWh: "Wholesale Tier Applied · Saved",
      tierRet: "Add {n} more to unlock wholesale",
      subGoods: "Goods Subtotal",
      subCbm: "Est. Volume",
      subFreight: "Est. Sea Freight (Ref.)",
      subTotal: "Estimated Total",
      payPref: "Preferred Settlement Method:",
      btnWaOrder: "Send Order on WhatsApp",
      btnCopyMs: "Copy Order & Open Messenger",
      demoDisclaimer: "Demo Placeholder Contacts · Reference FX 1 USD ≈ 8.15 SBD ≈ 7.20 RMB",
      footerDesc: "China-to-Solomon Islands hybrid wholesale catalog, sourcing desk & LCL sea freight demonstrator.",
      footerPay: "Supported Settlement Channels",
      footerDemo: "Interactive Demo MVP · Static Zero-Cost Build",
      addMoq: "Add MOQ Wholesale",
      addSingle: "Add 1 Unit",
      toastAdded: "Added to quote list",
      toastCopied: "Copied! Paste directly in Messenger",
      toastPartnerOk: "Partner brief ready! Choose WhatsApp or Messenger below.",
      driftReady: "DRIFT COMPATIBLE // EQUIP NOW",
      driftMoq: "MOQ Wholesale",
      calcHud: "MECH CARGO TELEMETRY // LCL",
      hudArmor: "ARMOR SPEC",
      hudPrice: "DUAL-TIER PRICING",
      hudShip: "LCL LOGISTICS",
      era1: "Film I · Heavy Classics (5)",
      era2: "Film II · Uprising Tech (5)"
    },
    zh: {
      brandSub: "中国源头直采 → 霍尼亚拉海运专线",
      skip: "跳到正文",
      searchPh: "搜太阳能灯、篷布、大码花衬衫、SKU 货号…",
      langBtn: "EN",
      langBtnMobile: "Switch EN",
      navAll: "全部选品",
      navLcl: "拼箱运费试算",
      navPartner: "代理与华侨合作",
      menuTitle: "网站导航",
      drawerTitle: "采购与询盘清单",
      announcements: [
        "🚢 中国广州/深圳仓直发所罗门霍尼亚拉港 · 海运拼箱 20–35 天达",
        "💳 本地友好收款：M-SELEN · BSP 银行 · 霍尼亚拉现金 · 美金电汇",
        "📦 支持 1688/淘宝免费代收合箱、拍照验货减方省运费"
      ],
      eyebrowTag: "源头直供",
      eyebrowText: "中国采购 + 海运拼箱直达霍尼亚拉港",
      heroTitle: "中国源头好货直通 <em>所罗门群岛</em>。",
      heroLead: "专为本地批发商、社区团长与海外华侨打造：站内直接看拼团价与工厂批发起订价、在线测算海运体积运费，支持 M-SELEN、BSP 及美金/人民币结算。",
      heroBtnShop: "浏览选品目录",
      heroBtnCalc: "海运拼箱试算",
      stat1Val: "12", stat1Lbl: "精选南太硬通货",
      stat2Val: "20–35天", stat2Lbl: "海运抵霍尼亚拉",
      stat3Val: "M-SELEN", stat3Lbl: "BSP / 现金 / 美金",
      badge1: "广州 / 深圳双集运仓",
      badge2: "霍尼亚拉本地清关配合",
      trust: [
        ["factory", "工厂源头阶梯价", "单件可拼团，达到起订量自动切批发价"],
        ["ship", "广深双仓免费合箱", "30 天免费仓储 + 拍照验货 + 减重打包"],
        ["wallet", "本地收款无障碍", "支持 M-SELEN · BSP 银行 · 现金 · 美金电汇"],
        ["shield", "霍尼亚拉港合规交付", "持牌报关清关对接，定点自提省心省力"]
      ],
      catTitle: "混合选品展厅（拼团零售 + B2B 批发 + 拼箱代采）",
      catSub: "双价格透明展示，切币种实时换算。参考汇率：1 USD ≈ 8.15 SBD ≈ 7.20 RMB。",
      modeAll: "全部模式",
      modeGroup: "可拼团/零售",
      modeB2b: "B2B 批发",
      modeService: "拼箱与代采",
      sortFeatured: "精选推荐",
      sortLow: "单价从低到高",
      sortSave: "批发差价最大",
      retailLbl: "拼团/散买",
      wholesaleLbl: "批发价",
      moqPrefix: "起订",
      addBtn: "加入清单",
      viewBtn: "看参数",
      lclTitle: "中国 → 霍尼亚拉 海运拼箱（LCL）闭环与运费试算",
      lclSub: "直接发挥中国货代底盘优势，把运费和体积算得明明白白给老板和客户看。",
      lclSteps: [
        ["01", "选品或发 1688 链接", "直接挑目录爆款，或发国内淘宝/1688 链接由我们用中文向工厂砍价。"],
        ["02", "广深仓库免费集货验货", "多批包裹集中到深圳/广州仓，免费拆箱核对数量、拍实图、合箱减体积。"],
        ["03", "海运拼箱直发霍尼亚拉", "每周稳发拼箱，配齐正规装箱单与熏蒸文件，约 20–35 天抵达目的港。"],
        ["04", "霍尼亚拉清关与本地自提", "对接当地持牌清关行办手续，客户通过 M-SELEN/BSP 付款后定点提货。"]
      ],
      calcTitle: "海运拼箱体积（CBM）与参考运费试算器",
      calcNote: "按参考价 $295/CBM（最低按 0.2 CBM 起算示意），具体以品名和实测为准。",
      calcL: "长 (cm)", calcW: "宽 (cm)", calcH: "高 (cm)", calcBox: "总箱数",
      calcVolLbl: "预估总体积",
      calcFeeLbl: "海运参考运费",
      calcBtnWa: "带此测算发 WhatsApp",
      calcBtnCopy: "复制测算发 Messenger",
      partnerTitle: "诚邀本地合伙人 / 霍尼亚拉商户 / 海外华侨合作",
      partnerSub: "零囤货资金压力！你出本地客源与收款信任，我出中国底价供应链与海运交付。",
      partnerPoints: [
        "直接转发本网页给当地小超市、五金店、教会团体或 Facebook 买卖群接预售单",
        "使用本地 M-SELEN 或 BSP 代收定金，享受 30%–50% 高毛利分成或供货底价",
        "中国总控仓全权负责验货、打包、海运拼箱与单证，杜绝跨国踩坑"
      ],
      pName: "您的称呼 *", pCity: "所在城市（如 Honiara / 外岛）",
      pRole: "合作身份",
      pRoles: ["本地推广团长/代理", "当地超市/五金店老板", "在所海外华侨/华商", "教会/学校/球队采购"],
      pContact: "WhatsApp 或 Messenger 号 *", pNote: "您最关注哪类货源或预计每月多少方货量？",
      pSubmit: "生成合作意向单",
      emptyCartTitle: "采购询盘清单为空",
      emptyCartSub: "点击商品卡片即可加入，数量达到起订量会自动变成批发价。",
      tierWh: "已享批发阶梯价 · 立省",
      tierRet: "再加 {n} 件可解锁批发价",
      subGoods: "货值小计",
      subCbm: "估算总体积",
      subFreight: "海运参考运费",
      subTotal: "预估落地总计",
      payPref: "意向结算方式：",
      btnWaOrder: "一键发送 WhatsApp 询盘单",
      btnCopyMs: "复制清单并打开 Messenger",
      demoDisclaimer: "当前联系方式为演示占位号 · 参考汇率 1 USD ≈ 8.15 SBD ≈ 7.20 RMB",
      footerDesc: "面向所罗门群岛的中国直采选品展厅、海运拼箱试算与本地代理对接演示系统。",
      footerPay: "支持的本地与跨境结算方式",
      footerDemo: "演示版本 (MVP) · 零服务器固定月租架构",
      addMoq: "按起订量批发加单",
      addSingle: "单件/拼团加单 (+1)",
      toastAdded: "已加入采购清单",
      toastCopied: "已复制清单！打开 Messenger 直接粘贴发送",
      toastPartnerOk: "合作意向已生成！点击下方按钮即可发给对接人。",
      driftReady: "神经元同步 100% // 立即装舱",
      driftMoq: "按起订量批发装舱",
      calcHud: "机甲重工海运测算终端 // LCL",
      hudArmor: "核心战甲参数",
      hudPrice: "拼团 & 工厂阶梯价",
      hudShip: "海运直达指标",
      era1: "第一部 · 重工经典 (5)",
      era2: "第二部 · 敏捷未来 (5)"
    }
  };

  /* ---------------- 10 台《环太平洋》机甲托举舱配置（第一部5台 + 第二部5台） ---------------- */
  const MECH_BAYS = [
    {
      id: "bay1",
      era: 1,
      stageImg: "assets/img/mech-gipsy.webp?v=5",
      pid: "pr-sol-300",
      cutout: "assets/img/cutouts/pr-sol-300.png?v=6",
      code: "MARK-III",
      name: { en: "Gipsy Danger", zh: "危险流浪者" },
      tab: { en: "Gipsy Danger · Solar Light", zh: "危险流浪者 · 太阳能路灯" },
      mode: { en: "GIPSY DANGER · DUAL-TURBINE LIFT", zh: "危险流浪者 · 双涡轮核能托举" },
      watermark: "GIPSY DANGER // MK-III",
      rim: "#f59e0b",
      holo: "#22d3ee",
      leftTitle: { en: "IP67 // STORM-PROOF ARMOR", zh: "IP67 // 暴雨防台风压铸铝甲" },
      leftDesc: { en: "Zero grid bill · 14h runtime + monocrystalline panel.", zh: "彻底免电费，单晶硅快充板支持连续 14 小时高亮。" },
      shipDesc: { en: "GZ/SZ Hub → Honiara 20–35d · M-SELEN / BSP Ready", zh: "广深仓直发霍尼亚拉 20–35 天 · 支持 M-SELEN/BSP" }
    },
    {
      id: "bay2",
      era: 1,
      stageImg: "assets/img/mech-crimson.webp?v=5",
      pid: "pr-app-bula",
      cutout: "assets/img/cutouts/pr-app-bula.png?v=6",
      code: "MARK-IV",
      name: { en: "Crimson Typhoon", zh: "暴风赤红" },
      tab: { en: "Crimson Typhoon · Island Shirt", zh: "暴风赤红 · 大码花衬衫" },
      mode: { en: "CRIMSON TYPHOON · TRI-ARM SCAN", zh: "暴风赤红 · 三臂战术扫描陈列" },
      watermark: "CRIMSON TYPHOON // MK-IV",
      rim: "#ef4444",
      holo: "#34d399",
      leftTitle: { en: "XL–6XL // PACIFIC ISLAND FIT", zh: "XL–6XL // 南太专版大码剪裁" },
      leftDesc: { en: "Breathable cotton-linen · Sunday church & office favorite.", zh: "透气棉麻活性印染，礼拜/政务高频拼团爆款。" },
      shipDesc: { en: "Ultra-Compact 0.004 CBM · Highest Profit / CBM", zh: "单件仅 0.004 方 · 海运拼箱每立方利润之王" }
    },
    {
      id: "bay3",
      era: 1,
      stageImg: "assets/img/mech-cherno.webp?v=5",
      pid: "pr-hw-pmp",
      cutout: "assets/img/cutouts/pr-hw-pmp.png?v=6",
      code: "MARK-I",
      name: { en: "Cherno Alpha", zh: "切尔诺阿尔法" },
      tab: { en: "Cherno Alpha · Heavy Pump", zh: "切尔诺阿尔法 · 工业水泵" },
      mode: { en: "CHERNO ALPHA · TESLA HEAVY BAY", zh: "切尔诺阿尔法 · 特斯拉重装底座" },
      watermark: "CHERNO ALPHA // MK-I",
      rim: "#10b981",
      holo: "#34d399",
      leftTitle: { en: "30m³/h // HEAVY DUTY PUMP", zh: "30m³/h // 7匹防撞工程水泵" },
      leftDesc: { en: "7.0HP 4-stroke roll-cage pump for farms & sites.", zh: "4冲程全铁防撞架，农场抽水与工程排水硬通货。" },
      shipDesc: { en: "B2B Hardware Core · Consolidated LCL Pallet", zh: "当地五金店 B2B 供货核心 · 正规木托海运" }
    },
    {
      id: "bay4",
      era: 1,
      stageImg: "assets/img/mech-striker.webp?v=5",
      pid: "pr-sol-fan",
      cutout: "assets/img/cutouts/pr-sol-fan.png?v=6",
      code: "MARK-V",
      name: { en: "Striker Eureka", zh: "尤里卡突袭者" },
      tab: { en: "Striker Eureka · Solar Fan", zh: "尤里卡突袭者 · 太阳能风扇" },
      mode: { en: "STRIKER EUREKA · DIGITAL CORE", zh: "尤里卡突袭者 · 澳新五代快充底座" },
      watermark: "STRIKER EUREKA // MK-V",
      rim: "#38bdf8",
      holo: "#22d3ee",
      leftTitle: { en: "18000MAH // OVERNIGHT COOLING", zh: "18000mAh // 停电整夜蓄电送风" },
      leftDesc: { en: "AC/DC dual charge + USB phone output for humid islands.", zh: "市电太阳能双充带USB输出，南太家庭高频刚需。" },
      shipDesc: { en: "Fast LCL Turnover · Safe LiFePO4 Battery Spec", zh: "磷酸铁锂安全电芯 · 广深仓合规电池海运" }
    },
    {
      id: "bay5",
      era: 1,
      stageImg: "assets/img/mech-coyote.webp?v=5",
      pid: "pr-hw-tarp",
      cutout: "assets/img/cutouts/pr-hw-tarp.png?v=6",
      code: "MARK-I",
      name: { en: "Coyote Tango", zh: "探戈狼" },
      tab: { en: "Coyote Tango · Heavy Tarp", zh: "探戈狼 · 防风防水篷布" },
      mode: { en: "COYOTE TANGO · MORTAR ARMOR", zh: "探戈狼 · 迫击炮重装防护台" },
      watermark: "COYOTE TANGO // MK-I",
      rim: "#f59e0b",
      holo: "#94a3b8",
      leftTitle: { en: "240G/M² // CYCLONE-GRADE PE", zh: "240g/m² // 抗台风双面加厚篷布" },
      leftDesc: { en: "Heat-sealed seams + brass grommets for boats & roofs.", zh: "热合防漏边+加密铜扣眼，渔船防雨与工地遮盖刚需。" },
      shipDesc: { en: "Bale Compression · Ultra-Low Freight Cost", zh: "压缩打捆装箱 · 运费占比极低的高复购耗材" }
    },
    {
      id: "bay6",
      era: 2,
      stageImg: "assets/img/mech-avenger.webp?v=5",
      pid: "pr-sol-kit",
      cutout: "assets/img/cutouts/pr-sol-kit.png?v=6",
      code: "MARK-VI",
      name: { en: "Gipsy Avenger", zh: "复仇流浪者" },
      tab: { en: "Gipsy Avenger · Solar Kit", zh: "复仇流浪者 · 家用太阳能套件" },
      mode: { en: "GIPSY AVENGER · GRAVITY SLING", zh: "复仇流浪者 · 六代双涡轮全能舱" },
      watermark: "GIPSY AVENGER // MK-VI",
      rim: "#38bdf8",
      holo: "#60a5fa",
      leftTitle: { en: "100W // OFF-GRID HOME POWER", zh: "100W // 一机四灯全屋离线供电" },
      leftDesc: { en: "Foldable panel + 4 hanging bulbs + phone USB bank.", zh: "折叠光伏板配4个吊灯+手机充，偏远村落整套包办。" },
      shipDesc: { en: "Village Group-Buy Hit · Ready Gift-Box Pack", zh: "部落社区团购王牌 · 原厂彩盒抗摔包装" }
    },
    {
      id: "bay7",
      era: 2,
      stageImg: "assets/img/mech-athena.webp?v=5",
      pid: "pr-hw-kit",
      cutout: "assets/img/cutouts/pr-hw-kit.png?v=6",
      code: "MARK-VI",
      name: { en: "Saber Athena", zh: "军刀雅典娜" },
      tab: { en: "Saber Athena · Tool Chest", zh: "军刀雅典娜 · 船用工具箱" },
      mode: { en: "SABER ATHENA · HOLO LEVITATION", zh: "军刀雅典娜 · 高机动悬浮陈列" },
      watermark: "SABER ATHENA // MK-VI",
      rim: "#fb923c",
      holo: "#22d3ee",
      leftTitle: { en: "108PC // MARINE CR-V ALLOY", zh: "108件 // 船用防锈铬钒钢套筒" },
      leftDesc: { en: "Salt-mist resistant ratchet set for outboards & pickups.", zh: "耐海风防盐雾处理，修舷外机与皮卡一站配齐。" },
      shipDesc: { en: "Heavy Hardware Tier · Sea Freight Ideal", zh: "重铁工具海运优势大 · 五金店稳定补货款" }
    },
    {
      id: "bay8",
      era: 2,
      stageImg: "assets/img/mech-phoenix.webp?v=5",
      pid: "pr-app-drs",
      cutout: "assets/img/cutouts/pr-app-drs.png?v=6",
      code: "MARK-V",
      name: { en: "Bracer Phoenix", zh: "凤凰游击士" },
      tab: { en: "Bracer Phoenix · Maxi Dress", zh: "凤凰游击士 · 礼拜长裙" },
      mode: { en: "BRACER PHOENIX · VORTEX FORGE", zh: "凤凰游击士 · 重装三管炮台承重" },
      watermark: "BRACER PHOENIX // MK-V",
      rim: "#f59e0b",
      holo: "#fbbf24",
      leftTitle: { en: "XL–5XL // SUNDAY CHURCH EDITION", zh: "XL–5XL // 南太星期日礼拜长裙" },
      leftDesc: { en: "Drape-soft tropical floral prints tailored for island women.", zh: "垂顺凉感热带印花长裙，周末教会礼拜必囤款。" },
      shipDesc: { en: "Featherlight Parcel · High Margin Apparel", zh: "单条仅 0.005 方 · 轻抛拼箱利润极高" }
    },
    {
      id: "bay9",
      era: 2,
      stageImg: "assets/img/mech-bravo.webp?v=5",
      pid: "pr-sol-lan",
      cutout: "assets/img/cutouts/pr-sol-lan.png?v=6",
      code: "MARK-VI",
      name: { en: "Guardian Bravo", zh: "英勇保护者" },
      tab: { en: "Guardian Bravo · Solar Lantern", zh: "英勇保护者 · 露营太阳能灯" },
      mode: { en: "GUARDIAN BRAVO · ARC SHIELD", zh: "英勇保护者 · 电弧光环守护舱" },
      watermark: "GUARDIAN BRAVO // MK-VI",
      rim: "#e11d48",
      holo: "#38bdf8",
      leftTitle: { en: "360° // DROP-PROOF CAMP LIGHT", zh: "360° // 抗摔防水应急手提营灯" },
      leftDesc: { en: "Top solar cap + crank backup + emergency USB port.", zh: "顶部光伏板+手摇应急充电，夜航捕鱼必备。" },
      shipDesc: { en: "High Box Density · Fast Cashback SKU", zh: "装箱密度高 · 当地小卖部快消走量款" }
    },
    {
      id: "bay10",
      era: 2,
      stageImg: "assets/img/mech-obsidian.webp?v=5",
      pid: "pr-hw-cut",
      cutout: "assets/img/cutouts/pr-hw-cut.png?v=6",
      code: "MARK-X",
      name: { en: "Obsidian Fury", zh: "狂怒黑曜石" },
      tab: { en: "Obsidian Fury · Brush Cutter", zh: "狂怒黑曜石 · 割草重机" },
      mode: { en: "OBSIDIAN FURY · THERMAL CORE", zh: "狂怒黑曜石 · 暗能热裂纹限定舱" },
      watermark: "OBSIDIAN FURY // MK-X",
      rim: "#ef4444",
      holo: "#f97316",
      leftTitle: { en: "52CC // PRO BRUSH CUTTER", zh: "52cc // 热带开荒割草重机" },
      leftDesc: { en: "High-torque 2-stroke + 3 spare alloy blades included.", zh: "高扭矩二冲程动力，随箱附三款重型合金刀片。" },
      shipDesc: { en: "Direct Factory Tier · Spare Parts Supported", zh: "中国工厂直供底价 · 支持同步批易损配件" }
    }
  ];

  /* ---------------- 运行状态 ---------------- */
  const state = {
    lang: localStorage.getItem("pr_lang") || "en",
    curr: localStorage.getItem("pr_curr") || "USD",
    theme: localStorage.getItem("pr_theme") || "dark",
    bay: "bay1",
    cat: "all",
    mode: "all",
    sort: "featured",
    cart: store.get("pr_cart", {}),
    pay: store.get("pr_pay", "M-SELEN")
  };

  const t = (k) => (I18N[state.lang] || I18N.en)[k] ?? k;
  const byId = new Map(DATA.products.map((p) => [p.id, p]));
  const catName = (cid) => {
    const c = DATA.categories.find((x) => x.id === cid);
    return c ? (state.lang === "zh" ? c.zh : c.en) : cid;
  };
  const money = (usd) => {
    const r = RATES[state.curr] || 1;
    const v = (usd * r).toFixed(2);
    if (state.curr === "SBD") return "SI$" + v;
    if (state.curr === "RMB") return "¥" + v;
    return "$" + v;
  };
  const unitPrice = (p, qty) => (qty >= p.moq ? p.wholesaleUsd : p.retailUsd);

  /* ---------------- 通知与弹窗 ---------------- */
  function toast(msg) {
    const box = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
  function openLayer(el) {
    closeLayers(true);
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    $("#scrim").classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLayers(silent) {
    $$(".drawer.open, .modal.open").forEach((el) => {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
    });
    if (!silent) {
      $("#scrim").classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  /* ---------------- 购物车与阶梯计算 ---------------- */
  const cartEntries = () => Object.entries(state.cart).map(([id, q]) => ({ p: byId.get(id), q })).filter((x) => x.p && x.q > 0);
  function cartMetrics() {
    const items = cartEntries();
    let count = 0, goodsUsd = 0, retailGoodsUsd = 0, cbm = 0;
    items.forEach(({ p, q }) => {
      count += q;
      const up = unitPrice(p, q);
      goodsUsd += up * q;
      retailGoodsUsd += p.retailUsd * q;
      cbm += p.cbm * q;
    });
    const freightUsd = items.length ? Math.max(cbm, MIN_CBM) * FREIGHT_RATE : 0;
    return { items, count, goodsUsd, savedUsd: Math.max(0, retailGoodsUsd - goodsUsd), cbm, freightUsd, totalUsd: goodsUsd + freightUsd };
  }
  function addToCart(id, qty = 1) {
    const p = byId.get(id);
    if (!p) return;
    state.cart[id] = Math.min(9999, (state.cart[id] || 0) + qty);
    store.set("pr_cart", state.cart);
    syncHeader();
    renderCart();
    toast(`✓ ${t("toastAdded")}: ${p.title[state.lang]}`);
  }
  function setCartQty(id, q) {
    if (q <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(9999, q);
    store.set("pr_cart", state.cart);
    syncHeader();
    renderCart();
  }

  function buildOrderText() {
    const m = cartMetrics();
    const lines = m.items.map(({ p, q }) => {
      const up = unitPrice(p, q);
      const tier = q >= p.moq ? "[Wholesale]" : "[Group-Buy]";
      return `• ${q} ${p.unit[state.lang]} × ${p.title[state.lang]} (${p.sku}) ${tier} = ${money(up * q)}`;
    }).join("\n");
    return `🚢 PACIFIC RIM — Order / Quote Request\nSettlement: ${state.pay}\nCurrency: ${state.curr}\n\n${lines}\n\nGoods Subtotal: ${money(m.goodsUsd)}\nEst. Volume: ${m.cbm.toFixed(3)} CBM\nEst. Sea Freight (Honiara LCL): ${money(m.freightUsd)}\nEstimated Total: ${money(m.totalUsd)}`;
  }

  /* ---------------- 渲染顶部、导航与页脚 ---------------- */
  let annTimer = null;
  function syncHeader() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang === "zh" ? "zh-CN" : "en");
    $('meta[name="theme-color"]').setAttribute("content", state.theme === "dark" ? "#070b14" : "#f8fafc");

    $("#skipLink").textContent = t("skip");
    $("#brandSub").textContent = t("brandSub");
    $("#searchInput").placeholder = t("searchPh");
    $("#langBtn").textContent = t("langBtn");
    $("#langBtnMobile").textContent = t("langBtnMobile");
    $("#drawerTitle").innerHTML = `${t("drawerTitle")} <span class="muted" id="cartHeadCount"></span>`;
    $("#menuTitle").textContent = t("menuTitle");

    $$("[data-curr]").forEach((b) => b.classList.toggle("active", b.dataset.curr === state.curr));

    const m = cartMetrics();
    const cc = $("#cartCount");
    cc.textContent = m.count;
    cc.hidden = !m.count;
    $("#cartTotalHeader").textContent = money(m.goodsUsd);

    // 公告条轮播
    const track = $("#announceTrack");
    track.innerHTML = t("announcements").map((a, i) => `<span class="${i === 0 ? "on" : ""}">${esc(a)}</span>`).join("");
    clearInterval(annTimer);
    let idx = 0;
    const spans = $$("span", track);
    annTimer = setInterval(() => {
      if (!spans.length) return;
      spans[idx].classList.remove("on");
      spans[idx].classList.add("out");
      const prev = spans[idx];
      setTimeout(() => prev.classList.remove("out"), 500);
      idx = (idx + 1) % spans.length;
      spans[idx].classList.add("on");
    }, 4200);

    // 导航条 & 手机菜单
    $("#catnav").innerHTML =
      `<button type="button" class="catnav__link ${state.cat === "all" ? "active" : ""}" data-cat="all">${esc(t("navAll"))}</button>` +
      DATA.categories.map((c) => `<button type="button" class="catnav__link ${state.cat === c.id ? "active" : ""}" data-cat="${c.id}">${esc(state.lang === "zh" ? c.zh : c.en)}</button>`).join("") +
      `<a class="catnav__link catnav__link--accent" href="#lcl-section">${esc(t("navLcl"))}</a>` +
      `<a class="catnav__link catnav__link--accent" href="#partner-section">${esc(t("navPartner"))}</a>`;

    $("#menuBody").innerHTML =
      `<a class="menu-cat" href="#catalog-section" data-cat-jump="all">${esc(t("navAll"))} <small>${DATA.products.length}</small></a>` +
      DATA.categories.map((c) => `<a class="menu-cat" href="#catalog-section" data-cat-jump="${c.id}">${esc(state.lang === "zh" ? c.zh : c.en)}</a>`).join("") +
      `<a class="menu-cat" href="#lcl-section">${esc(t("navLcl"))} →</a>` +
      `<a class="menu-cat" href="#partner-section">${esc(t("navPartner"))} →</a>`;
  }

  function renderFooter() {
    $("#footer").innerHTML = `
      <div class="container">
        <div class="footer__grid">
          <div>
            <div class="logo" style="margin-bottom:10px">
              <svg class="logo__mark" viewBox="0 0 48 48" aria-hidden="true" style="width:32px;height:32px">
                <polygon points="24,3 41,11 43,32 24,45 5,32 7,11" fill="#0d182e" stroke="#06b6d4" stroke-width="2.4" stroke-linejoin="round" />
                <path d="M11 20 L24 16 L37 20 L34 26 L24 23.5 L14 26 Z" fill="#fbbf24" />
                <path d="M15 32 L24 36.5 L33 32" fill="none" stroke="#22d3ee" stroke-width="2.4" stroke-linecap="round" />
              </svg>
              <span class="logo__text"><b>PACIFIC RIM</b><small>${esc(t("brandSub"))}</small></span>
            </div>
            <p class="muted small" style="max-width:360px">${esc(t("footerDesc"))}</p>
            <p class="muted small">${esc(t("demoDisclaimer"))}</p>
          </div>
          <div>
            <h4>${esc(t("navAll"))}</h4>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13.5px">
              ${DATA.categories.map((c) => `<a href="#catalog-section" data-cat-jump="${c.id}">${esc(state.lang === "zh" ? c.zh : c.en)}</a>`).join("")}
            </div>
          </div>
          <div>
            <h4>${esc(t("footerPay"))}</h4>
            <div class="paychips">
              <span>M-SELEN</span><span>BSP Bank</span><span>Cash (Honiara)</span><span>USD Wire TT</span><span>RMB Alipay/WeChat</span>
            </div>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} PACIFIC RIM Supply Chain Demo</span>
          <span class="demo-pill">${esc(t("footerDemo"))}</span>
        </div>
      </div>`;
  }

  /* ---------------- 渲染主页面 ---------------- */
  function renderCatalogGrid() {
    let list = DATA.products.slice();
    if (state.cat !== "all") list = list.filter((p) => p.cat === state.cat);
    if (state.mode === "group") list = list.filter((p) => p.mode === "both");
    if (state.mode === "b2b") list = list.filter((p) => p.mode === "b2b" || p.mode === "both");
    if (state.mode === "service") list = list.filter((p) => p.mode === "service");

    if (state.sort === "low") list.sort((a, b) => a.retailUsd - b.retailUsd);
    else if (state.sort === "save") list.sort((a, b) => (b.retailUsd - b.wholesaleUsd) / b.retailUsd - (a.retailUsd - a.wholesaleUsd) / a.retailUsd);

    $("#productGrid").innerHTML = list.map((p) => `
      <article class="card ${p.mode === "service" ? "card--service" : ""}">
        <div class="card__media">
          <span class="card__tag ${p.badge === "B2B" || p.badge === "LCL" ? "card__tag--warm" : ""}">${esc(p.badge)}</span>
          <span class="card__mode">${esc(p.sku)}</span>
          <img src="${p.img}" alt="${esc(p.title[state.lang])}" loading="lazy" />
        </div>
        <div class="card__body">
          <div class="card__meta">
            <span>${esc(catName(p.cat))}</span>
            <span>${p.cbm} CBM/${esc(p.unit[state.lang])}</span>
          </div>
          <h3 class="card__title" data-quick="${p.id}">${esc(p.title[state.lang])}</h3>
          <p class="card__desc">${esc(p.shortDesc[state.lang])}</p>
          <div class="price-box">
            <div class="price-row">
              <span class="price-row__lbl">${esc(t("retailLbl"))}</span>
              <span class="price-row__val">${money(p.retailUsd)}</span>
            </div>
            <div class="price-b2b">
              <span>${esc(t("wholesaleLbl"))} (${esc(t("moqPrefix"))} ${p.moq}+)</span>
              <b>${money(p.wholesaleUsd)}</b>
            </div>
            <div class="card__foot">
              <button type="button" class="btn btn--primary btn--sm" data-add="${p.id}">${icon("bag")} ${esc(t("addBtn"))}</button>
              <button type="button" class="btn btn--ghost btn--sm" data-quick="${p.id}">${icon("eye")} ${esc(t("viewBtn"))}</button>
            </div>
          </div>
        </div>
      </article>`).join("");
    hydrateIcons($("#productGrid"));
  }

  function renderMechStage() {
    const bayIdx = Math.max(0, MECH_BAYS.findIndex((b) => b.id === state.bay));
    const bay = MECH_BAYS[bayIdx] || MECH_BAYS[0];
    const eraBays = MECH_BAYS.filter((b) => b.era === bay.era);
    const p = byId.get(bay.pid) || DATA.products[0];
    const mount = $("#mechHeroMount");
    if (!mount || !p) return;

    const hudLeft = `
      <div class="hud-box hud-box--left">
        <div class="hud-box__kicker">${esc(t("hudArmor"))} · ${esc(bay.code)}</div>
        <div class="hud-box__title">${esc(bay.leftTitle[state.lang])}</div>
        <div class="hud-box__desc">${esc(bay.leftDesc[state.lang])}</div>
      </div>`;
    const hudTr = `
      <div class="hud-box hud-box--tr">
        <div class="hud-box__kicker">${esc(t("hudPrice"))} · ${esc(p.sku)}</div>
        <div class="hud-box__title">${esc(p.title[state.lang])}</div>
        <div class="hud-price-line"><span>${esc(t("retailLbl"))}:</span><b>${money(p.retailUsd)}</b></div>
        <div class="hud-price-line hud-price-line--gold"><span>${esc(t("wholesaleLbl"))} (${p.moq}+):</span><b>${money(p.wholesaleUsd)}</b></div>
      </div>`;
    const hudMr = `
      <div class="hud-box hud-box--mr">
        <div class="hud-box__kicker">${esc(t("hudShip"))}</div>
        <div class="hud-box__title">${p.cbm} CBM / ${esc(p.unit[state.lang])}</div>
        <div class="hud-box__desc">${esc(bay.shipDesc[state.lang])}</div>
      </div>`;

    mount.innerHTML = `
      <div class="bay-header">
        <div class="bay-header__info">
          <span class="eyebrow"><b>${esc(t("eyebrowTag"))}</b> ${esc(t("eyebrowText"))}</span>
          <h1>${t("heroTitle")}</h1>
          <p class="hero__lead">${esc(t("heroLead"))}</p>
        </div>
        <div class="bay-header__right">
          <div class="hero__cta">
            <a class="btn btn--primary btn--sm" href="#catalog-section">${icon("bag")} ${esc(t("heroBtnShop"))}</a>
            <a class="btn btn--warm btn--sm" href="#lcl-section">${icon("calc")} ${esc(t("heroBtnCalc"))}</a>
          </div>
          <div class="era-tabs" role="tablist" aria-label="Film Era Selector">
            <button type="button" class="era-tab ${bay.era === 1 ? "active" : ""}" data-era="1">${esc(t("era1"))}</button>
            <button type="button" class="era-tab ${bay.era === 2 ? "active" : ""}" data-era="2">${esc(t("era2"))}</button>
          </div>
          <div class="bay-tabs" id="bayTabs" role="tablist" aria-label="Jaeger Bay Selector">
            ${eraBays.map((b) => `
              <button type="button" class="bay-tab ${b.id === bay.id ? "active" : ""}" data-bay="${b.id}" style="--bay-accent:${b.rim}">
                <i></i><span>${esc(b.tab[state.lang])}</span>
              </button>`).join("")}
          </div>
        </div>
      </div>

      <div class="shatterdome-stage stage--${bay.id} stage--era${bay.era}" id="shatterStage" style="--bay-rim:${bay.rim};--bay-holo:${bay.holo}">
        <!-- Z-1: 机库底图 + 氛围染色 + 比例尺直升机 + 机甲代号水印 -->
        <div class="stage-layer stage-bg">
          <img src="${bay.stageImg}" alt="Pacific Rim Shatterdome Mech Bay" class="stage-bg__img" />
          <div class="stage-tint"></div>
          <div class="stage-watermark">${esc(bay.watermark)}</div>
          <svg class="scale-chopper scale-chopper--l" viewBox="0 0 64 28" aria-hidden="true">
            <path d="M8 10h36M26 10v4M18 15h18l8 5H20zM44 18h14l4-4v6h-18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="scale-chopper scale-chopper--r" viewBox="0 0 64 28" aria-hidden="true">
            <path d="M18 10h36M36 10v4M26 15h18l-8 5H18zM18 18H4l-4-4v6h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>

        <!-- Z-2: 掌心动态旋转全息雷达底座 + 能量光柱 -->
        <div class="stage-layer stage-holo">
          <div class="holo-beam"></div>
          <div class="holo-pedestal">
            <svg viewBox="0 0 320 320" aria-hidden="true">
              <circle cx="160" cy="160" r="144" fill="none" stroke="var(--bay-holo)" stroke-width="2" stroke-dasharray="18 10" class="spin-cw"/>
              <circle cx="160" cy="160" r="112" fill="none" stroke="var(--bay-rim)" stroke-width="1.8" stroke-dasharray="8 8" class="spin-ccw"/>
              <circle cx="160" cy="160" r="72" fill="none" stroke="var(--bay-holo)" stroke-width="1.5" stroke-opacity="0.7"/>
            </svg>
          </div>
        </div>

        <!-- Z-3: 中央悬浮透明商品 + 45° 战术引线 + 3 枚桌面活体 HUD 参数框 -->
        <div class="stage-layer stage-core">
          <div class="stage-mode-pill"><i></i> ${esc(bay.mode[state.lang])}</div>
          <div class="stage-product" data-quick="${p.id}" title="${esc(p.title[state.lang])}">
            <img src="${bay.cutout}" alt="${esc(p.title[state.lang])}" />
          </div>
          <svg class="stage-leaders" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="315,245 365,245 415,325" fill="none" stroke="var(--bay-holo)" stroke-width="1.8"/>
            <circle cx="415" cy="325" r="4" fill="var(--bay-holo)"/>
            <polyline points="680,205 632,205 582,312" fill="none" stroke="var(--bay-rim)" stroke-width="1.8"/>
            <circle cx="582" cy="312" r="4" fill="var(--bay-rim)"/>
            <polyline points="680,365 628,365 588,350" fill="none" stroke="var(--bay-holo)" stroke-width="1.8"/>
            <circle cx="588" cy="350" r="4" fill="var(--bay-holo)"/>
          </svg>
          ${hudLeft}
          <div class="hud-right-stack">${hudTr}${hudMr}</div>
        </div>

        <!-- Z-4: 前景机械护持扫描边框 + 序号 + 左右切换 + 底部活体神经元连接按钮 -->
        <div class="stage-layer stage-fg">
          <div class="stage-scanlines"></div>
          <div class="stage-counter">${bayIdx + 1} / ${MECH_BAYS.length}</div>
          <button type="button" class="stage-nav stage-nav--prev" data-bay-nav="-1" aria-label="Previous Jaeger">&#8249;</button>
          <button type="button" class="stage-nav stage-nav--next" data-bay-nav="1" aria-label="Next Jaeger">&#8250;</button>
          <div class="stage-cta">
            <button type="button" class="btn-drift" data-drift-add="${p.id}">
              <span class="btn-drift__clamp btn-drift__clamp--l"></span>
              <span class="btn-drift__text">
                <b>${esc(t("driftReady"))}</b>
                <small>${esc(p.title[state.lang])} · ${money(p.retailUsd)}</small>
              </span>
              <span class="btn-drift__clamp btn-drift__clamp--r"></span>
            </button>
            <button type="button" class="btn-drift-moq" data-add-moq="${p.id}">${esc(t("driftMoq"))} (${p.moq}+ · ${money(p.wholesaleUsd)})</button>
          </div>
        </div>
      </div>

      <!-- 手机端紧贴展台下方的清晰参数栏与操作按钮 -->
      <div class="mobile-hud-panel">
        <div class="mobile-hud-grid">
          <div class="hud-box hud-box--static">
            <div class="hud-box__kicker">${esc(bay.code)} · ${esc(p.sku)}</div>
            <div class="hud-box__title">${esc(bay.leftTitle[state.lang])}</div>
            <div class="hud-box__desc">${esc(bay.leftDesc[state.lang])}</div>
          </div>
          <div class="hud-box hud-box--static">
            <div class="hud-box__kicker">${esc(t("hudPrice"))}</div>
            <div class="hud-price-line"><span>${esc(t("retailLbl"))}:</span><b>${money(p.retailUsd)}</b></div>
            <div class="hud-price-line hud-price-line--gold"><span>${esc(t("wholesaleLbl"))} (${p.moq}+):</span><b>${money(p.wholesaleUsd)}</b></div>
            <div class="muted small" style="margin-top:4px">${p.cbm} CBM / ${esc(p.unit[state.lang])}</div>
          </div>
        </div>
        <div class="mobile-drift-actions">
          <button type="button" class="btn-drift btn-drift--mobile" data-drift-add="${p.id}">
            <span class="btn-drift__text">
              <b>${esc(t("driftReady"))}</b>
              <small>${esc(p.title[state.lang])} · ${money(p.retailUsd)}</small>
            </span>
          </button>
          <button type="button" class="btn btn--warm btn--sm btn--block" data-add-moq="${p.id}">${esc(t("driftMoq"))} (${p.moq}+ · ${money(p.wholesaleUsd)})</button>
        </div>
      </div>
    `;
    bindStageParallax();
    const tabsEl = $("#bayTabs");
    const activeTab = tabsEl?.querySelector(".bay-tab.active");
    if (tabsEl && activeTab) {
      const targetLeft = activeTab.offsetLeft - (tabsEl.clientWidth - activeTab.clientWidth) / 2;
      tabsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }

  function stepMechBay(delta) {
    const idx = Math.max(0, MECH_BAYS.findIndex((b) => b.id === state.bay));
    const next = (idx + delta + MECH_BAYS.length) % MECH_BAYS.length;
    state.bay = MECH_BAYS[next].id;
    renderMechStage();
  }

  function bindStageParallax() {
    const stage = $("#shatterStage");
    if (!stage) return;
    let tx = 0, ty = 0;
    stage.addEventListener("touchstart", (e) => {
      if (!e.touches?.[0]) return;
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (!e.changedTouches?.[0]) return;
      const dx = e.changedTouches[0].clientX - tx;
      const dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        stepMechBay(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    if (!matchMedia("(hover: hover)").matches) return;
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stage.style.setProperty("--px", x.toFixed(3));
      stage.style.setProperty("--py", y.toFixed(3));
    });
    stage.addEventListener("mouseleave", () => {
      stage.style.setProperty("--px", "0");
      stage.style.setProperty("--py", "0");
    });
  }

  function renderApp() {
    $("#app").innerHTML = `
      <section class="shatterdome-hero">
        <div class="container" id="mechHeroMount"></div>
      </section>

      <section class="section" style="padding-top:16px">
        <div class="container trust">
          ${t("trust").map(([ico, ttl, sub]) => `
            <div class="trust__item">
              <span class="trust__ico">${icon(ico)}</span>
              <div><b>${esc(ttl)}</b><span>${esc(sub)}</span></div>
            </div>`).join("")}
        </div>
      </section>

      <section class="section section--soft" id="catalog-section">
        <div class="container">
          <div class="section__head">
            <div><h2>${esc(t("catTitle"))}</h2><p>${esc(t("catSub"))}</p></div>
          </div>
          <div class="toolbar">
            <div class="tabs" id="catTabs">
              <button type="button" class="chip ${state.cat === "all" ? "active" : ""}" data-cat="all">${esc(t("navAll"))} <small>${DATA.products.length}</small></button>
              ${DATA.categories.map((c) => {
                const cnt = DATA.products.filter((p) => p.cat === c.id).length;
                return `<button type="button" class="chip ${state.cat === c.id ? "active" : ""}" data-cat="${c.id}">${esc(state.lang === "zh" ? c.zh : c.en)} <small>${cnt}</small></button>`;
              }).join("")}
            </div>
            <div class="toolbar__row">
              <div class="tabs" id="modeTabs">
                ${[["all", t("modeAll")], ["group", t("modeGroup")], ["b2b", t("modeB2b")], ["service", t("modeService")]].map(([m, lbl]) => `
                  <button type="button" class="chip ${state.mode === m ? "active" : ""}" data-mode="${m}">${esc(lbl)}</button>`).join("")}
              </div>
              <select class="select" id="sortSelect" aria-label="Sort">
                <option value="featured" ${state.sort === "featured" ? "selected" : ""}>${esc(t("sortFeatured"))}</option>
                <option value="low" ${state.sort === "low" ? "selected" : ""}>${esc(t("sortLow"))}</option>
                <option value="save" ${state.sort === "save" ? "selected" : ""}>${esc(t("sortSave"))}</option>
              </select>
            </div>
          </div>
          <div class="grid" id="productGrid"></div>
        </div>
      </section>

      <section class="section" id="lcl-section">
        <div class="container">
          <div class="section__head">
            <div><h2>${esc(t("lclTitle"))}</h2><p>${esc(t("lclSub"))}</p></div>
          </div>
          <div class="lcl-grid">
            <div class="steps-4">
              ${t("lclSteps").map(([num, ttl, desc]) => `
                <div class="step-card">
                  <span class="step-card__num">${num}</span>
                  <h4>${esc(ttl)}</h4>
                  <p>${esc(desc)}</p>
                </div>`).join("")}
            </div>
            <div class="calc-panel">
              <div class="calc-hud">
                <svg class="calc-hud__reactor" viewBox="0 0 36 36" aria-hidden="true">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#06b6d4" stroke-width="2" stroke-dasharray="6 4"/>
                  <circle cx="18" cy="18" r="6" fill="#f59e0b"/>
                </svg>
                <span>${esc(t("calcHud"))}</span>
              </div>
              <h3>${esc(t("calcTitle"))}</h3>
              <p class="muted small">${esc(t("calcNote"))}</p>
              <div class="calc-inputs">
                <div class="field"><label>${esc(t("calcL"))}</label><input id="cL" type="number" min="1" value="60"></div>
                <div class="field"><label>${esc(t("calcW"))}</label><input id="cW" type="number" min="1" value="40"></div>
                <div class="field"><label>${esc(t("calcH"))}</label><input id="cH" type="number" min="1" value="50"></div>
                <div class="field"><label>${esc(t("calcBox"))}</label><input id="cN" type="number" min="1" value="5"></div>
              </div>
              <div class="calc-result">
                <div><span>${esc(t("calcVolLbl"))}</span><b id="calcCbmOut">0.600 CBM</b></div>
                <div><span>${esc(t("calcFeeLbl"))}</span><b class="gold" id="calcFeeOut">$177.00</b></div>
              </div>
              <div class="calc-btns">
                <a class="btn btn--wa btn--sm" id="calcWaBtn" target="_blank" rel="noopener" href="#">${icon("whatsapp")} ${esc(t("calcBtnWa"))}</a>
                <button type="button" class="btn btn--ms btn--sm" id="calcMsBtn">${icon("copy")} ${esc(t("calcBtnCopy"))}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--soft" id="partner-section">
        <div class="container">
          <div class="partner-box">
            <div>
              <h2>${esc(t("partnerTitle"))}</h2>
              <p class="muted" style="margin-top:8px">${esc(t("partnerSub"))}</p>
              <ul class="partner-list">
                ${t("partnerPoints").map((pt) => `<li>${icon("check")}<span>${esc(pt)}</span></li>`).join("")}
              </ul>
            </div>
            <form class="partner-form" id="partnerForm">
              <div class="field"><label>${esc(t("pName"))}</label><input name="name" required></div>
              <div class="field"><label>${esc(t("pCity"))}</label><input name="city" placeholder="Honiara"></div>
              <div class="field"><label>${esc(t("pRole"))}</label>
                <select name="role">${t("pRoles").map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join("")}</select>
              </div>
              <div class="field"><label>${esc(t("pContact"))}</label><input name="contact" required placeholder="+677 / WhatsApp"></div>
              <div class="field full"><label>${esc(t("pNote"))}</label><textarea name="note"></textarea></div>
              <div class="full"><button class="btn btn--primary btn--block" type="submit">${esc(t("pSubmit"))}</button></div>
              <div class="full" id="partnerOut" hidden></div>
            </form>
          </div>
        </div>
      </section>
    `;

    hydrateIcons($("#app"));
    renderMechStage();
    renderCatalogGrid();
    updateCalc();
    bindMainEvents();
  }

  function updateCalc() {
    const l = Math.max(1, +$("#cL").value || 0);
    const w = Math.max(1, +$("#cW").value || 0);
    const h = Math.max(1, +$("#cH").value || 0);
    const n = Math.max(1, +$("#cN").value || 0);
    const cbm = (l * w * h / 1000000) * n;
    const billCbm = Math.max(cbm, MIN_CBM);
    const feeUsd = billCbm * FREIGHT_RATE;
    $("#calcCbmOut").textContent = `${cbm.toFixed(3)} CBM`;
    $("#calcFeeOut").textContent = money(feeUsd);
    const msg = `🚢 PACIFIC RIM LCL Freight Estimate\nCartons: ${n} (${l}×${w}×${h}cm)\nTotal Volume: ${cbm.toFixed(3)} CBM (Billable min ${MIN_CBM})\nEst. Freight (${state.curr}): ${money(feeUsd)}`;
    $("#calcWaBtn").href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
    $("#calcMsBtn").onclick = () => {
      navigator.clipboard?.writeText(msg).catch(() => {});
      toast(t("toastCopied"));
      window.open(CONTACT.messengerUrl, "_blank", "noopener");
    };
  }

  function bindMainEvents() {
    $$("#catTabs [data-cat]").forEach((b) => b.addEventListener("click", () => {
      state.cat = b.dataset.cat;
      syncHeader();
      $$("#catTabs [data-cat]").forEach((x) => x.classList.toggle("active", x.dataset.cat === state.cat));
      renderCatalogGrid();
    }));
    $$("#modeTabs [data-mode]").forEach((b) => b.addEventListener("click", () => {
      state.mode = b.dataset.mode;
      $$("#modeTabs [data-mode]").forEach((x) => x.classList.toggle("active", x.dataset.mode === state.mode));
      renderCatalogGrid();
    }));
    $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderCatalogGrid(); });
    ["#cL", "#cW", "#cH", "#cN"].forEach((id) => $(id).addEventListener("input", updateCalc));

    $("#partnerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const summary = `🤝 PACIFIC RIM Partner Inquiry\nName: ${f.get("name")}\nCity: ${f.get("city") || "Honiara"}\nRole: ${f.get("role")}\nContact: ${f.get("contact")}\nNotes: ${f.get("note") || "-"}`;
      const out = $("#partnerOut");
      out.hidden = false;
      out.innerHTML = `
        <div style="padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);font-size:12.5px">
          <div style="margin-bottom:8px;font-weight:700;color:var(--emerald)">✓ ${esc(t("toastPartnerOk"))}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <a class="btn btn--wa btn--sm" target="_blank" rel="noopener" href="https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(summary)}">${icon("whatsapp")} WhatsApp</a>
            <button type="button" class="btn btn--ms btn--sm" id="copyPartnerMs">${icon("copy")} Messenger</button>
          </div>
        </div>`;
      hydrateIcons(out);
      $("#copyPartnerMs").onclick = () => {
        navigator.clipboard?.writeText(summary).catch(() => {});
        toast(t("toastCopied"));
        window.open(CONTACT.messengerUrl, "_blank", "noopener");
      };
    });
  }

  /* ---------------- 抽屉与快速预览弹窗 ---------------- */
  function renderCart() {
    const m = cartMetrics();
    $("#cartHeadCount").textContent = m.count ? `(${m.count})` : "";
    const body = $("#cartBody"), foot = $("#cartFoot");
    if (!m.items.length) {
      body.innerHTML = `<div style="text-align:center;padding:48px 12px"><div style="font-size:36px;margin-bottom:8px">📦</div><h4>${esc(t("emptyCartTitle"))}</h4><p class="muted small">${esc(t("emptyCartSub"))}</p></div>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = m.items.map(({ p, q }) => {
      const isWh = q >= p.moq;
      const up = unitPrice(p, q);
      const saved = isWh ? (p.retailUsd - p.wholesaleUsd) * q : 0;
      const needMore = p.moq - q;
      return `
        <div class="line">
          <img src="${p.img}" alt="${esc(p.title[state.lang])}" />
          <div>
            <div class="line__name">${esc(p.title[state.lang])}</div>
            <div class="muted small">${esc(p.sku)} · ${money(up)}/${esc(p.unit[state.lang])}</div>
            <span class="line__tier ${isWh ? "" : "line__tier--ret"}">
              ${isWh ? `✓ ${esc(t("tierWh"))} ${money(saved)}` : esc(t("tierRet").replace("{n}", needMore))}
            </span>
            <div class="qty">
              <button type="button" data-dec="${p.id}" aria-label="Minus">${icon("minus")}</button>
              <input type="number" min="0" value="${q}" data-set="${p.id}" aria-label="Qty" />
              <button type="button" data-inc="${p.id}" aria-label="Plus">${icon("plus")}</button>
            </div>
          </div>
          <div class="line__right">
            <b>${money(up * q)}</b>
            <span class="muted small">${(p.cbm * q).toFixed(3)} CBM</span>
            <button type="button" class="line__rm" data-rm="${p.id}">×</button>
          </div>
        </div>`;
    }).join("");

    const pays = ["M-SELEN", "BSP Bank", "Cash on Pickup", "USD Wire TT"];
    foot.innerHTML = `
      <div class="sum"><span>${esc(t("subGoods"))}</span><b>${money(m.goodsUsd)}</b></div>
      <div class="sum"><span>${esc(t("subCbm"))}</span><b>${m.cbm.toFixed(3)} CBM</b></div>
      <div class="sum"><span>${esc(t("subFreight"))}</span><b>${money(m.freightUsd)}</b></div>
      <div class="sum sum--total"><span>${esc(t("subTotal"))}</span><b>${money(m.totalUsd)}</b></div>
      <div>
        <div class="muted small" style="margin-bottom:6px;font-weight:700">${esc(t("payPref"))}</div>
        <div class="pay-select">
          ${pays.map((py) => `<button type="button" class="pay-chip ${state.pay === py ? "active" : ""}" data-pay="${py}">${py}</button>`).join("")}
        </div>
      </div>
      <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(buildOrderText())}">${icon("whatsapp")} ${esc(t("btnWaOrder"))}</a>
      <button type="button" class="btn btn--ms btn--block" id="btnCopyMsOrder">${icon("copy")} ${esc(t("btnCopyMs"))}</button>
    `;
    hydrateIcons(body);
    hydrateIcons(foot);
  }

  function openQuickView(id) {
    const p = byId.get(id);
    if (!p) return;
    $("#modalCard").innerHTML = `
      <button type="button" class="icon-btn modal__close" data-close aria-label="Close">${icon("x")}</button>
      <div class="modal__media ${p.mode === "service" ? "modal__media--service" : ""}"><img src="${p.img}" alt="${esc(p.title[state.lang])}" /></div>
      <div class="modal__info">
        <div class="card__meta"><span>${esc(catName(p.cat))}</span><span>${esc(p.sku)}</span></div>
        <h2>${esc(p.title[state.lang])}</h2>
        <p class="muted small">${esc(p.shortDesc[state.lang])}</p>
        <ul class="spec-list">${p.specs[state.lang].map((sp) => `<li>${esc(sp)}</li>`).join("")}</ul>
        <div class="price-box" style="margin-top:6px">
          <div class="price-row"><span class="price-row__lbl">${esc(t("retailLbl"))}</span><span class="price-row__val">${money(p.retailUsd)}</span></div>
          <div class="price-b2b"><span>${esc(t("wholesaleLbl"))} (${esc(t("moqPrefix"))} ${p.moq}+)</span><b>${money(p.wholesaleUsd)} / ${esc(p.unit[state.lang])}</b></div>
          <div class="muted small">CBM: ${p.cbm} m³ / ${esc(p.unit[state.lang])}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">
          <button type="button" class="btn btn--ghost btn--sm" data-add="${p.id}">${esc(t("addSingle"))}</button>
          <button type="button" class="btn btn--warm btn--sm" data-add-moq="${p.id}">${esc(t("addMoq"))} (${p.moq})</button>
        </div>
      </div>`;
    hydrateIcons($("#modalCard"));
    openLayer($("#modal"));
  }

  /* ---------------- 即时搜索 ---------------- */
  function setupSearch() {
    const input = $("#searchInput"), panel = $("#searchPanel");
    const render = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { panel.classList.remove("open"); return; }
      const hits = DATA.products.filter((p) =>
        p.title.en.toLowerCase().includes(q) || p.title.zh.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) || catName(p.cat).toLowerCase().includes(q)
      ).slice(0, 6);
      panel.innerHTML = hits.length
        ? `<div class="sr-head">${hits.length} match${hits.length > 1 ? "es" : ""}</div>` +
          hits.map((p) => `<button type="button" class="sr-item" data-quick="${p.id}"><img src="${p.img}" alt=""><div class="sr-item__info"><div class="sr-item__name">${esc(p.title[state.lang])}</div><div class="muted small">${esc(p.sku)} · ${esc(t("moqPrefix"))} ${p.moq}+ ${money(p.wholesaleUsd)}</div></div><span class="sr-item__price">${money(p.retailUsd)}</span></button>`).join("")
        : `<div class="muted small" style="padding:14px;text-align:center">No items found for “${esc(q)}”</div>`;
      panel.classList.add("open");
    };
    input.addEventListener("input", render);
    input.addEventListener("focus", () => { if (input.value.trim()) render(); });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#search") && !e.target.closest("#searchBtnMobile")) {
        panel.classList.remove("open");
        $("#search").classList.remove("open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault(); $("#search").classList.add("open"); input.focus();
      }
      if (e.key === "Escape") { closeLayers(); panel.classList.remove("open"); }
    });
    $("#searchBtnMobile").addEventListener("click", () => {
      $("#search").classList.toggle("open");
      if ($("#search").classList.contains("open")) input.focus();
    });
  }

  /* ---------------- 全局事件代理 ---------------- */
  document.addEventListener("click", (e) => {
    const el = e.target;
    const catBtn = el.closest("#catnav [data-cat], [data-cat-jump]");
    if (catBtn) {
      state.cat = catBtn.dataset.cat || catBtn.dataset.catJump;
      closeLayers();
      syncHeader();
      $$("#catTabs [data-cat]").forEach((x) => x.classList.toggle("active", x.dataset.cat === state.cat));
      renderCatalogGrid();
      $("#catalog-section").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const currBtn = el.closest("[data-curr]");
    if (currBtn) {
      state.curr = currBtn.dataset.curr;
      localStorage.setItem("pr_curr", state.curr);
      syncHeader();
      renderMechStage();
      renderCatalogGrid();
      updateCalc();
      renderCart();
      return;
    }
    const eraBtn = el.closest("[data-era]");
    if (eraBtn) {
      const era = Number(eraBtn.dataset.era);
      const first = MECH_BAYS.find((b) => b.era === era);
      if (first) {
        state.bay = first.id;
        renderMechStage();
      }
      return;
    }
    const navBtn = el.closest("[data-bay-nav]");
    if (navBtn) {
      stepMechBay(Number(navBtn.dataset.bayNav) || 1);
      return;
    }
    const bayBtn = el.closest("[data-bay]");
    if (bayBtn) {
      state.bay = bayBtn.dataset.bay;
      renderMechStage();
      return;
    }
    const driftBtn = el.closest("[data-drift-add]");
    if (driftBtn) {
      const st = $("#shatterStage");
      if (st) {
        st.classList.add("charging");
        setTimeout(() => st.classList.remove("charging"), 620);
      }
      addToCart(driftBtn.dataset.driftAdd, 1);
      return;
    }
    const add = el.closest("[data-add]");
    if (add) { addToCart(add.dataset.add, 1); return; }
    const addMoq = el.closest("[data-add-moq]");
    if (addMoq) {
      const p = byId.get(addMoq.dataset.addMoq);
      if (p) { addToCart(p.id, p.moq); closeLayers(); openLayer($("#cartDrawer")); }
      return;
    }
    const qv = el.closest("[data-quick]");
    if (qv) { $("#searchPanel").classList.remove("open"); openQuickView(qv.dataset.quick); return; }
    const inc = el.closest("[data-inc]"), dec = el.closest("[data-dec]"), rm = el.closest("[data-rm]");
    if (inc) setCartQty(inc.dataset.inc, (state.cart[inc.dataset.inc] || 0) + 1);
    if (dec) setCartQty(dec.dataset.dec, (state.cart[dec.dataset.dec] || 0) - 1);
    if (rm) setCartQty(rm.dataset.rm, 0);
    const pay = el.closest("[data-pay]");
    if (pay) { state.pay = pay.dataset.pay; store.set("pr_pay", state.pay); renderCart(); return; }
    if (el.closest("#btnCopyMsOrder")) {
      navigator.clipboard?.writeText(buildOrderText()).catch(() => {});
      toast(t("toastCopied"));
      window.open(CONTACT.messengerUrl, "_blank", "noopener");
      return;
    }
    if (el.closest("[data-close]") || el.id === "scrim" || el.id === "modal") closeLayers();
  });

  document.addEventListener("change", (e) => {
    const s = e.target.closest("[data-set]");
    if (s) setCartQty(s.dataset.set, Math.max(0, parseInt(s.value, 10) || 0));
  });

  const toggleLang = () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    localStorage.setItem("pr_lang", state.lang);
    syncHeader();
    renderApp();
    renderFooter();
    renderCart();
  };
  $("#langBtn").addEventListener("click", toggleLang);
  $("#langBtnMobile").addEventListener("click", toggleLang);
  $("#themeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("pr_theme", state.theme);
    syncHeader();
  });
  $("#cartBtn").addEventListener("click", () => openLayer($("#cartDrawer")));
  $("#menuBtn").addEventListener("click", () => openLayer($("#menuDrawer")));
  window.addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 8), { passive: true });

  function preloadMechAssets() {
    const urls = [];
    MECH_BAYS.forEach((b) => { urls.push(b.stageImg, b.cutout); });
    const run = () => {
      urls.forEach((src) => { const im = new Image(); im.decoding = "async"; im.src = src; });
    };
    if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 1500 });
    else setTimeout(run, 500);
  }

  /* ---------------- 启动 ---------------- */
  $("#fabWhatsapp").href = `https://wa.me/${CONTACT.whatsapp}`;
  $("#fabMessenger").href = CONTACT.messengerUrl;
  hydrateIcons();
  syncHeader();
  renderApp();
  renderFooter();
  renderCart();
  setupSearch();
  preloadMechAssets();
})();
