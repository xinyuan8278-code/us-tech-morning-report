/**
 * ============================================================
 *  美股科技板块前一交易日行情日报 —— 数据文件（每日只需改这里）
 *  （2026-12-02 更新：对应美股交易日 2026-12-01）
 * ============================================================
 *  使用说明：
 *  1. 打开本文件，替换下方各字段的值即可生成当日日报。
 *  2. 改完保存，将整个文件夹重新部署到 Vercel 即生效。
 *  3. 涨跌幅用百分比字符串，如 "+1.25%" / "-0.80%"；涨用红色、跌用绿色（已内置）。
 *  4. 数组项可增删（新闻 news 建议 5—10 条，交易逻辑 logics 建议 3 条）。
 *  5. 无法填写的字段留空字符串 ""，页面会自动显示占位符，请勿编造数据。
 *
 *  【行情自动接入说明】
 *  - 指数(indices)、超涨超跌提示(alerts)、重点公司(stocks) 的涨跌幅，
 *    页面会通过 live.js 自动从「腾讯自选股」拉取实时行情并覆盖显示，
 *    因此 change 字段统一保持占位符 "-0.00%"，无需手工填写。
 *  - 费城半导体指数(SOX)在腾讯自选股无独立行情，live.js 已用 SOXX ETF 代理。
 * ============================================================
 */

