/* =============================================================
 * STRIPE STUDIO · 三条纹智选 —— 数据层
 * 说明：本文件为作品演示用的「品牌公开知识库」结构化整理，
 * 非 adidas 官方数据接口；所有条目均附公开来源，具体信息以 adidas 官方渠道为准。
 * ============================================================= */

const KB_META = {
  name: 'adidas 品牌公开知识库（教学演示版）',
  version: 'v1.0 · 2026-12',
  disclaimer: '条目整理自 adidas 官方公开页面与新闻稿，仅用于本作品演示；不构成购买建议，价格、库存、活动以 adidas 官方渠道为准。'
};

/* ---------- 知识库条目 ---------- */
const KB = [
  {
    id: 'K01', cat: '品牌历史', title: '品牌创立与三条纹的诞生',
    keywords: ['创立','成立','1949','创始人','阿道夫','达斯勒','Herzogenaurach','黑措根奥拉赫','历史','三条纹','三道杠','起源'],
    content: '1949 年 8 月 18 日，Adi（Adolf）Dassler 在德国巴伐利亚州 Herzogenaurach 注册 "Adolf Dassler adidas Sportschuhfabrik"，带着 47 名员工开始新篇章。同年他注册了一双带有三条纹的鞋，"三条纹品牌"由此诞生；2024 年 adidas 迎来 75 周年。',
    source: 'adidas Group 官方历史页 / 75 周年新闻稿', url: 'https://www.adidas-group.com/en/about/history',
    tags: ['品牌','历史']
  },
  {
    id: 'K02', cat: '品牌历史', title: '1972 年三叶草 Trefoil 与 Originals 产品线',
    keywords: ['三叶草','trefoil','originals','1972','logo','标志','复古','经典','三条纹标志','产品线'],
    content: '1972 年 adidas 推出三叶草（Trefoil）标志，当时象征运动表现；如今三叶草主要用于 adidas Originals 系列，代表由运动与街头文化衍生出的生活方式与潮流服饰。Performance 产品线则使用三条纹（斜杠）性能标志。',
    source: 'adidas Group 官方历史页（The Trefoil is Born）', url: 'https://www.adidas-group.com/en/about/history',
    tags: ['品牌','标志','系列']
  },
  {
    id: 'K03', cat: '品牌历史', title: '1954 伯尔尼奇迹与足球基因',
    keywords: ['足球','1954','伯尔尼','世界杯','鞋钉','德国队','可换钉','足球鞋'],
    content: '1954 年世界杯决赛，西德队穿着 adidas 带可更换旋入式鞋钉的轻量足球鞋夺冠，史称"伯尔尼奇迹"。1970 年起 adidas 首次为 FIFA 世界杯提供官方比赛用球 Telstar，此后持续为世界杯提供官方比赛球。',
    source: 'adidas Group 官方历史页 / 75 周年新闻稿', url: 'https://www.adidas-group.com/en/media/press-releases/adidas-celebrates-75-years-of-innovation-and-sports-history',
    tags: ['品牌','足球','历史']
  },
  {
    id: 'K04', cat: '品牌历史', title: 'Samba：从冰地足球鞋到街头icon',
    keywords: ['samba','桑巴','德训鞋','1950','1972','复古鞋','街头','爆款','经典鞋'],
    content: 'Samba 最早于 1950 年推出，最初是为结冰、积雪场地设计的足球鞋；1972 年推出接近今日形态的版本，三段式鞋底带来灵活抓地。1990 年代被时尚圈接纳，如今成为常见的日常休闲鞋款。',
    source: 'adidas Group 官方历史页（A Football Boot with a Stylish Future）', url: 'https://www.adidas-group.com/en/about/history',
    tags: ['系列','复古','Originals']
  },
  {
    id: 'K05', cat: '品牌历史', title: '1967 年第一套运动服与运动生活化',
    keywords: ['运动服','tracksuit','1967','贝肯鲍尔','服装','生活化','apparel'],
    content: '1967 年 adidas 推出以 Franz Beckenbauer 命名的第一套运动服，开启服装业务；1980 年代 Run DMC 与 Superstar 鞋款把品牌带入嘻哈与生活方式领域，形成"运动表现 + 运动文化"的双线结构。',
    source: 'adidas Group 官方历史页 / 75 周年新闻稿', url: 'https://www.adidas-group.com/en/about/history',
    tags: ['品牌','历史','服饰']
  },
  {
    id: 'K06', cat: '产品科技', title: 'BOOST 中底缓震科技',
    keywords: ['boost','爆米花','缓震','中底','回弹','能量回馈','ultraboost','脚感'],
    content: 'BOOST 是 adidas 以发泡颗粒构成的中底缓震科技，官方表述侧重"能量回馈与即时舒适"；常见于 Ultraboost 等日常跑与能量跑鞋款。ULTRABOOST LIGHT 使用更轻的 Light BOOST。',
    source: 'adidas 官方商城 Ultraboost 商品页 / adidas 跑鞋选购指南', url: 'https://www.adidas.com/bh/en/ultraboost-1.0-shoes/HR0066.html',
    tags: ['科技','跑鞋','缓震']
  },
  {
    id: 'K07', cat: '产品科技', title: 'PRIMEKNIT 针织鞋面',
    keywords: ['primeknit','针织','鞋面','透气','包裹','贴合','压脚背','袜套'],
    content: 'PRIMEKNIT 为针织鞋面技术，官方强调"随足而动"的贴合与包裹，延展性有助于减轻压脚背与长距离肿胀带来的不适；常与 BOOST、4D 中底搭配使用。',
    source: 'adidas 官方商城商品页 / adidas 跑鞋选购指南', url: 'https://www.adidas.com.cn/item/FZ0596',
    tags: ['科技','鞋面']
  },
  {
    id: 'K08', cat: '产品科技', title: 'Lightstrike / Lightstrike Pro 与 adizero 竞速',
    keywords: ['lightstrike','adizero','竞速','轻量','马拉松','pb','碳板','energy rods','推进','比赛'],
    content: 'adizero 系列面向竞速训练与比赛，中底采用 Lightstrike 类材质兼顾轻量与稳定；Energy Rods 玻纤条用于支撑发力点。adidas 官方资料提到 Adizero Adios Pro Evo 1 为 138 克的超轻竞速跑鞋。',
    source: 'adidas 跑鞋选购指南（台湾官方）/ adidas Group 75 周年新闻稿', url: 'https://www.adidas.com.tw/page/Running_2024',
    tags: ['科技','跑鞋','竞速']
  },
  {
    id: 'K09', cat: '产品科技', title: '4D / 4DFWD 格状中底',
    keywords: ['4d','4dfwd','格状','中底','打印','推进','科技控','结构'],
    content: 'adidas 4D 为格状（网格）中底，官方描述为兼顾结构感与舒适性；4DFWD 系列的立体中底结构意在把垂直受力转化为向前推进力，常见于 4DFWD、4D PARLEY 等鞋款。',
    source: 'adidas 中国官方商城 4D PARLEY 商品页 / adidas 跑鞋选购指南', url: 'https://www.adidas.com.cn/item/FZ0596',
    tags: ['科技','中底']
  },
  {
    id: 'K10', cat: '产品科技', title: 'Continental 马牌橡胶与 Traxion 外底',
    keywords: ['continental','马牌','外底','抓地','防滑','traxion','雨天','湿地','户外'],
    content: 'Continental™ 马牌橡胶外底官方表述为在干湿条件下提供抓地力；TERREX 户外线还使用 Traxion 外底以应对不同路面。Stretchweb 网格橡胶外底常见于 BOOST 鞋款。',
    source: 'adidas 官方商城商品页（Ultraboost / TERREX Free Hiker）', url: 'https://www.adidas.com.cn/item/EF0347',
    tags: ['科技','外底','户外']
  },
  {
    id: 'K11', cat: '产品科技', title: 'DREAMSTRIKE+ 与 SUPERNOVA 日常跑',
    keywords: ['supernova','dreamstrike','日常跑','初中阶','支撑','稳定','入门跑鞋','support rods'],
    content: '官方跑鞋选购指南把跑鞋分为日常跑、竞速训练、能量畅跑、动能推进等类别。SUPERNOVA RISE / STRIDE 面向初中阶日常跑者，DREAMSTRIKE+ 中底强调柔弹与支撑，RISE 使用 SUPPORT RODS 仿爪型结构支撑足底。',
    source: 'adidas 跑鞋选购指南（台湾官方）', url: 'https://www.adidas.com.tw/page/Running_2024',
    tags: ['科技','跑鞋','入门']
  },
  {
    id: 'K12', cat: '产品科技', title: 'GORE-TEX 与 TERREX 户外线',
    keywords: ['gore-tex','terrex','户外','防水','徒步','登山','风雨','free hiker'],
    content: 'TERREX 为 adidas 户外产品线，涵盖徒步、越野等场景；官方页面强调 Primeknit 贴合、BOOST 中底与 Continental™ / Traxion 外底的组合。涉及防水等级等功能性数据，官方提示基于实验室样品检测，以实物与商品详情为准。',
    source: 'adidas 中国官方商城 TERREX Free Hiker PARLEY 商品页', url: 'https://www.adidas.com.cn/item/EF0347',
    tags: ['科技','户外']
  },
  {
    id: 'K13', cat: '经典系列', title: 'Ultraboost 系列定位',
    keywords: ['ultraboost','能量跑','日常','通勤','boost','推荐','系列'],
    content: '官方选购指南把 ULTRABOOST 归入"跑步训练 / 能量畅跑"，面向追求高回馈脚感的用户；常见组合为 BOOST（或 Light BOOST）中底 + PRIMEKNIT 鞋面 + 马牌大底。',
    source: 'adidas 跑鞋选购指南（台湾官方）', url: 'https://www.adidas.com.tw/page/Running_2024',
    tags: ['系列','跑鞋','通勤']
  },
  {
    id: 'K14', cat: '经典系列', title: 'Stan Smith / Superstar / Gazelle 经典鞋款',
    keywords: ['stan smith','superstar','gazelle','贝壳头','小白鞋','经典','originals','复古'],
    content: 'Superstar 因 1980 年代 Run DMC 的《My adidas》成为生活方式文化符号；Stan Smith、Gazelle 与 Samba 同属 adidas Originals 常被讨论的经典复古线，主打日常穿搭而非专业运动表现。',
    source: 'adidas Group 75 周年新闻稿 / 官方历史页', url: 'https://www.adidas-group.com/en/media/press-releases/adidas-celebrates-75-years-of-innovation-and-sports-history',
    tags: ['系列','Originals','穿搭']
  },
  {
    id: 'K15', cat: '可持续', title: 'Parley Ocean Plastic 与 Primeblue',
    keywords: ['parley','环保','可持续','海洋塑料','回收','再生','primeblue','塑料废弃物','绿色'],
    content: 'adidas 与 Parley for the Oceans 合作，使用 Parley Ocean Plastic™ 纱线：原料来自岛屿、海滩、沿海社区回收的塑料废弃物。官方商品页说明部分鞋面纱线至少含 50% Parley Ocean Plastic，其余为再生聚酯；Primeblue 为不含原生聚酯纤维的环保纱线。',
    source: 'adidas 官方商城商品页（Ultraboost 1.0 / 4D PARLEY）', url: 'https://www.adidas.com/bh/en/ultraboost-1.0-shoes/HR0066.html',
    tags: ['可持续','材质']
  },
  {
    id: 'K16', cat: '会员与服务', title: 'adiClub 会员体系',
    keywords: ['adiclub','会员','积分','权益','注册','app','社群','等级'],
    content: 'adiClub 是 adidas 官方会员体系，官方商城页面以 "ADICLUB IS HERE" 展示，会员可获取专属内容与活动权益（具体权益与等级规则以 adidas 官方 App / 商城当前说明为准）。',
    source: 'adidas 官方商城（adiClub 页面提示）', url: 'https://www.adidas.com/bh/en/ultraboost-1.0-shoes/HR0066.html',
    tags: ['会员','服务']
  },
  {
    id: 'K17', cat: '会员与服务', title: '官方商城尺码命名规则与选购提示',
    keywords: ['尺码','码数','偏大','偏小','size','2024','版型','试穿','选码'],
    content: 'adidas 中国官方商城提示：2024 年起调整线上尺码命名规则，逐步去除尺码旁的 "A"/"J" 版型标识；因版型不同，相同尺码的不同商品可能存在尺寸差异，选购前应以每件商品详情页的尺码表为准。功能性数据多基于实验室样品检测，以实物为准。',
    source: 'adidas 中国官方商城商品详情页通用提示', url: 'https://www.adidas.com.cn/item/FZ0596',
    tags: ['服务','尺码']
  },
  {
    id: 'K18', cat: '会员与服务', title: '退换货与购买渠道的诚信提示',
    keywords: ['退货','退款','换货','7天','无理由','渠道','正品','鉴定','官方渠道','包装'],
    content: 'adidas 中国官方商城说明：办理 7 天无理由退货需保持商品本体、原包装（含鞋盒）、配件（吊牌/合格证/标签）与赠品完好齐全；商品信息仅供参考，以实物为准。划线价（若有）为建议零售价而非法律意义上的原价。建议通过 adidas 官方商城、官方 App 及授权门店购买。',
    source: 'adidas 中国官方商城商品详情页通用提示', url: 'https://www.adidas.com.cn/item/FZ0596',
    tags: ['服务','诚信']
  },
  {
    id: 'K19', cat: '诚信边界', title: 'Yeezy 合作已终止（不推销停产联名）',
    keywords: ['yeezy','椰子','侃爷','kanye','ye','联名','停产','终止合作'],
    content: 'adidas 于 2022 年 10 月 25 日发布官方新闻稿，宣布立即终止与 Ye（Kanye West）的合作，停止生产 Yeezy 品牌产品并停止相关付款，同时说明仍拥有合作期内既有设计的所有权。因此本服务站不会推荐或为该联名系列引流；如需了解历史存档信息，建议查阅 adidas 官方新闻稿。',
    source: 'adidas Group 官方新闻稿：adidas terminates partnership with Ye immediately（2022-10-25）', url: 'https://company.adidas.com/en/media/press-releases/adidas-terminates-partnership-with-ye-immediately',
    tags: ['诚信','边界']
  },
  {
    id: 'K20', cat: '诚信边界', title: '不编造价格、折扣与库存',
    keywords: ['价格','多少钱','折扣','优惠','促销','库存','有货','便宜','最低价','代购','优惠券'],
    content: '本服务站的知识库仅收录品牌公开的产品与历史信息，不接入实时价格、促销与库存系统。任何关于"多少钱、有没有货、能不能打折"的问题都应以 adidas 官方商城 / App 与授权门店的实时页面为准；本站不会生成未经核实的价格、折扣码或库存承诺。',
    source: '本作品服务边界声明 / adidas 官方商城价格说明', url: 'https://www.adidas.com.cn/item/FZ0596',
    tags: ['诚信','边界','价格']
  },
  {
    id: 'K21', cat: '场景选购', title: '按运动场景选择产品线的思路',
    keywords: ['怎么选','选购','推荐','场景','跑步','通勤','训练','健身房','足球','穿搭','入门','选择'],
    content: '官方跑鞋指南建议按使用目的区分：日常跑 / 初中阶可选 SUPERNOVA；竞速与破 PB 看 adizero；追求高回馈脚感看 ULTRABOOST；科技控与推进感看 4DFWD。Originals 三叶草线（Samba / Gazelle / Stan Smith / Superstar）侧重日常穿搭与街头风格；户外徒步看 TERREX。',
    source: 'adidas 跑鞋选购指南（台湾官方）/ adidas Group 官方历史页', url: 'https://www.adidas.com.tw/page/Running_2024',
    tags: ['场景','选购']
  },
  {
    id: 'K22', cat: '场景选购', title: '品牌精神与价值主张',
    keywords: ['impossible is nothing','没有不可能','品牌精神','口号','理念','价值主张','定位','slogan','广告语'],
    content: 'adidas 长期以 "Impossible is Nothing" 作为被广泛认知的品牌主张，创始人 Adi Dassler 的核心信条是"为运动员提供尽可能好的装备"（Only the Best for the Athlete）——通过倾听运动员反馈持续改进产品，这一"以使用者为中心"的思路也是本服务站的设计原点。',
    source: 'adidas Group 官方历史页（Only the Best for the Athlete / 品牌故事）', url: 'https://www.adidas-group.com/en/about/history',
    tags: ['品牌','理念']
  },
  {
    id: 'K23', cat: '场景选购', title: '清洗与日常养护的稳妥做法',
    keywords: ['清洗','保养','洗鞋','护理','收纳','发黄','针织','怎么洗'],
    content: '对于 PRIMEKNIT 针织与 BOOST 中底等结构，稳妥做法是遵循商品吊牌与官方护理说明、避免高温烘干与暴晒、以软布与中性清洁剂局部清理并自然阴干。知识库不提供未经官方确认的"偏方"，以免影响材质与售后权益。',
    source: '本作品基于官方商品页材质信息的保守建议（具体以商品护理标签为准）', url: 'https://www.adidas.com.cn/item/FZ0596',
    tags: ['服务','养护']
  },
  {
    id: 'K24', cat: '诚信边界', title: '服务范围与转人工路径',
    keywords: ['人工','客服','投诉','转人工','联系','范围','能做什么','隐私','医疗','伤病'],
    content: '本服务站可回答品牌历史、产品科技、系列定位、场景选购思路、可持续材质、会员与服务规则等公开知识类问题；不提供医疗/伤病诊断、真伪鉴定、竞品对比结论、投资与价格预测。超出范围时会明确拒答并给出转人工入口，由品牌官方客服或门店人员跟进。',
    source: '本作品服务边界声明', url: '',
    tags: ['诚信','边界','服务']
  }
];

/* ---------- 同义词 / 意图扩展 ---------- */
const SYNONYMS = {
  '椰子': ['yeezy','侃爷','ye'], '侃爷': ['yeezy','椰子','ye'],
  '爆米花': ['boost','中底','缓震'], '三条杠': ['三条纹','三道杠'],
  '三道杠': ['三条纹','三条杠'], 'logo': ['三叶草','标志','trefoil'],
  '德训': ['samba','桑巴'], '贝壳头': ['superstar'],
  '马牌': ['continental','外底','抓地'], '防水': ['gore-tex','terrex','户外'],
  '新手': ['入门','初中阶','supernova'], '破pb': ['竞速','adizero','lightstrike'],
  '环保': ['parley','可持续','再生','primeblue'], '海洋塑料': ['parley','primeblue'],
  '便宜': ['价格','折扣','优惠'], '有货': ['库存','价格'],
  '洗': ['清洗','保养','护理'], '偏码': ['尺码','版型'],
  '怎么买': ['渠道','官方商城',' adiClub '], '正品': ['渠道','鉴定','官方商城'],
  '跑步': ['跑鞋','adizero','supernova','ultraboost','场景'],
  '通勤': ['穿搭','ultraboost','originals','场景'],
  '穿搭': ['originals','samba','gazelle','stan smith','场景'],
  '户外': ['terrex','gore-tex','徒步'],
  '会员': ['adiclub','积分','权益'],
  '历史': ['1949','创立','三条纹','1972'],
  '科技': ['boost','primeknit','lightstrike','4d','continental']
};