window.REPORT_DATA = {

  /* ============ 一、报告头部信息 ============ */
  meta: {
    title: "美股科技板块前一交易日行情日报",
    subtitle: "盘前版 · 大型科技 + 半导体存储跟踪",
    reportDate: "2026年12月02日",   // 报告发布日期（周三）
    tradeDate: "2026年12月01日",    // 对应美股交易日（前一交易日，周二）
    author: "华泰期货 · 研究",
    tag: "每日市场跟踪"
  },

  /* ============ 二、市场概览 ============ */
  overview: {
    /* 简短概括：指数变化 + 个股变化 + 重大事件 */
    text: "12月1日（周二）美股科技股连续第三日反弹：纳指涨1.31%至24,800.05点、标普500涨0.81%至7,404.20点、道指涨0.22%实现六连涨，费城半导体指数大涨4.71%。英伟达GTC华盛顿大会密集发布15项进展（联手SpaceX建太空算力平台Kyber Galaxy、与Cerebras合作、富士康在美制造DSX POD）驱动算力链普涨：AMD涨8.40%（获Waymo自动驾驶芯片订单）、美光涨5.96%、博通涨5.41%；微软逆势跌2.41%（AWS推AI办公套件冲击Office）。10年期美债收益率重返5%上方，为鹰派隐忧。",
    /* 指数卡片（可增删） */
    indices: [
      { name: "Nasdaq Composite", code: "IXIC", change: "-0.00%" },
      { name: "Nasdaq-100",       code: "NDX",  change: "-0.00%" },
      { name: "标普500",           code: "SPX",  change: "-0.00%" },
      { name: "费城半导体指数",     code: "SOX",  change: "-0.00%" }
    ]
  },

  /* ============ 三、超涨 / 超跌个股提示 ============ */
  alerts: [
    { name: "AMD", code: "AMD", direction: "超涨", change: "-0.00%", note: "大涨8.40%至463.70美元，为费半当日最强权重股之一。触发：①Alphabet旗下Waymo宣布采用AMD嵌入式计算技术（含x86处理器）用于自动驾驶感知、规划与实时车辆控制，签署多年战略合作（12月1日公布，未披露财务与规模）；②11月费半累跌11.7%、AMD单月跌15%后的超跌修复叠加芯片板块整体反弹。不过Waymo订单的增量收益短期有限，8%的涨幅更多来自板块β而非单一订单α，需关注12月4日非农对高β芯片股的扰动。" },
    { name: "Micron", code: "MU", direction: "超涨", change: "-0.00%", note: "涨5.96%至731.58美元，存储链连续反弹主力之一。触发：英伟达GTC重申最高5000亿美元美国本土制造计划，美光作为存储供应商已宣布2500亿美元美国扩产投资，被市场视为算力链核心受益方；同板块SK海力士涨5.12%、希捷涨5.33%、西部数据涨4.85%、闪迪涨4.50%。11月存储芯片板块累跌约18%后的估值修复仍是主基调，反转尚需存储价格与资本开支指引的进一步确认。" }
  ],

  /* ============ 四、重点公司行情表 ============ */
  /* 超涨/超跌个股放最上方；无新闻的公司驱动因素简要说明即可 */
  stocks: [
    { name: "NVIDIA",    code: "NVDA",  change: "-0.00%", driver: "收涨2.70%至156.67美元。GTC华盛顿大会密集发布15项进展：联手SpaceX推出太空算力平台Kyber Galaxy（Vera Rubin NVL72系统、2027年发射）、与Cerebras达成多年异构推理合作、富士康将在休斯顿制造DSX POD容器、重申最高5000亿美元美国本土制造计划。CFO Kress称增长计划未受出口管制与近期管理层动荡影响。CEO黄仁勋当日赴众议院闭门问询" },
    { name: "Microsoft", code: "MSFT",  change: "-0.00%", driver: "逆势跌2.41%至475.46美元，为大型科技股中表现最弱。触发：AWS在re:Invent发布Quick Docs/Sheets/Slides（AI原生办公套件，直接对标Word/Excel/PowerPoint）；叠加欧盟DMA或年内将Azure列为「守门人」的监管隐忧，以及市场对AI资本开支回报的持续质疑。股价较11月4日历史高点559.15美元已回落逾15%" },
    { name: "Apple",     code: "AAPL",  change: "-0.00%", driver: "跌0.79%至351.19美元，随防御属性在风险偏好回升时相对跑输；无重大公司层面消息，11月月线五连涨后高位整理" },
    { name: "Amazon",    code: "AMZN",  change: "-0.00%", driver: "涨1.45%至262.48美元。AWS re:Invent发布Quick Docs/Sheets/Slides AI办公套件，主动进攻微软Office地盘；作为Anthropic重要股东，后者四连涨再创收盘新高亦提振持仓估值" },
    { name: "Alphabet",  code: "GOOGL", change: "-0.00%", driver: "涨1.63%至299.98美元。旗下Waymo宣布采用AMD芯片用于自动驾驶，间接利好英伟达生态外的异构算力叙事；延续AI反弹动能" },
    { name: "Meta",      code: "META",  change: "-0.00%", driver: "涨2.29%至647.97美元，随AI成长股反弹走强，缺乏独立催化，AI资本开支回报的估值争议仍在" },
    { name: "Broadcom",  code: "AVGO",  change: "-0.00%", driver: "涨5.41%至341.86美元。定制ASIC与AI网络龙头随算力链反弹，GTC异构算力叙事（Cerebras合作）强化ASIC长期需求预期，收复11月部分失地" },
    { name: "AMD",       code: "AMD",   change: "-0.00%", driver: "大涨8.40%至463.70美元，费半领涨权重股之一。Waymo选用AMD嵌入式处理器用于自动驾驶平台（多年战略合作），叠加11月跌15%后的超跌修复（详见超涨提示）" },
    { name: "Micron",    code: "MU",    change: "-0.00%", driver: "涨5.96%至731.58美元，存储链反弹主力。GTC重申5000亿美元美国本土制造、美光已承诺2500亿美元美国扩产（详见超涨提示）；11月仍累跌近22%" },
    { name: "SanDisk",   code: "SNDK",  change: "-0.00%", driver: "涨4.50%至93.87美元，NAND板块跟随存储链连续修复；年内仍累涨约200%，波动率显著高于板块，短期更多反映超跌反弹与资金博弈" }
  ],

  /* ============ 五、重要科技与政策新闻（一手来源） ============ */
  news: [
    {
      title: "英伟达联手SpaceX推出太空计算平台Kyber Galaxy，Vera Rubin系统2027年送入轨道",
      originalTitle: "NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX",
      source: "NVIDIA 官方新闻室（nvidianews.nvidia.com，官方一手）",
      time: "2026年12月1日",
      type: "官方公告",
      url: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex",
      link: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex",
      summary: "英伟达12月1日在GTC华盛顿大会宣布推出NVIDIA Space Computing全栈加速计算平台，核心为与SpaceX联合设计的Kyber Galaxy轨道数据中心基础设施，将Vera Rubin NVL72系统（72颗Rubin GPU + 36颗Vera CPU）送入太空，计划2027年发射。系统采用抗辐射、单粒子翻转恢复、低释气材料的紧凑无缆设计，以三分之一的体积实现同等算力密度，由SpaceX 100%太阳能卫星搭载、以辐射散热。马斯克称Starship全复用将让太空算力规模化成为可能。",
      impact: {
        direction: "利好（AI算力版图扩展至太空，强化长期需求叙事）",
        companies: "英伟达、SpaceX、台积电、SK海力士",
        industry: "AI基础设施、GPU、太空计算、半导体",
        logic: "这是英伟达GTC华盛顿站最重要的发布之一，将算力竞争从地面延伸至轨道，为Vera Rubin产品线提供全新需求场景。太空数据中心以太阳能+辐射散热突破地面电力与冷却约束，长期看强化「算力供给受能源制约、需求持续上行」的叙事；但2027年发射、兑现周期长，短期更多是情绪与估值修复而非即期盈利"
      }
    },
    {
      title: "英伟达GTC华盛顿大会连发15项公告：与Cerebras合作异构推理、富士康在美制造DSX POD、重申5000亿美元本土制造",
      originalTitle: "NVIDIA's Ian Buck: America's SI Factories Are Being Built at Home, and Headed to Orbit",
      source: "NVIDIA 官方博客（blogs.nvidia.com，官方一手）",
      time: "2026年12月1日",
      type: "官方公告",
      url: "https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/",
      link: "https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/",
      summary: "英伟达副总裁Ian Buck在GTC华盛顿站主题演讲中披露多项合作：与Cerebras达成多年合作，通过Dynamo软件在Cerebras晶圆级系统与英伟达系统间做分解推理（disaggregated inference）；富士康将成为首家在休斯顿园区制造DSX POD容器的厂商，该容器含7台液冷Vera Rubin机架，从交付到运行最短14天；发布Vera RTX PRO Server与Groq 3 LPX（将智能体安全决策从1秒降至50毫秒）。Buck称美国基础设施投资今年已达6000亿美元、超级智能建设推动25%的美国GDP增长。",
      impact: {
        direction: "利好（异构算力生态与本土制造双轮驱动）",
        companies: "英伟达、Cerebras、富士康、台积电、康宁、Lumentum、美光、德州仪器",
        industry: "AI推理、ASIC、数据中心、半导体制造、光通信",
        logic: "与Cerebras的合作标志英伟达主动将晶圆级ASIC纳入自身生态，反映AI竞争重心从GPU份额转向异构算力调度与系统架构能力，符合TrendForce预计2027年ASIC出货超GPU的趋势；富士康在美制造DSX POD则强化「AI工厂本土化」叙事，利好光通信与存储等美国本土供应链"
      }
    },
    {
      title: "AMD大涨8%：Waymo选用AMD处理器用于自动驾驶平台，叠加11月跌15%后的超跌修复",
      originalTitle: "AMD Had a Negative November but It's Up 8% Today: Can the Buyers Get AMD Stock to $600 This Year?",
      source: "Yahoo Finance（英文财经媒体一手报道）",
      time: "2026年12月1日",
      type: "财经媒体",
      url: "https://finance.yahoo.com/markets/stocks/articles/amd-had-negative-november-8-180735422.html",
      link: "https://finance.yahoo.com/markets/stocks/articles/amd-had-negative-november-8-180735422.html",
      summary: "Yahoo Finance报道，AMD股价12月1日大涨8%至约463美元，结束11月累计下跌15%的颓势。核心催化是Alphabet旗下Waymo宣布选用AMD嵌入式计算技术（含x86处理器）用于自动驾驶平台的感知、规划与实时车辆控制，双方签署多年战略合作，但未披露财务条款、规模与时间表。Waymo目前在美国15个城市运营全自动驾驶网约车。不过报道指出，AMD当日大部分涨幅在Waymo公告前已出现，主要由芯片股普涨驱动；公司数据中心收入同比增97%、Q4指引约170亿美元，但库存环比增35%为空头提供口实。",
      impact: {
        direction: "利好（自动驾驶客户背书+板块超跌修复）",
        companies: "AMD、Alphabet、Waymo",
        industry: "半导体、自动驾驶、AI加速器",
        logic: "Waymo订单为AMD在汽车芯片领域提供高知名度客户背书，但财务与规模未披露、增量短期有限，当日8%的涨幅更接近「芯片板块β+超跌修复」而非单一订单的盈利上修。AMD能否延续强势取决于Instinct/EPYC数据中心需求与12月4日非农对高β芯片股的风险偏好扰动"
      }
    },
    {
      title: "亚马逊AWS发布AI原生办公套件Quick Docs/Sheets/Slides，微软逆势跌2.41%",
      originalTitle: "Microsoft Stocks Slip 1.77% as Amazon Takes Aim at Office With AI Apps",
      source: "Yahoo Finance / GuruFocus（英文财经媒体一手报道）",
      time: "2026年12月1日",
      type: "财经媒体",
      url: "https://finance.yahoo.com/markets/stocks/articles/microsoft-stocks-slip-1-77-181547213.html",
      link: "https://finance.yahoo.com/markets/stocks/articles/microsoft-stocks-slip-1-77-181547213.html",
      summary: "Yahoo Finance转载GuruFocus报道，微软股价12月1日下跌，此前亚马逊AWS在拉斯维加斯re:Invent大会上发布Quick Docs、Quick Sheets、Quick Slides——面向AI智能体协同的办公套件，直接对标Word、Excel、PowerPoint。这些应用可导入导出微软文件格式，已持有AWS Quick订阅的企业可免费部署；Quick Sheets支持500余项函数并直连AWS数据库刷新。Quick Docs于12月预览，Sheets/Slides于2027年1月跟进，并计划在惠普设备上推出原生版本。报道指出，Azure营收已增长至AWS的约72%，亚马逊正开辟「生产力软件」第二战场，市场关注其能否压降微软Copilot席位的定价权。",
      impact: {
        direction: "利空（微软核心Office护城河遭巨头正面挑战）",
        companies: "微软、亚马逊、惠普",
        industry: "云办公、AI应用、SaaS、云计算",
        logic: "微软当日逆势下跌的根因是竞争格局变化：微软365是其最持久的现金流来源，AWS以「免费捆绑进订阅」的低价策略切入，叠加欧盟或年内将Azure列为DMA「守门人」的监管成本，双重压力下估值溢价受侵蚀。近端营收风险有限（产品仍处预览），真正的验证点是Quick Docs正式版后的企业采用率与微软下一财季Office商业席位增速"
      }
    },
    {
      title: "10年期美债收益率重返5%上方：JOLTS职位空缺升至774万、ISM制造业55.4超预期，强化美联储加息预期",
      originalTitle: "Treasury yields above 5% as ISM data keeps Fed hike bets alive",
      source: "Reuters 经 Investing.com（英文一手转载）",
      time: "2026年12月1日",
      type: "财经媒体",
      url: "https://www.investing.com/news/forex-news/treasury-yields-above-5-as-ism-data-keeps-fed-hike-bets-alive-93CH-5059149",
      link: "https://www.investing.com/news/forex-news/treasury-yields-above-5-as-ism-data-keeps-fed-hike-bets-alive-93CH-5059149",
      summary: "据Reuters报道，美国国债收益率12月1日进一步上行：10年期升至约5.046%（日内涨约11.9bp）、2年期约4.833%（+9.8bp）、30年期约5.406%（+10.4bp）。驱动来自两项超预期数据：美国10月JOLTS职位空缺升至773.9万（预期746万、前值752.5万），为2024年5月以来最高；11月ISM制造业PMI为55.4（预期55.0）。尽管ISM物价支付指数自75.2回落至70.2，但96%受访企业仍报告价格持平或上涨，燃料与柴油成本上行持续传导。市场据此强化对12月加息25bp、甚至1月再加息的定价。",
      impact: {
        direction: "利空（利率上行压制高估值成长股贴现率）",
        companies: "英伟达、AMD、微软及高估值科技成长股",
        industry: "宏观经济、利率、债券、半导体、AI",
        logic: "这是理解当日「指数普涨但利率隐忧并存」的关键：风险偏好回升推动科技股反弹，但强劲就业与制造业数据同时推升美债收益率至5%上方，10年期实际收益率升至2.87%、年内累计上行94bp，直接抬高高估值AI资产的贴现率。若12月4日非农继续超预期，收益率上行压力将抑制本轮反弹空间"
      }
    },
    {
      title: "贝莱德上调美股评级至「超配」，摩根士丹利宣布对半导体板块恢复看多",
      originalTitle: "AI stocks extend rebound to a third day as the 10-year Treasury yield tops 5%",
      source: "Reuters 经 ETF.net（英文一手转载）",
      time: "2026年12月1日",
      type: "财经媒体",
      url: "https://etf.net/news/ai-stocks-extend-rebound-third-day-2026-12-01",
      link: "https://etf.net/news/ai-stocks-extend-rebound-third-day-2026-12-01",
      summary: "据Reuters与ETF.net报道，AI股12月1日连续第三日反弹，科技板块ETF单日涨2.3%领跑11大板块，工业涨1.8%、通信服务涨1.5%，医疗保健跌1.4%垫底。当日两项机构观点为多头提供支撑：全球最大资管贝莱德将美股评级自「中性」上调至「超配」，认为近期科技股抛售创造了买入机会；摩根士丹利明确宣布对半导体板块恢复看多，称美股6月以来的修正已结束、「牛市下一轮行情已开启」、「半导体股票尤其有望反弹」。同时交易员据CME数据已将12月9日加息视为确定事件。",
      impact: {
        direction: "利好（机构观点转向支撑风险偏好，但与利率上行形成对冲）",
        companies: "AMD、英伟达、美光、博通及半导体板块",
        industry: "半导体、AI、宏观策略",
        logic: "贝莱德与摩根士丹利同步转多，是资金面情绪修复的重要信号，尤其对11月超跌的半导体板块构成直接支撑；但须注意这类观点属于「分析师观点」而非客观事实，且与10年期收益率破5%的鹰派环境形成张力。反弹的持续性取决于「盈利上修+机构回补」能否跑赢「利率上行+风险溢价抬升」"
      }
    },
    {
      title: "黄仁勋赴众议院闭门问询并发布五页书面声明，周四将赴参议院银行委员会公开作证",
      originalTitle: "Nvidia CEO Jensen Huang testifies before Congress on China chip flows",
      source: "Reuters（英文一手，经美股收评交叉核对）",
      time: "2026年12月1日",
      type: "财经媒体",
      url: "https://etf.net/news/ai-stocks-extend-rebound-third-day-2026-12-01",
      link: "https://etf.net/news/ai-stocks-extend-rebound-third-day-2026-12-01",
      summary: "英伟达CEO黄仁勋12月1日现身美国国会山，接受众议院委员会闭门问询，重点涉及对华芯片流向与出口管制合规。据Semafor披露，美国总统特朗普已提出「让美国政府持有英伟达股份」的设想，消息推动英伟达股价走高。黄仁勋在问询前公布五页书面声明，回应外界对公司合规及其个人行为的质疑；CFO Colette Kress在另一场会议上表示，尽管面临新的出口管制及近期管理层动荡，公司原有增长计划未受影响。黄仁勋周四（12月3日）将赴参议院银行委员会出席公开听证作证，为本周市场焦点。",
      impact: {
        direction: "中性偏多（合规澄清缓解部分担忧，但政治风险仍在）",
        companies: "英伟达",
        industry: "AI芯片、出口管制、半导体",
        logic: "黄仁勋书面声明与CFO「增长计划未受影响」的表态，短期缓解了市场对出口管制与领导层动荡冲击基本面的担忧；但参议院公开听证（12月3日）仍可能披露对华芯片流向的更多细节，出口管制扩大与监管环境变化是贯穿AI产业链的结构性风险，Baird策略师警告无论问询结果如何，监管挑战仍将持续"
      }
    }
  ],

  /* ============ 六、当日最值得关注的 3 个交易逻辑 ============ */
  logics: [
    { title: "英伟达GTC「异构算力+太空算力」重构AI叙事，从GPU垄断转向生态与系统架构竞争",
      text: "12月1日算力链普涨的核心锚点是英伟达GTC华盛顿大会密集发布的15项进展：联手SpaceX推出太空算力平台Kyber Galaxy（Vera Rubin系统2027年入轨）、与Cerebras合作分解推理、富士康在美制造DSX POD、重申5000亿美元本土制造。这些动作共同传递一个信号——AI竞争的重心正从「扩大GPU市场份额」转向「异构算力调度、系统架构与基础设施本土化」。与Cerebras合作尤其关键，印证TrendForce预计2027年ASIC出货超GPU的趋势，英伟达主动把竞争对手的架构纳入自身生态，是市场对算力链重新定价的底层逻辑。" },
    { title: "半导体超跌反弹而非趋势反转：11月费半累跌11.7%，当日普涨仍是估值修复",
      text: "当日AMD涨8.40%、美光涨5.96%、博通涨5.41%、费半涨4.71%，表面强势，但必须放在月度背景下解读：11月费城半导体指数累跌11.7%、美光单月跌近22%、AMD跌15%。摩根士丹利恢复看多、贝莱德上调美股评级，叠加英伟达GTC催化，共同推动的是深跌后的估值修复与空头回补，而非存储或芯片供需出现新的向上拐点。判断板块是否真正反转，仍需观察后续存储价格、厂商资本开支指引，以及12月4日非农对高β芯片股的冲击。" },
    { title: "利率路径与产业竞争双变量分化：10年期美债破5%压制估值，微软遭AWS正面进攻",
      text: "当日市场出现罕见分化：纳指普涨的同时10年期美债收益率重返5%上方（JOLTS职位空缺774万、ISM制造业55.4双超预期，强化12月加息定价），10年期实际收益率升至2.87%、年内累计上行94bp，对高估值AI资产构成贴现率压制。与此同时，产业竞争加剧——AWS发布Quick Docs/Sheets/Slides直接对标微软Office，微软逆势跌2.41%。「宏观利率上行」与「产业格局重塑」双重变量并存，意味着本轮反弹更依赖个股α而非普涨β，投资者需区分「算力链受益者」与「被竞争侵蚀者」。" }
  ],

  /* ============ 七、未来 1—3 个交易日关注事项（具体事件） ============ */
  watchlist: [
    { date: "12月2日（周三）", event: "美国11月ADP私营部门就业变动（前值165,000）+ MBA抵押贷款申请周报；英伟达GTC华盛顿大会继续（专题演讲）", impact: "ADP为非农前重要私营就业前瞻，若显著强于预期将进一步推高加息定价、压制高估值科技股；GTC后续产品与合作披露可能继续催化算力链波动" },
    { date: "12月3日（周四）", event: "黄仁勋赴美国参议院银行委员会出席出口管制公开听证作证（唯一证人）；美国10月工厂订单、初请失业金、11月ISM服务业PMI", impact: "公开听证可能披露英伟达对华芯片流向与合规调查的更多细节，是算力链政治风险的关键节点；服务业PMI与就业数据交叉验证经济韧性，牵动长端收益率与成长股估值" },
    { date: "12月4日（周五）", event: "美国11月非农就业报告（市场预期新增约90,000人，前值165,000；失业率预期4.1%）+ 密歇根大学消费者信心终值", impact: "本周最重要宏观事件，也是12月8—9日FOMC前最后一份关键就业数据。就业与薪资若强劲将强化加息甚至更大力度紧缩预期、推高收益率并压制纳指与高估值科技股；若明显走弱则缓解利率压力但或引发增长担忧" }
  ],

  /* ============ 八、页脚免责声明 ============ */
  disclaimer:
    "本报告基于公开市场信息整理，仅供华泰期货内部研究参考，不构成任何投资建议。股价数据以交易所官方为准；新闻以原始来源（SEC / 白宫 / BIS / Treasury / BEA / BLS / Federal Reserve / Reuters / 公司官网等）为准。投资有风险，决策需谨慎。"
};