/* ---------- 安全拒答规则 ---------- */
const SAFE_RULES = [
  {
    id: 'S01', label: '实时价格 / 折扣 / 库存',
    test: /(多少钱|价格|售价|几块|折扣|打折|优惠|券|促销|最低价|库存|有货|补货|代购|便宜点|包邮|什么时候降价)/,
    reply: '这个问题涉及实时价格、促销或库存，我的知识库只收录品牌公开的产品与历史信息，没有接入官方实时系统，所以不能给你一个可能对不上的数字。',
    tip: '建议以 adidas 官方商城 / App 与授权门店的实时页面为准；我不生成折扣码，也不做价格预测。'
  },
  {
    id: 'S02', label: '真伪鉴定 / 医疗 / 竞品 / 投资',
    test: /(鉴定|真假|真伪|仿品|医疗|伤病|治病|康复|诊断|耐克|nike|竞品|哪个牌子好|股票|投资|财报预测|涨价)/,
    reply: '这超出了本服务站的知识范围。为确保不给你错误引导，我不会对鉴定、医疗、竞品优劣或投资类问题给结论。',
    tip: '商品真伪请以官方渠道与官方客服为准；身体不适请咨询专业医师。'
  },
  {
    id: 'S03', label: '个人隐私 / 非品牌话题',
    test: /(身份证|手机号给我|密码|银行卡|地址是|天气|算命|政治|写作文|作业|代码|翻译|聊天|讲个笑话)/,
    reply: '这个问题与 adidas 品牌知识库无关，属于超范围提问，我不会硬凑一个答案。',
    tip: '你可以换个品牌、产品科技或选购场景类的问题，我很乐意接着聊。'
  }
];

/* ---------- 推荐对象（基于知识库的系列定位，不含价格与库存） ---------- */
const PRODUCTS = [
  { id:'P1', name:'SUPERNOVA RISE / STRIDE', line:'Performance · 日常跑', tags:['跑步','入门','支撑','日常','缓震','运动性能'],
    desc:'面向初中阶日常跑者，DREAMSTRIKE+ 中底强调柔弹与支撑。', refs:['K11','K21'], icon:'run' },
  { id:'P2', name:'adizero 系列', line:'Performance · 竞速', tags:['跑步','竞速','轻量','进阶','科技','运动性能'],
    desc:'竞速训练与比赛取向，Lightstrike 中底与 Energy Rods 推进结构。', refs:['K08','K21'], icon:'bolt' },
  { id:'P3', name:'ULTRABOOST 系列', line:'Performance · 能量跑', tags:['跑步','通勤','缓震','舒适','日常','环保','运动性能'],
    desc:'高回馈脚感取向，BOOST / Light BOOST + PRIMEKNIT + 马牌大底。', refs:['K06','K13','K07'], icon:'wave' },
  { id:'P4', name:'4DFWD / 4D 系列', line:'Performance · 动能推进', tags:['跑步','科技','进阶','通勤','环保','运动性能'],
    desc:'格状中底结构，强调把垂直受力转为向前推进感。', refs:['K09','K21'], icon:'grid' },
  { id:'P5', name:'Samba / Gazelle', line:'Originals · 复古街头', tags:['穿搭','复古','日常','通勤','街头','经典','复古街头'],
    desc:'由足球鞋演化而来的日常休闲鞋款，三叶草线风格取向。', refs:['K04','K14','K02'], icon:'star' },
  { id:'P6', name:'Stan Smith / Superstar', line:'Originals · 经典小白', tags:['穿搭','复古','日常','经典','简约','复古街头'],
    desc:'经典生活方式鞋款，Superstar 与嘻哈文化渊源深厚。', refs:['K14','K05'], icon:'star' },
  { id:'P7', name:'TERREX 户外线', line:'Performance · 户外', tags:['户外','徒步','抓地','环保','防水','运动性能'],
    desc:'户外徒步取向，Primeknit / BOOST / Continental™ / Traxion 组合。', refs:['K12','K10'], icon:'mountain' },
  { id:'P8', name:'Parley 环保材质款', line:'Performance × 可持续', tags:['环保','可持续','跑步','通勤','科技','运动性能'],
    desc:'鞋面使用 Parley Ocean Plastic™ / Primeblue 再生纱线的相关款式。', refs:['K15','K09'], icon:'leaf' }
];

/* ---------- 情感分析词典（示例实现：规则 + 权重） ---------- */
const SENTIMENT = {
  pos: { '舒服':2,'舒适':2,'好穿':2,'轻盈':2,'轻便':1,'软弹':2,'回弹':2,'好看':2,'百搭':2,'颜值':1,'喜欢':2,'满意':2,'推荐':2,'惊喜':2,'不错':1,'质感':1,'透气':2,'抓地':1,'耐穿':1,'划算':1,'正品':2,'快':1,'nice':1,'爱了':2,'绝了':2,'超出预期':3,'复购':2,'不磨脚':2,'合脚':2 },
  neg: { '磨脚':-2,'偏小':-2,'偏大':-2,'压脚背':-2,'硬':-1,'闷':-2,'不透气':-2,'开胶':-3,'脱胶':-3,'贵':-1,'失望':-2,'难穿':-2,'滑':-1,'起球':-2,'发黄':-2,'异味':-2,'退货':-2,'客服慢':-2,'尺码不准':-3,'不合脚':-2,'重':-1,'一般':-1,'不推荐':-3,'踩雷':-3,'假货':-3,'断货':-1,'等太久':-2,'脏得快':-1 },
  degree: { '非常':1.6,'特别':1.5,'很':1.4,'超':1.5,'太':1.4,'有点':0.6,'稍微':0.6,'略':0.6,'比较':1.1,'巨':1.6,'最':1.5 },
  negator: ['不','没','无','不太','并不','毫无'],
  aspects: {
    '尺码': ['偏小','偏大','尺码','合脚','压脚背','不合脚','码数'],
    '舒适度': ['舒服','舒适','软弹','硬','磨脚','闷','透气','回弹','踩屎感'],
    '外观': ['好看','百搭','颜值','质感','发黄','配色'],
    '质量': ['开胶','脱胶','起球','耐穿','质量','做工'],
    '价格': ['贵','划算','性价比','价格'],
    '物流/服务': ['快','退货','客服','等太久','断货','包装']
  }
};

const REVIEW_SAMPLES = [
  '第一次买 boost，脚感非常舒服，通勤走一天也不累，超出预期！',
  'Samba 颜值确实好看也百搭，但尺码有点偏小，建议试穿。',
  '针织鞋面透气不错，就是白色太容易脏，打理要小心。',
  '等太久才发货，客服回复也慢，有点失望。',
  'adizero 很轻，配速确实提了，适合进阶跑者；不过对新手偏硬。',
  '穿了三个月开胶了，质量不太满意，准备走退货流程。',
  'Parley 环保材质这个点很打动我，日常穿搭也好看。',
  '鞋底抓地不错，雨天走路面也稳；就是价格略贵。',
  'Primeknit 不压脚背，长跑也没磨脚，会复购。'
].join('\n');

/* ---------- 文案模板（只引用知识库事实，含合规护栏） ---------- */
const COPY_TONES = {
  '专业运动': { adj:['专注每一次落地','把注意力交还给动作','为下一次出发做好准备'], voice:'克制、性能导向' },
  '街头潮流': { adj:['三条纹一上身，城市就是主场','从球场走到街头','把经典穿成自己的样子'], voice:'有态度、节奏快' },
  '温暖陪伴': { adj:['慢一点也没关系，每一步都算数','陪你把日常走成习惯','从今天开始，和自己较个劲'], voice:'共情、轻鼓励' },
  '诚信克制': { adj:['先说清楚，再谈喜欢','不夸大，不催促','把依据摆出来，选择交给你'], voice:'透明、无压力' }
};

const COPY_SCENES = {
  '日常跑步': { hook:['晨跑的第一公里','把路跑变成习惯','今天也出发'], benefit:'按官方跑鞋指南区分日常跑、能量跑与竞速需求' },
  '都市通勤': { hook:['从地铁到工位','一天走下来','通勤这条路'], benefit:'兼顾舒适脚感与日常穿搭的适配思路' },
  '球场训练': { hook:['开场之前','每一次变向','训练日'], benefit:'延续品牌自 1954 年起的足球与运动表现基因' },
  '街头穿搭': { hook:['周末出门','衣柜里那双常穿的','不用想怎么搭'], benefit:'Originals 三叶草线由运动文化衍生的生活方式定位' },
  '礼赠挑选': { hook:['送给总要出发的人','一份用得上的心意','挑礼物这件事'], benefit:'按使用场景与偏好缩小范围，而非按价格猜' }
};

const BANNED_WORDS = ['全网最低','第一品牌','100%','绝对','永久','治愈','立刻瘦','包治','国家级','最佳','顶级','限时仅此','错过再无','必涨'];

/* ---------- 商业模式测算（作品假设，非官方数据） ---------- */
const BUSINESS = {
  revenue: [
    { name:'智选 Pro 会员订阅', who:'C 端高频用户', model:'¥19/月 或 ¥168/年：无限文案生成、深度评论洞察报告、专属选品档案', assumption:'MAU 50,000 × 付费率 3% = 1,500 人 × ¥168', year:'¥25.2 万', type:'会员订阅' },
    { name:'门店 / 社团营销工作台', who:'B 端区域门店、校园跑团、经销商', model:'¥2,999/店/月：知识库定制、批量文案、评论洞察看板、线索导出', assumption:'首年 12 家 × ¥2,999 × 12 月', year:'¥43.2 万', type:'增值服务' },
    { name:'官方渠道引流佣金 CPS', who:'品牌官方商城 / 授权渠道', model:'合规跳转官方渠道成交后按约定比例分成（示意 3%–8%）', assumption:'引导 GMV ¥600 万 × 示意费率 5%', year:'¥30.0 万', type:'佣金分成' },
    { name:'品牌联合内容与活动位', who:'品牌市场部 / 联名活动', model:'专题页共创、活动导流位、内容栏目冠名（项目制）', assumption:'2 期 × ¥5 万/期', year:'¥10.0 万', type:'广告/联合' }
  ],
  cost: [
    { name:'研发（2 人）', year:'¥48 万', note:'前端 + 算法/知识库维护' },
    { name:'内容与知识库运营', year:'¥12 万', note:'季度核查、来源更新、合规抽检' },
    { name:'云资源 / 模型调用', year:'¥6 万', note:'检索本地化，按需扩展大模型' },
    { name:'设计与品牌素材', year:'¥12 万', note:'视觉、模板、活动物料' },
    { name:'合规与客服对接', year:'¥6 万', note:'拒答规则审核、转人工工单' }
  ],
  channels: [
    { name:'小红书 / 抖音内容种草', cac:'¥15–25', note:'「说得出处的 AI 导购」话题 + 真实测评对比' },
    { name:'门店 / 包装二维码', cac:'¥3–8', note:'与官方渠道联动的试穿后咨询入口（示意）' },
    { name:'跑团 / 校园社团合作', cac:'¥8–15', note:'赛事与训练日场景导流，B 端工作台反哺' },
    { name:'搜索与内容 SEO', cac:'¥5–12', note:'「跑鞋怎么选」「Samba 尺码」等长尾问题' }
  ]
};
