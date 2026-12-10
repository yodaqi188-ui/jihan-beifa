/**
 * 《穿越之我是阿斗：季汉北伐》核心游戏数据
 * 包含：穿越身份、天工坊黑科技、北伐七城推图、30个短剧名场面事件、相父休假彩蛋、多结局定义
 */

window.GAME_DATA = {
  // 1. 新周目穿越身份（通关/成就后解锁）
  ORIGINS: [
    {
      id: 'commuter',
      name: '现代打工人',
      title: '社畜魂穿',
      tag: '默认解锁',
      icon: '💼',
      desc: '熟读三国演义与起点爽文的普通现代人。深谙摸鱼与画饼之道，擅长在朝堂上用现代逻辑降维打击。',
      perks: [
        '初始粮草 1000，军力 800，相父健康 60',
        '所有途径获得的「朝堂震惊值」+10%',
        '均衡开局，适合初次北伐体验'
      ],
      unlockCondition: null,
      mods: {
        initFood: 1000,
        initArmy: 800,
        initHealth: 60,
        initShock: 80,
        shockMult: 1.1,
        techDiscount: 1.0,
        farmMult: 1.0,
        recruitFoodMult: 1.0,
        eventBonus: 1.0,
        showHistoryHint: false
      }
    },
    {
      id: 'engineer',
      name: '工科博士',
      title: '基建狂魔',
      tag: '周目传承',
      icon: '⚙️',
      desc: '材料学与机械工程双料博士。手里攥着《军地两用人才之友》全套知识，把汉中爆改成三国第一重工业基地。',
      perks: [
        '天工坊黑科技消耗的「震惊值」减少 25%',
        '每次研发黑科技，相父大喜过望，额外恢复健康 +5',
        '初始震惊值 +60，开局即享工业革命红利'
      ],
      unlockCondition: '通关任意结局，或单局研发 4 项黑科技解锁',
      mods: {
        initFood: 1000,
        initArmy: 820,
        initHealth: 65,
        initShock: 140,
        shockMult: 1.0,
        techDiscount: 0.75,
        farmMult: 1.05,
        recruitFoodMult: 1.0,
        eventBonus: 1.0,
        techHealBonus: 5,
        showHistoryHint: false
      }
    },
    {
      id: 'historian',
      name: '历史教授',
      title: '全知剧透',
      tag: '周目传承',
      icon: '📜',
      desc: '专攻魏晋南北朝史的资深教授。谁是忠臣、谁会造反、司马懿哪天拉肚子你都一清二楚。',
      perks: [
        '相父初始健康度提升至 75（提前避开全部历史大坑）',
        '事件选项自动标记【历史最优解】锦囊提示',
        '朝堂事件正向收益额外提升 20%'
      ],
      unlockCondition: '通关任意结局，或累计经历 15 个历史事件解锁',
      mods: {
        initFood: 1050,
        initArmy: 800,
        initHealth: 75,
        initShock: 100,
        shockMult: 1.05,
        techDiscount: 1.0,
        farmMult: 1.0,
        recruitFoodMult: 1.0,
        eventBonus: 1.2,
        showHistoryHint: true
      }
    },
    {
      id: 'tycoon',
      name: '商业大亨',
      title: '后勤财神',
      tag: '周目传承',
      icon: '🪙',
      desc: '顶级供应链与金融操盘手。什么叫“打仗就是打后勤”？朕要把曹魏的经济直接买空！',
      perks: [
        '初始粮草 1400（开局坐拥富足粮仓）',
        '「汉中屯田」与每月基础产粮提升 30%',
        '「整军备战」消耗粮草降低 20%'
      ],
      unlockCondition: '通关任意结局，或单局粮草峰值达到 2400 解锁',
      mods: {
        initFood: 1400,
        initArmy: 800,
        initHealth: 62,
        initShock: 90,
        shockMult: 1.0,
        techDiscount: 1.0,
        farmMult: 1.3,
        recruitFoodMult: 0.8,
        eventBonus: 1.0,
        showHistoryHint: false
      }
    }
  ],

  // 2. 天工坊黑科技树（10 项跨时代发明）
  TECHS: [
    {
      id: 'quyuali',
      name: '曲辕犁',
      era: '唐代农具降维',
      icon: '🌾',
      costShock: 60,
      require: null,
      effectDesc: '汉中屯田产出 ×1.5，每月基础产粮 +80',
      flavor: '阿斗随手在宣纸上画出曲辕与犁评结构，司农官跪地痛哭：“此乃神农再世！一牛顶三牛！”',
      effects: { farmActionMult: 1.5, monthlyFoodFlat: 80 },
      unlockShockBonus: 25
    },
    {
      id: 'compost',
      name: '轮作与堆肥法',
      era: '现代农业生态',
      icon: '🌱',
      costShock: 85,
      require: 'quyuali',
      effectDesc: '每月基础产粮 +160，屯田额外产出 +90 粮草',
      flavor: '“豆科固氮、草木灰配沤肥，汉中十年不歇地！”诸葛亮扶须惊叹，益州亩产直接翻番。',
      effects: { monthlyFoodFlat: 160, farmActionFlat: 90 },
      unlockShockBonus: 30
    },
    {
      id: 'puddling_steel',
      name: '炒钢法与灌钢术',
      era: '冶金工业跃迁',
      icon: '⚔️',
      costShock: 95,
      require: null,
      effectDesc: '整军备战军力增量 ×1.45，攻城综合战力 +14%',
      flavor: '蒲元看着出炉的百炼环首刀一刀劈断魏军铁甲，当场给阿斗磕了三个响头：“陛下乃天工下凡！”',
      effects: { recruitMult: 1.45, siegePowerBonus: 0.14 },
      unlockShockBonus: 40
    },
    {
      id: 'assembly_line',
      name: '标准化流水线',
      era: '泰勒制管理学',
      icon: '🏭',
      costShock: 110,
      require: 'puddling_steel',
      effectDesc: '军械分工明确，相父每月自然操劳消耗减半（-2健康/月），研发震惊 +20',
      flavor: '阿斗把弩机拆成12道工序，文官武将按KPI考核。诸葛亮第一次在戌时前批完了公文！',
      effects: { healthDecayReduce: 2 },
      unlockShockBonus: 45
    },
    {
      id: 'repeating_crossbow',
      name: '改良诸葛连弩',
      era: '精密机括升级',
      icon: '🏹',
      costShock: 130,
      require: 'puddling_steel',
      effectDesc: '攻城胜率额外 +12%，攻城战损降低 25%',
      flavor: '加上钢片弹簧与可拆卸弹匣，一息十矢、破甲百步！魏军骑兵刚冲锋就被射成了刺猬。',
      effects: { siegeWinRateBonus: 12, siegeLossReduce: 0.25 },
      unlockShockBonus: 55
    },
    {
      id: 'stirrup',
      name: '双边马镫与高桥鞍',
      era: '骑兵革命神器',
      icon: '🐎',
      costShock: 120,
      require: 'puddling_steel',
      effectDesc: '每次整军额外 +90 军力，攻城综合战力 +14%',
      flavor: '赵云踩上双边马镫，双手抡枪毫无顾忌，白发飘扬大笑：“若有此物，长坂坡老夫能杀十个来回！”',
      effects: { recruitFlat: 90, siegePowerBonus: 0.14 },
      unlockShockBonus: 50
    },
    {
      id: 'printing_press',
      name: '活字印刷·季汉日报',
      era: '舆论宣传降维',
      icon: '📰',
      costShock: 140,
      require: 'assembly_line',
      effectDesc: '所有事件获得的震惊值 ×1.35，每月自动民心归附（军力 +45，震惊 +20）',
      flavor: '《季汉日报》日印三万份空投雍凉！头条《震惊！司马懿竟穿女装不敢出战》让魏军军心大乱。',
      effects: { eventShockMult: 1.35, monthlyArmyFlat: 45, monthlyShockFlat: 20 },
      unlockShockBonus: 65
    },
    {
      id: 'bearing_ox',
      name: '滚珠轴承·木牛流马',
      era: '力学黑科技物流',
      icon: '🛞',
      costShock: 155,
      require: 'assembly_line',
      effectDesc: '每月大军粮耗与攻城行军耗粮永久降低 30%',
      flavor: '阿斗往木牛流马轴心里塞了一圈钢珠，一推滑出十丈远！诸葛亮手抖得羽扇都掉地上了。',
      effects: { foodUpkeepReduce: 0.30, siegeFoodReduce: 0.30 },
      unlockShockBonus: 70
    },
    {
      id: 'blast_furnace',
      name: '水力风箱与高炉',
      era: '重工业动力源',
      icon: '🔥',
      costShock: 170,
      require: 'bearing_ox',
      effectDesc: '每月自动产震惊 +35、军力 +60，解锁终极神兵「黑火药·震天雷」',
      flavor: '汉江边水车轰鸣、铁水奔流，益州铁匠们觉得自己不是在打铁，是在给天庭锻造神兵。',
      effects: { monthlyShockFlat: 35, monthlyArmyFlat: 60 },
      unlockShockBonus: 75
    },
    {
      id: 'black_powder',
      name: '黑火药·震天雷',
      era: '跨时代终极火器',
      icon: '💣',
      costShock: 240,
      require: 'blast_furnace',
      effectDesc: '攻城综合战力 ×1.45，攻城胜率额外 +18%，解锁专属轰城名场面！',
      flavor: '“一硝二磺三木炭，加点铁蒺藜！”试爆一声惊雷，半座山头夷为平地。朝堂百官齐呼：“陛下真乃天帝下凡！”',
      effects: { siegePowerMult: 1.45, siegeWinRateBonus: 18 },
      unlockShockBonus: 150
    }
  ],

  // 3. 北伐七城推图路线图
  CITIES: [
    {
      id: 'hanzhong',
      name: '汉中',
      subtitle: '北伐大本营',
      reqArmy: 0,
      foodCost: 0,
      defense: 0,
      occupied: true,
      desc: '秦岭南麓重镇，高祖发迹之地。相父在此屯兵筑坛，剑指中原。',
      reward: null,
      battleLog: []
    },
    {
      id: 'qishan',
      name: '祁山',
      subtitle: '陇右门户',
      reqArmy: 950,
      foodCost: 220,
      defense: 920,
      occupied: false,
      desc: '陇右咽喉，南安、天水、安定三郡震动！首战告捷即可打开北伐大局。',
      reward: { food: 320, shock: 90, health: 4, monthlyFoodBonus: 70 },
      commander: '夏侯楙',
      battleLog: [
        '大汉龙旗蔽日，陛下御驾亲督后勤，大军兵出汉中直扑祁山！',
        '魏将夏侯楙闻风丧胆，妄图依托堡垒顽抗，却见汉军队列严整、锐不可当。',
        '中军战鼓擂响！先锋营抢占制高点，箭雨如蝗倾泻而下，魏军阵脚大乱！',
        '“汉军天降！”天水、南安百姓箪食壶浆以迎王师，祁山大营插满大汉赤旗！'
      ],
      techLog: {
        repeating_crossbow: '改良连弩齐射如暴雨倾盆，夏侯楙的铁骑连弓箭射程都没冲进便溃不成军！',
        stirrup: '装上双边马镫的汉军轻骑如入无人之境，一波凿穿魏军中军大帐！'
      }
    },
    {
      id: 'jieting',
      name: '街亭',
      subtitle: '陇右咽喉',
      reqArmy: 1350,
      foodCost: 300,
      defense: 1320,
      occupied: false,
      desc: '张郃亲率五万精锐驰援！此地决不能重蹈“山上扎营断水道”的历史覆辙。',
      reward: { food: 420, shock: 120, health: 6, monthlyFoodBonus: 95 },
      commander: '张郃',
      battleLog: [
        '大军进抵街亭！陛下亲自审定防线图纸，勒令当道扎营、严守水源，绝不上山！',
        '曹魏名将张郃率精锐昼夜猛攻，本以为汉军会露出破绽，却撞上了铁桶般的立体防线！',
        '魏延与王平两翼包抄杀出，前后夹击将张郃前锋切成两段！',
        '张郃狼狈退走，街亭固若金汤！诸葛亮遥望捷报，眼中热泪盈眶：“陇右尽归大汉矣！”'
      ],
      techLog: {
        puddling_steel: '炒钢环首刀削铁如泥，张郃引以为傲的河北精兵竟被杀得兵器崩口！',
        black_powder: '几枚震天雷滚落谷口轰然炸响，张郃战马受惊狂奔十里，再不敢近街亭一步！'
      }
    },
    {
      id: 'chencang',
      name: '陈仓',
      subtitle: '关中铁锁',
      reqArmy: 1850,
      foodCost: 380,
      defense: 1800,
      occupied: false,
      desc: '守将郝昭以千人固守坚城，城高池深、火箭云梯皆难奏效，堪称最硬骨头。',
      reward: { food: 550, shock: 150, health: 6, monthlyFoodBonus: 120 },
      commander: '郝昭',
      battleLog: [
        '汉军兵临陈仓城下！郝昭凭险据守，城头滚木礌石如雨，攻势一时受阻。',
        '陛下亲临阵前部署奇策，一面佯攻东门牵制，一面集中精锐工兵挖掘地道并架设强弩压制！',
        '连番强攻之下，陈仓城防终于崩出缺口，姜维率先登城挥舞汉旗！',
        '守城神话破灭！陈仓既克，关中八百里秦川已毫无遮拦！'
      ],
      techLog: {
        black_powder: '阿斗一声令下：“点炮！”十门铁筒齐鸣，震天雷轰塌陈仓半壁城墙！郝昭目瞪口呆：“这打的不是仗，是天雷降世啊！”',
        bearing_ox: '轴承木牛流马日夜不停输送攻城器械与热食，汉军越打越精神，硬生生熬垮了陈仓守军！'
      }
    },
    {
      id: 'wuzhangyuan',
      name: '五丈原',
      subtitle: '龙虎决战',
      reqArmy: 2450,
      foodCost: 460,
      defense: 2380,
      occupied: false,
      desc: '司马懿统率关中十万大军死守渭水，摆出终极乌龟阵！此战关乎相父宿命！',
      reward: { food: 720, shock: 200, health: 10, monthlyFoodBonus: 160 },
      commander: '司马懿',
      battleLog: [
        '五丈原秋风猎猎，司马懿紧闭营门不出，妄图以拖待变熬死汉军。',
        '然而今非昔比！汉军粮草如山、士气如虹，相父更是精神矍铄、谈笑用兵！',
        '陛下巧施“围点打援+舆论攻心”连环计，逼得魏军诸将愤而请战，司马懿被迫仓促迎战！',
        '八卦阵开，奇正相生！司马懿大军全线溃退，五丈原的悲歌彻底改写为大汉凯歌！'
      ],
      techLog: {
        printing_press: '《季汉日报》特刊满天飞舞，写满司马懿“畏蜀如虎”的讽刺段子，魏将彻底炸锅冲出营垒中伏！',
        black_powder: '震天雷覆盖司马懿中军大营！司马懿连鞋都跑丢了一只，狂呼：“诸葛亮真乃天人，阿斗更是妖孽！”'
      }
    },
    {
      id: 'changan',
      name: '长安',
      subtitle: '西京故都',
      reqArmy: 3200,
      foodCost: 580,
      defense: 3100,
      occupied: false,
      desc: '高祖建业之西京！克复长安，四百年汉家正统威震天下，天下归心！',
      reward: { food: 950, shock: 280, health: 10, monthlyFoodBonus: 220 },
      commander: '曹真·司马懿残部',
      battleLog: [
        '关中父老遥望汉军旌旗，泣不成声：“不图今日复见汉官威仪！”',
        '魏军依托长安高大城垣做困兽之斗，护城河畔火光冲天，喊杀声震彻云霄！',
        '陛下与相父联袂登坛誓师，三军将士高呼“兴复汉室”，如决堤洪流般涌入城阙！',
        '长安光复！未央宫旧址重升大汉赤龙旗，全城百姓焚香跪迎圣驾！'
      ],
      techLog: {
        black_powder: '震天雷轰开宣平门铁闸，长安内应百姓齐声欢呼，半日之内便定鼎西京！',
        repeating_crossbow: '连弩方阵清扫城头守军，汉军几乎以极小伤亡便夺下这座千年古都！'
      }
    },
    {
      id: 'luoyang',
      name: '洛阳',
      subtitle: '还于旧都',
      reqArmy: 4100,
      foodCost: 720,
      defense: 3950,
      occupied: false,
      desc: '曹魏帝都、中原核心！破洛阳，扫奸贼，告慰先帝与武侯在天之灵，一统天下！',
      reward: { food: 1500, shock: 500, health: 15, monthlyFoodBonus: 0 },
      commander: '魏帝曹叡',
      battleLog: [
        '大汉王师东出函谷关，兵临洛阳城下！曹叡惊恐失色，急调天下兵马勤王却无人敢应。',
        '阿斗策马立于阵前，身旁是羽扇纶巾、神采飞扬的诸葛丞相！',
        '“全军听令——还于旧都！”战鼓声震碎洛阳最后的侥幸，魏军纷纷倒戈献城！',
        '大汉赤旗高悬洛阳宫城！季汉中兴，九州重归大一统！'
      ],
      techLog: {
        black_powder: '百门震天雷齐发如礼炮轰鸣，洛阳城门瞬间洞开，曹魏君臣面如土色开城请降！',
        stirrup: '汉军重装铁骑踩着双边马镫横扫洛水河畔，天下再无敌手！'
      }
    }
  ],

  // 4. 强制相父休假互动彩蛋（12 个温馨/搞笑小剧场）
  VACATION_EGGS: [
    {
      title: '没收奏折大作战',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '阿斗亲自溜进相府，一把抽走相父手里的朱笔，强塞给他一根汉中竹钓竿。“相父，今日朕颁了《劳动法》，谁敢加班谁抗旨！”相父哭笑不得，只得乖乖去汉江钓鱼，竟钓起一条十斤大青鱼。',
      healthGain: 14,
      shockGain: 15
    },
    {
      title: '卧龙牌人体工学摇椅',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '你让天工坊连夜按人体工学曲度打造了一把带脚托的“卧龙躺椅”。相父半信半疑躺上去晃了两下，当场发出舒适的叹息，三分钟不到便盖着狐裘沉沉睡去。',
      healthGain: 15,
      shockGain: 20
    },
    {
      title: '赵云奉旨站岗拦加班',
      speaker: '赵云',
      portrait: 'zhaoyun',
      text: '你下旨让赵云抱剑守在书房门口：“相父只要敢摸奏折，子龙你就把墨砚端走！”相父与老将军大眼瞪小眼半晌，终究敌不过子龙一身正气，乖乖回屋午睡两个时辰。',
      healthGain: 13,
      shockGain: 18
    },
    {
      title: '御厨特供·枸杞红枣养生茶',
      speaker: '刘禅',
      portrait: 'adou',
      text: '你亲自熬了一大壶加了当归、红枣、枸杞的“大汉特调养生汤”，盯着相父喝得一滴不剩。“陛下，臣才四十八岁，怎的喝得像八十老翁？”话虽如此，相父嘴角压都压不住。',
      healthGain: 14,
      shockGain: 12
    },
    {
      title: '相府强制熄灯令',
      speaker: '蒋琬',
      portrait: 'jiangwan',
      text: '亥时刚过，你亲率御林军把相府的油灯挨个吹灭，只留一盏小夜灯。蒋琬在一旁疯狂点赞：“陛下圣明！臣等劝了三年没用，还是陛下直接拔灯芯管用！”',
      healthGain: 12,
      shockGain: 20
    },
    {
      title: '发明季汉麻将',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '为了帮相父换换脑子，你刻了副竹牌教相父、蒋琬、费祎打麻将。结果相父靠惊人算力连胡八把清一色，笑得羽扇乱颤，把两位尚书赢到当场写欠条！',
      healthGain: 15,
      shockGain: 28
    },
    {
      title: '汉中秘制清汤菌菇锅',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '你搬来改良铜火锅，用秦岭野山菌配乌鸡熬出鲜美高汤。相父原本只想吃两口就去算粮草，结果一筷子接一筷子，直夸：“此味只应天上有，陛下真乃神厨！”',
      healthGain: 14,
      shockGain: 15
    },
    {
      title: '相父的秘密琴会',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '你在桃林摆好七弦古琴，邀相父只谈风月不谈国事。一曲《梁父吟》毕，相父长舒一口郁结多年的胸中浊气：“得陛下如此明悟体恤，亮复何忧？”',
      healthGain: 16,
      shockGain: 22
    },
    {
      title: '强制体检与八段锦',
      speaker: '刘禅',
      portrait: 'adou',
      text: '你在校场领着相父和满朝文武做起了“大汉皇家八段锦”。相父起初觉得有失体统，做完三遍却觉肩颈酸痛全消，次日竟主动问：“陛下，今日还做那‘双手托天理三焦’吗？”',
      healthGain: 13,
      shockGain: 25
    },
    {
      title: '带相父逛成都夜市',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '你拉着微服的相父逛了一晚成都锦官城夜市，看百姓安居乐业、孩童提灯嬉戏。相父驻足良久，眼角微湿：“这便是先帝与亮拼尽性命也要守护的人间烟火啊。”',
      healthGain: 15,
      shockGain: 20
    },
    {
      title: '给阿斗批假条的反转',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '你把一张盖了传国玉玺的《丞相带薪年假批条》拍在案上：“三天假，不休扣绩效！”相父看着“绩效”二字愣了三秒，抚掌大笑：“陛下之奇思，亮甘拜下风！”',
      healthGain: 14,
      shockGain: 22
    },
    {
      title: '御赐绒毛护膝与暖手炉',
      speaker: '诸葛亮',
      portrait: 'zhuge_happy',
      text: '汉中阴冷潮湿，你让工匠造出紫铜镂空暖手炉塞进相父袖中。相父原本冰凉的手渐渐暖和过来，连连称奇：“有此神物，冬日行军再不怕老寒腿了！”',
      healthGain: 13,
      shockGain: 18
    }
  ],

  // 5. 短剧名场面事件库（30 个高质量三国经典梗 + 穿越反转爽文事件）
  EVENTS: [
    {
      id: 'qiaozhou_surrender',
      title: '谯周夜观天象劝降',
      tag: '名场面·打脸权臣',
      speaker: '谯周',
      role: '劝学从事',
      portrait: 'qiaozhou',
      dialogue: '“陛下！老臣昨夜观乾象，见客星犯帝座，益州气数已尽！北伐乃以卵击石，不如早早遣使向大魏称臣，还能保个安乐公的富贵啊！”',
      choices: [
        {
          text: '【霸气打脸】一脚踹翻星象图：“朕命由朕不由天！把谯周贬去汉中挑粪屯田！”',
          hint: true,
          tag: '爽文打脸',
          feedback: '你冷笑一声把星象图撕成两半：“别人穿越带系统，你个老东西搁这给我播天气预报？来人，送谯爱卿去汉中体验‘脚踏实地’！”满朝文武鸦雀无声，紧接着爆发出雷鸣般的“陛下圣明”！相父眼中精光大盛！',
          effects: { shock: 75, army: 80, health: 6 }
        },
        {
          text: '【现代科普】掏出日地月三球模型：“所谓客星不过彗星过境，别拿伪科学乱军心！”',
          tag: '降维打击',
          feedback: '你顺手拿案上的橘子、核桃和蜡烛演了一遍天体运行，当场把谯周讲得道心破碎、怀疑人生！太史令连夜改拜你为师，朝堂震惊值狂飙！',
          effects: { shock: 90, health: 4 }
        },
        {
          text: '【装傻敷衍】“爱卿说得有理，容朕回去吃碗冰粉慢慢想……”',
          tag: '躺平选项',
          isLazy: true,
          feedback: '谯周得意洋洋退下，武将们气得直拍大腿，相父在屏风后无奈地又咳嗽了两声……',
          effects: { food: 80, health: -6, shock: -15 }
        }
      ]
    },
    {
      id: 'jieting_masu',
      title: '街亭挂帅之争',
      tag: '名场面·改写历史',
      speaker: '马谡',
      role: '参军',
      portrait: 'masu',
      dialogue: '“陛下！丞相！街亭乃弹丸之地，谡自幼熟读兵书，愿立军令状镇守街亭！臣打算依山扎营，居高临下，定叫张郃有来无回！”',
      choices: [
        {
          text: '【沙盘打脸】“依山扎营？等人断了水道你喝西北风吗！命王平为主将、魏延督阵！”',
          hint: true,
          tag: '历史反转',
          feedback: '你一拍沙盘指出街亭水源死穴：“兵法是死的，张郃是活的！断你汲道三天，全军不战自溃！”马谡当场冷汗湿透重衣，扑通跪地：“陛下兵法竟胜臣十倍！”诸葛亮震惊得羽扇停在半空！',
          effects: { shock: 85, army: 110, health: 8 }
        },
        {
          text: '【知人善任】“幼常善谋不善断，调你入中军当参谋长，街亭交给老将赵云！”',
          tag: '稳健用人',
          feedback: '马谡虽略有失落却心服口服，转而在参谋部连献三条妙计；赵云披甲领命，军心大振！',
          effects: { shock: 60, army: 95, health: 6 }
        },
        {
          text: '【盲信军令状】“既然幼常立了军令状，那就交给你试试吧。”',
          tag: '重蹈覆辙',
          feedback: '没过几日八百里加急传来：马谡果然把营扎在了无水绝山上，险些酿成大祸，耗费大批粮草才救回残部！',
          effects: { food: -180, army: -120, health: -10 }
        }
      ]
    },
    {
      id: 'liyan_food',
      title: '李严虚报粮草延误军机',
      tag: '名场面·审计打脸',
      speaker: '李严',
      role: '骠骑将军·中都护',
      portrait: 'liyan',
      dialogue: '“陛下息怒！近日连绵秋雨、蜀道泥泞，运粮实在艰难……臣建议立即宣旨让丞相班师回朝，以免大军断粮啊！”',
      choices: [
        {
          text: '【现代审计】甩出“复式记账凭证”与暗桩账本：“雨才下三天，你账上少了三万石米去哪了？”',
          hint: true,
          tag: '会计降维',
          feedback: '你当殿公开“借贷平衡对账法”，精准揪出李严克扣民夫、倒卖官粮的铁证！李严脸色煞白瘫软在地，抄没私粮直接充实北伐军仓，满朝贪官吓得连夜退赃！',
          effects: { food: 420, shock: 90, health: 6 }
        },
        {
          text: '【雷霆换帅】当场剥夺李严督粮权，启用蒋琬总管后勤并建“分段接力转运站”！',
          tag: '物流改革',
          feedback: '蒋琬接手后采用你的“驿站分段换马”物流方案，运粮效率瞬间暴涨，前线再无后顾之忧！',
          effects: { food: 260, shock: 65, health: 7 }
        },
        {
          text: '【和稀泥】“李爱卿辛苦了，既然下雨，那先缓一缓吧。”',
          tag: '姑息养奸',
          isLazy: true,
          feedback: '李严暗自窃喜，前线却因粮草迟滞士气暴跌，相父气得一夜未眠。',
          effects: { food: -160, army: -60, health: -8 }
        }
      ]
    },
    {
      id: 'simayi_dress',
      title: '司马懿千里送女装羞辱',
      tag: '名场面·反向羞辱',
      speaker: '司马懿',
      role: '魏大都督（来使传话）',
      portrait: 'simayi',
      dialogue: '“哈哈哈！我家司马大都督托小人给诸葛村夫和蜀国小皇帝送来锦绣女装一套，还问一句：不敢出战的话，穿这身红裙可合身啊？”',
      choices: [
        {
          text: '【反向降维】现场举办“大汉高定蜀锦展”，反手给司马懿寄十套女装+《乌龟养殖大全》！',
          hint: true,
          tag: '爽感拉满',
          feedback: '你微笑试了试料子赞道：“司马老贼审美不错，可惜做工比我大汉蜀锦差远了！来人，回赠他十件大红嫁衣，外加锦旗一面：《天下第一缩头乌龟》！”使者气到吐血，消息传回魏营，司马懿当场气晕！',
          effects: { shock: 110, army: 90, health: 8 }
        },
        {
          text: '【心理战破防】笑着厚赏魏使，附信一封：“仲达兄，你家曹叡正怀疑你养寇自重呢！”',
          tag: '离间计',
          feedback: '魏使脸色大变连夜逃回！洛阳果然派监军彻查司马懿，魏军阵脚大乱，趁机收编了一批逃兵！',
          effects: { shock: 80, army: 130, health: 4 }
        },
        {
          text: '【震怒斩使】怒火中烧，下令全军盲目强攻司马懿大营！',
          tag: '中了激将',
          feedback: '正中司马懿下怀，汉军猛攻坚垒折损了不少粮草与兵力。',
          effects: { food: -150, army: -90, shock: 20 }
        }
      ]
    },
    {
      id: 'weiyan_ziwugu',
      title: '魏延献子午谷奇谋',
      tag: '名场面·战略推演',
      speaker: '魏延',
      role: '镇北将军',
      portrait: 'weiyan',
      dialogue: '“陛下！丞相太谨慎了！给末将五千精兵、五千负粮，十日内偷渡子午谷直袭长安！夏侯楙那草包必定弃城逃跑，关中一战可定！”',
      choices: [
        {
          text: '【硬核推演】展开秦岭等高线沙盘：“子午谷补给断绝风险90%，但朕准你率一万轻骑做奇兵侧击！”',
          hint: true,
          tag: '收服悍将',
          feedback: '你用精准的行军里程、热卡消耗与伏击概率算服了魏延，又给足了他当主攻奇兵的面子！魏延虎目含泪单膝跪地：“丞相只当我是莽夫，唯独陛下懂我！末将愿为陛下效死！”',
          effects: { army: 140, shock: 85, health: 5 }
        },
        {
          text: '【豪赌一把】“富贵险中求！给文长八千精锐和双倍干粮，突袭关中后方骚扰！”',
          tag: '高风险奇袭',
          feedback: '魏延虽未直取长安，却一把火烧了曹魏三座大粮仓，劫回大批军资，震动关中！',
          effects: { food: 350, army: -50, shock: 95 }
        },
        {
          text: '【严词斥责】“纯属冒险妄想！斥退魏延，以后不许再提！”',
          tag: '挫伤将心',
          feedback: '魏延愤愤不平离去，军中主战派士气低落，与杨仪矛盾进一步激化。',
          effects: { army: -70, shock: -10, health: -3 }
        }
      ]
    },
    {
      id: 'huanghao_flatter',
      title: '黄皓谄媚献“长生仙丹”',
      tag: '名场面·清君侧',
      speaker: '黄皓',
      role: '黄门小宦',
      portrait: 'huanghao',
      dialogue: '“陛下～北伐多累人呀！奴婢特意寻来一盒铅汞仙丹，还有十二位绝色舞姬，不如陛下移驾后宫享乐，国事全丢给相父操劳便是～”',
      choices: [
        {
          text: '【一脚踹翻】“铅汞重金属你想毒死朕？拉出去打五十板子，立《宦官永不干政碑》！”',
          hint: true,
          tag: '爽文清君侧',
          feedback: '你当场科普“水银中毒症状”，一脚把黄皓踹出大殿，立下铁碑刻明“内侍干政者立斩”！董允热泪盈眶高呼：“先帝在天有灵，可彻底瞑目矣！”',
          effects: { shock: 95, health: 8, army: 60 }
        },
        {
          text: '【废物利用】把黄皓发配到天工坊当“试药与扫厕所专员”，没收其私房钱充军！',
          tag: '精准创收',
          feedback: '从黄皓床底下竟搜出大批受贿金银，折合粮草三百石，百官拍手称快！',
          effects: { food: 300, shock: 70, health: 4 }
        },
        {
          text: '【欣然笑纳】“唔，舞姬留下看看歌舞放松一下，仙丹就算了。”',
          tag: '乐不思蜀倾向',
          isLazy: true,
          feedback: '朝臣见陛下沉迷享乐纷纷叹息，董允气得当殿撞柱劝谏，相父听闻后愁容满面。',
          effects: { health: -8, shock: -25, food: -60 }
        }
      ]
    },
    {
      id: 'zhaoyun_vanguard',
      title: '七旬赵云请战当先锋',
      tag: '名场面·老将丹心',
      speaker: '赵云',
      role: '镇东将军',
      portrait: 'zhaoyun',
      dialogue: '“陛下！某虽年逾古稀，尚能拉三石强弓、跨马提枪！先帝托孤之恩未报，老臣愿作北伐先锋，再破曹军十万！”',
      choices: [
        {
          text: '【致敬战神】亲自替老将军戴上保暖护膝：“子龙叔公乃定海神针，请任全军总教官兼中军大督！”',
          hint: true,
          tag: '温情高燃',
          feedback: '你红着眼眶扶起赵云：“当年长坂坡你护着朕，如今换朕护着你！请叔公替朕练出十万‘小赵云’！”老将军白发颤抖、热泪纵横，亲自日夜操练新军，全军战力暴涨！',
          effects: { army: 170, shock: 80, health: 6 }
        },
        {
          text: '【准奏披挂】御赐百炼亮银枪，命赵云率疑兵扼守箕谷吸引曹军主力！',
          tag: '老骥伏枥',
          feedback: '“常山赵子龙在此！”一声怒喝吓退曹真十万大军，汉军兵不血刃夺取大片战略要地！',
          effects: { army: 120, food: 180, shock: 75 }
        }
      ]
    },
    {
      id: 'jiangwei_recruit',
      title: '天水麒麟儿姜维来投',
      tag: '名场面·慧眼识珠',
      speaker: '姜维',
      role: '天水降将',
      portrait: 'jiangwei',
      dialogue: '“罪将姜维参见大汉天子！魏国太守疑我通蜀，走投无路方来归顺，群臣皆疑我是诈降，求陛下明察！”',
      choices: [
        {
          text: '【提前剧透】走下龙椅亲解缚绳：“伯约乃凉州上士、大汉未来栋梁！即刻封征西将军、入相府亲传！”',
          hint: true,
          tag: '全知封神',
          feedback: '你一口说出姜维平生抱负与天水地形细节，姜维惊为天人，当场泣血发誓：“士为知己者死，维誓死为大汉克复中原！”相父更是大喜过望，后继有人、心病大去！',
          effects: { army: 160, health: 10, shock: 85 }
        },
        {
          text: '【严加考验】“口说无凭，你带三百人去劫一座魏军哨卡当投名状！”',
          tag: '实战验货',
          feedback: '姜维当夜便提着魏军偏将首级与百车粮草凯旋，满朝再无一人敢质疑！',
          effects: { food: 220, army: 100, shock: 55 }
        }
      ]
    },
    {
      id: 'zhuge_cough',
      title: '相父中军帐深夜咳血',
      tag: '温情高虐·反转护父',
      speaker: '诸葛亮',
      role: '大汉丞相',
      portrait: 'zhuge_tired',
      dialogue: '“咳咳……陛下怎么深夜亲临？无妨，只是略感风寒……这三百份军务与二十杖以上刑狱，臣今夜必须亲自核完……”',
      choices: [
        {
          text: '【霸道护父】一把夺过奏折批下“朕来批”：“从今起二十杖以下归尚书台，相父你只管战略和睡觉！”',
          hint: true,
          tag: '制度减负',
          feedback: '你强行把相父按回榻上盖好棉被，连夜推行“分级授权制”，让蒋琬、费祎分担琐碎政务。相父看着你在灯下认真的侧脸，眼眶湿润：“先帝啊……阿斗真的长大了！”',
          effects: { health: 16, shock: 80, food: -50 }
        },
        {
          text: '【御医急救】立刻悬赏重金延请张仲景传人配制调理汤药，全天候照护相父！',
          tag: '重金续命',
          feedback: '虽耗费了不少府库钱粮，但名医妙手回春，相父气色肉眼可见地红润起来！',
          effects: { health: 18, food: -200, shock: 45 }
        },
        {
          text: '【口头安慰】“相父多注意身体呀，朕先回去歇着了。”',
          tag: '甩手掌柜',
          isLazy: true,
          feedback: '你走后相父又秉烛熬到了五更天，病情雪上加霜……',
          effects: { health: -10, shock: -15 }
        }
      ]
    },
    {
      id: 'yizhou_gentry',
      title: '益州豪强囤粮抬价',
      tag: '名场面·经济降维',
      speaker: '李氏族长',
      role: '益州世家代表',
      portrait: 'qiaozhou',
      dialogue: '“陛下，非是草民不爱国，实乃今年蜀中米贵，官府若要征粮，须得按市价三倍现银结算，否则……恐怕各郡县都要断供啊！”',
      choices: [
        {
          text: '【现代金融战】开仓放“汉中平价粮”+发行“大汉北伐国债”，同时宣布囤粮超标按通敌抄家！',
          hint: true,
          tag: '金融碾压',
          feedback: '先砸盘把米价打回原形，再亮出锦衣卫式审计账册，益州豪强一夜亏到哭爹喊娘，乖乖把囤积的陈粮全捐了出来，还争着抢购“北伐国债”！',
          effects: { food: 480, shock: 95, health: 4 }
        },
        {
          text: '【合作共赢】许诺克复关中后给益州世家优先发放“丝绸之路贸易特许牌照”！',
          tag: '画大饼大师',
          feedback: '世家们一听打下长安就能垄断西域暴利，瞬间化作最狂热的北伐赞助商，主动拉来三百车精粮！',
          effects: { food: 340, shock: 75, army: 40 }
        },
        {
          text: '【妥协花钱】咬牙答应加价采购，息事宁人。',
          tag: '被动挨宰',
          feedback: '豪强们见陛下软弱更加嚣张，府库被狠狠割了一波韭菜。',
          effects: { food: -140, shock: -20 }
        }
      ]
    },
    {
      id: 'wooden_ox_bottleneck',
      title: '木牛流马研发卡壳',
      tag: '名场面·科技降维',
      speaker: '诸葛亮',
      role: '大汉丞相',
      portrait: 'zhuge_happy',
      dialogue: '“陛下请看，臣设计的木牛流马虽已成型，但木轴摩擦太重，爬坡百步便发烫卡死，实在难解……”',
      choices: [
        {
          text: '【手绘神图】拿起炭笔画出“滚珠轴承+棘轮防溜坡+减震板簧”三视图！',
          hint: true,
          tag: '工科封神',
          feedback: '巧匠按图装上钢珠与棘轮后，满载四百斤粮草的木牛只需单手一推便轻松上坡！相父呆立半晌，喃喃道：“亮苦思三年不得其解，陛下三笔破之……莫非真是高祖托梦？”',
          effects: { shock: 115, food: 260, health: 8 }
        },
        {
          text: '【简化实用】“别追求像牛像马了，改成双轮独推独轮车+充草轮箍，造价低十倍！”',
          tag: '务实基建',
          feedback: '独轮手推车一周造出三千辆，翻山越岭如履平地，后勤效率飙升！',
          effects: { food: 320, shock: 75, health: 5 }
        }
      ]
    },
    {
      id: 'plague_camp',
      title: '汉中军营突发伤寒疫病',
      tag: '名场面·现代医学',
      speaker: '军中斥候',
      role: '前线军医官',
      portrait: 'scout',
      dialogue: '“启禀陛下！大营已有数百将士高热腹泻，军中巫医说这是冲撞了山神，要杀百头肥牛祭天祈福！”',
      choices: [
        {
          text: '【现代防疫】“什么山神！这是细菌感染！全军喝烧开的水、建隔离营、草木灰配猪油熬肥皂洗手！”',
          hint: true,
          tag: '降维抗疫',
          feedback: '你一口气甩出“饮水煮沸+病患隔离+石灰消毒+肥皂洗手”四连招！短短五日疫情彻底清零，原本濒死的将士全部康复，三军视你如活神仙，高呼万岁！',
          effects: { shock: 100, army: 110, health: 6 }
        },
        {
          text: '【广征良药】下令打开官仓调拨柴胡、黄连等药材，熬制大锅伤寒汤分发全军。',
          tag: '传统稳妥',
          feedback: '疫情得到有效控制，虽然耗去不少军费，但也稳住了军心。',
          effects: { food: -120, army: 40, shock: 35 }
        },
        {
          text: '【听信巫医】允许巫医跳大神祈福。',
          tag: '迷信误国',
          feedback: '疫病在营中迅速蔓延，大批精兵病倒，连相父都被传染了风寒！',
          effects: { army: -150, health: -8, food: -100 }
        }
      ]
    },
    {
      id: 'wu_envoy_jingzhou',
      title: '东吴使者索要荆州旧账',
      tag: '名场面·外交嘴炮',
      speaker: '东吴使臣',
      role: '江东特使',
      portrait: 'qiaozhou',
      dialogue: '“贵国如今兵精粮足，我家吴王特命外臣来问：若日后克复中原，可否先割汉中三郡以酬东吴联盟之谊？”',
      choices: [
        {
          text: '【霸气反杀】拍出“魏吴国力对比图”：“唇亡齿寒！朕北伐是在替你们挡曹魏，孙权该给朕交保护费！”',
          hint: true,
          tag: '外交爽文',
          feedback: '你一通地缘政治PPT式狂轰滥炸，最后加一句：“要么东吴出兵合肥牵制并送三万石军粮，要么朕明天就跟曹魏签互不侵犯条约！”使臣冷汗直流，当场签下援粮密约！',
          effects: { food: 350, shock: 95, health: 5 }
        },
        {
          text: '【商业诱饵】“地不能割，但朕可以把限量版‘大汉精钢刀’和蜀锦专营权卖给江东！”',
          tag: '贸易割韭菜',
          feedback: '江东大族疯狂扫货，大汉赚得盆满钵满，用东吴的钱养肥了自己的北伐军！',
          effects: { food: 280, shock: 75, army: 40 }
        }
      ]
    },
    {
      id: 'liaohua_school',
      title: '朝堂叹息“蜀中无大将”',
      tag: '名场面·黄埔军校',
      speaker: '费祎',
      role: '尚书令',
      portrait: 'jiangwan',
      dialogue: '“陛下，老一辈名将日渐凋零，如今竟要让年近六旬的廖化充当先锋，群臣皆忧后继无人啊……”',
      choices: [
        {
          text: '【季汉军校】“名将不是等来的，是批量培养的！开办‘大汉讲武堂’，寒门子弟皆可报考！”',
          hint: true,
          tag: '教育强军',
          feedback: '你亲任校长，请赵云、魏延、相父轮流授课，教材直接套用现代步炮协同与沙盘推演！三个月涌现出数十位青年虎将，彻底粉碎“蜀中无大将”的魔咒！',
          effects: { army: 180, shock: 90, food: -140, health: 6 }
        },
        {
          text: '【破格提拔】赏赐廖化金甲战马，推行“以老带新军功爵制”，斩首立功不分出身！',
          tag: '重赏之下',
          feedback: '老将廖化老泪纵横誓死报国，基层百夫长们个个卷到飞起，军力大涨！',
          effects: { army: 130, shock: 55 }
        }
      ]
    },
    {
      id: 'wei_envoy_mock',
      title: '曹魏使臣讥讽蜀地贫瘠',
      tag: '名场面·硬核炫富',
      speaker: '曹魏使臣',
      role: '洛阳特使',
      portrait: 'caowei',
      dialogue: '“听闻蜀地百姓连铁锅都买不起，士兵手里拿的还是青铜锈矛？大魏地大物博，劝陛下还是别打肿脸充胖子了！”',
      choices: [
        {
          text: '【降维打脸】当堂命护卫用炒钢环首刀一刀斩断魏使佩戴的御赐宝剑，再端上一碗白糖红烧肉！',
          hint: true,
          tag: '硬核炫技',
          feedback: '看着断成两截的曹魏名剑和香气扑鼻的雪白霜糖，魏使下巴差点掉到地上！回国后满朝传播“蜀国富可敌国、神兵天降”，曹魏边境守军士气直接腰斩！',
          effects: { shock: 105, army: 85, health: 4 }
        },
        {
          text: '【带货反杀】“既然贵国这么富，这十匹蜀锦和玻璃镜子折价五千石小麦卖给你们，不谢！”',
          tag: '反向创收',
          feedback: '魏使被精致的镜子晃花了眼，咬牙掏空出使经费买回去献给曹叡，大汉白嫖一大波军粮！',
          effects: { food: 340, shock: 75 }
        }
      ]
    },
    {
      id: 'nanman_tribute',
      title: '孟获携南中酋长来朝',
      tag: '名场面·大后方稳固',
      speaker: '孟获',
      role: '南中御史中丞',
      portrait: 'weiyan',
      dialogue: '“哈哈哈哈！陛下！俺老孟感念丞相七擒七纵之恩，今日特意带了南中象兵、藤甲和十万斤奇珍药材前来助阵北伐！”',
      choices: [
        {
          text: '【茶马互联】设立“汉夷自由贸易区”，教南中种茶制盐，换取源源不断的战马与藤甲兵！',
          hint: true,
          tag: '双赢大策',
          feedback: '孟获听完拍着胸脯震天响：“以后谁敢动大汉一根毫毛，俺老孟带南中十万儿郎先踏平他！”大后方彻底稳如泰山，兵源粮草滚滚而来！',
          effects: { food: 260, army: 150, shock: 80, health: 5 }
        },
        {
          text: '【技术改良】叮嘱孟获：“藤甲怕火攻，给藤甲刷上防火泥浆和熟桐油，再编入先锋营！”',
          tag: '细节拉满',
          feedback: '孟获惊叹陛下连火攻弱点都一眼看穿，改良后的特种藤甲营刀枪不入、水火难侵！',
          effects: { army: 180, shock: 75 }
        }
      ]
    },
    {
      id: 'dongyun_harem',
      title: '董允死谏削减后宫开支',
      tag: '名场面·明君人设',
      speaker: '董允',
      role: '侍中',
      portrait: 'jiangwan',
      dialogue: '“陛下！古者天子后妃不过十二人，如今宫中采女已有二十余人，耗费脂粉钱粮甚巨！臣斗胆请陛下以北伐为重！”',
      choices: [
        {
          text: '【顺水推舟】“爱卿说得太对了！后宫缩编一半，朕的御膳减为三菜一汤，省下的钱全给前线加肉！”',
          hint: true,
          tag: '圣主降临',
          feedback: '董允当场呆住，随后扑通跪地泣不成声：“臣以小人之心度圣君之腹，罪该万死！”消息传到前线，十万大军士气爆棚，发誓死战不退！',
          effects: { food: 280, army: 110, shock: 85, health: 7 }
        },
        {
          text: '【搞宫廷副业】“裁员多没面子，让后宫女官成立‘大汉皇家蜀锦高定工坊’，自负盈亏赚军费！”',
          tag: '商业鬼才',
          feedback: '皇室联名款蜀锦在东吴和魏国炒到天价，后宫不仅不花钱，居然成了北伐最大赞助商！',
          effects: { food: 380, shock: 95 }
        }
      ]
    },
    {
      id: 'weiyan_yangyi',
      title: '魏延与杨仪中军拔剑',
      tag: '名场面·职场调解',
      speaker: '魏延',
      role: '征西大将军',
      portrait: 'weiyan',
      dialogue: '“杨仪你个酸腐文吏，竟敢在酒席上骂老子是粗鄙武夫！今天有你没我，看刀！”（杨仪泪流满面缩在柱子后喊救命）',
      choices: [
        {
          text: '【权责分离】当场签发“大汉军政分离令”：“魏延只管前线砍人，杨仪专管后勤算账，互不隶属，违令者连坐！”',
          hint: true,
          tag: '现代管理学',
          feedback: '你把两人的汇报线彻底拆开，用清晰的 KPI 绑定：“魏延攻城杨仪涨薪，杨仪供粮魏延请功！”二人面面相觑，居然握手言和，相父一块心头大石终于落地！',
          effects: { health: 9, army: 100, shock: 80 }
        },
        {
          text: '【各打五十大板】罚二人一起去校场劈柴三日，谁先笑谁赢！',
          tag: '搞笑调停',
          feedback: '两个大汉重臣在全军围观下比赛劈柴，竟劈出了革命友谊，全军笑作一团，士气大振！',
          effects: { shock: 65, army: 70, health: 5 }
        }
      ]
    },
    {
      id: 'caozhen_insult',
      title: '曹真阵前叫骂挑衅',
      tag: '名场面·电音骂阵',
      speaker: '曹真',
      role: '大魏大司马',
      portrait: 'caowei',
      dialogue: '“哈哈哈！对面的蜀国小儿和诸葛村夫听着，尔等偏安一隅、苟延残喘，还不速速下马受降！”',
      choices: [
        {
          text: '【物理扩音】搬出天工坊造的“两丈青铜大喇叭”，亲自用押韵 Rap 细数曹家篡汉黑历史！',
          hint: true,
          tag: '降维嘴炮',
          feedback: '大喇叭声震十里，你字字诛心、句句押韵，从曹操挖坟说到曹真丢脸，三万魏军听得清清楚楚！曹真一口老血喷在马脖子上，当场气得从马背栽了下去！',
          effects: { shock: 115, army: 110, health: 6 }
        },
        {
          text: '【不讲武德】趁曹真还在大放厥词，令神射手一箭射断他的大司马帅旗！',
          tag: '精准狙击',
          feedback: '羽箭破空而去，魏军大旗轰然倒地！魏军以为不祥之兆纷纷后撤，汉军趁机大胜一场！',
          effects: { army: 130, shock: 75 }
        }
      ]
    },
    {
      id: 'autumn_rain_rations',
      title: '斜谷暴雨军粮受潮危机',
      tag: '名场面·后勤破局',
      speaker: '蒋琬',
      role: '大司农',
      portrait: 'jiangwan',
      dialogue: '“陛下大事不好！斜谷连降七日暴雨，运往前线的生米大批受潮发霉，再这样下去三军就要断炊了！”',
      choices: [
        {
          text: '【现代军粮】立刻推广“油纸防水包+压缩炒面肉干+便携固态酒精炉”，生米改熟食！',
          hint: true,
          tag: '硬核后勤',
          feedback: '炒熟的麦粉配猪油盐巴压成砖块，用桐油油布严密包裹，不怕雨淋、开水一冲即食！前线将士含泪狂炫：“这比家里过年吃得还香！”',
          effects: { food: 320, shock: 90, health: 6 }
        },
        {
          text: '【紧急烘干】征调民夫沿途搭建干柴烤房，虽耗些人工，但保住了大部分军粮。',
          tag: '应急抢险',
          feedback: '紧急抢救回大半军粮，前线危机有惊无险地度过。',
          effects: { food: 120, shock: 35 }
        }
      ]
    },
    {
      id: 'salt_well_crisis',
      title: '蜀中盐井枯竭危机',
      tag: '名场面·工业奇迹',
      speaker: '天工巧匠',
      role: '盐铁官',
      portrait: 'artisan',
      dialogue: '“陛下！临邛老盐井卤水枯竭，食盐涨价十倍，将士吃不到盐巴连刀都举不动了！”',
      choices: [
        {
          text: '【卓筒深井】画下“冲击钻探法+竹筒提卤+天然气煮盐”图纸：“往下再打三十丈，下面全是宝藏！”',
          hint: true,
          tag: '地质封神',
          feedback: '工匠半信半疑往下钻探，竟轰然喷出浓郁高盐卤水与可燃火井！大汉盐税暴涨十倍，连曹魏边境百姓都偷渡过来买“大汉雪花精盐”！',
          effects: { food: 450, shock: 105, army: 60 }
        },
        {
          text: '【官府平准】动用储备粮从巴蜀周边高价调盐救急。',
          tag: '破财免灾',
          feedback: '虽然耗费了一笔粮草，但总算保住了前线将士的盐分补给。',
          effects: { food: -140, army: 30 }
        }
      ]
    },
    {
      id: 'simayi_rumor',
      title: '司马懿散播“阿斗痴愚”谣言',
      tag: '名场面·公关反转',
      speaker: '军中斥候',
      role: '暗卫统领',
      portrait: 'scout',
      dialogue: '“陛下！魏国细作在关中到处编排歌谣，嘲笑陛下是扶不起的阿斗，只会斗蟋蟀、靠诸葛亮撑门面！”',
      choices: [
        {
          text: '【反向营销】亲自写篇《致关中父老公开信》发传单：“若朕真痴愚，司马懿怎被朕打得躲在乌龟壳里？”',
          hint: true,
          tag: '舆论反杀',
          feedback: '公开信句句扎心、文采飞扬，还附赠了大汉免税政策！关中百姓传阅后笑翻天，三座魏国县城竟连夜写密信表示愿开城归降！',
          effects: { shock: 100, army: 120, health: 5 }
        },
        {
          text: '【将计就计】假装在成都大办蟋蟀大赛麻痹魏军，暗中悄悄完成大军集结！',
          tag: '影帝附体',
          feedback: '司马懿果然上当放松警惕，汉军奇袭得手，白赚一大批粮草与战马！',
          effects: { food: 280, army: 90, shock: 85 }
        }
      ]
    },
    {
      id: 'jiangwan_nap',
      title: '弹劾蒋琬“白日酣睡”',
      tag: '名场面·识人之明',
      speaker: '御史',
      role: '纠察御史',
      portrait: 'qiaozhou',
      dialogue: '“陛下！臣亲眼看见参军蒋琬白日里大醉酣睡、不理案牍，请陛下立刻治其怠政之罪！”',
      choices: [
        {
          text: '【力排众议】大笑扶起蒋琬：“公琰乃社稷大器，岂是百里之才！朕升你为长史，专替相父分忧！”',
          hint: true,
          tag: '伯乐慧眼',
          feedback: '蒋琬感念知遇之恩，从此殚精竭虑总领成都政务，后方治理得井井有条，相父再也不用两头操劳！',
          effects: { health: 10, food: 200, shock: 75 }
        },
        {
          text: '【敲打提醒】私下找蒋琬促膝长谈，勉励他克制饮酒、勤理国政。',
          tag: '宽厚仁君',
          feedback: '蒋琬羞愧领命，从此戒酒办公，效率大增。',
          effects: { health: 5, food: 120, shock: 40 }
        }
      ]
    },
    {
      id: 'silk_for_horses',
      title: '西域胡商求购大汉蜀锦',
      tag: '名场面·跨国贸易',
      speaker: '西域商队',
      role: '凉州大商',
      portrait: 'artisan',
      dialogue: '“尊贵的大汉皇帝！你们汉中织出的织金蜀锦在西域比黄金还贵！我们愿用五百匹大宛良驹换取独家代理权！”',
      choices: [
        {
          text: '【奢侈品打法】推出“限量编号·武侯联名款蜀锦”，拍卖代理权，良驹与粮草我全都要！',
          hint: true,
          tag: '营销大师',
          feedback: '饥饿营销直接引爆西域贵族圈，商队竞相抬价，不仅送来八百匹顶级战马，还附赠大量西域干果与军粮！',
          effects: { army: 160, food: 260, shock: 95 }
        },
        {
          text: '【平价换马】爽快成交，全部换成优质凉州战马装备骑兵！',
          tag: '强军优先',
          feedback: '汉军骑兵换装良驹，机动能力大幅跃升！',
          effects: { army: 190, shock: 50 }
        }
      ]
    },
    {
      id: 'guan_zhang_sons',
      title: '关兴张苞争抢先锋虎符',
      tag: '名场面·虎父无犬子',
      speaker: '关兴·张苞',
      role: '年轻将星',
      portrait: 'weiyan',
      dialogue: '“陛下！末将乃关羽（张飞）之子！这一仗先锋虎符必须归我，我要让曹魏再尝尝青龙刀与丈八蛇矛的滋味！”',
      choices: [
        {
          text: '【合成营演练】“别争了！朕成立‘桃园合成旅’，关兴统重骑、张苞统步战，谁配合默契赏双倍军功！”',
          hint: true,
          tag: '王牌之师',
          feedback: '两位少年将军一改各自为战的毛病，步骑协同练得如臂使指！演习场上所向披靡，宛如关张二圣重临人间！',
          effects: { army: 175, shock: 85, health: 4 }
        },
        {
          text: '【比武定夺】在校场摆下擂台，谁赢谁当先锋！',
          tag: '尚武励军',
          feedback: '二人大战百回合难分胜负，全军看得热血沸腾，士气高涨！',
          effects: { army: 120, shock: 60 }
        }
      ]
    },
    {
      id: 'haozhao_preview',
      title: '探马来报：郝昭狂修陈仓城',
      tag: '名场面·情报先机',
      speaker: '军中斥候',
      role: '前线细作',
      portrait: 'scout',
      dialogue: '“陛下！曹真派名将郝昭死守陈仓，城墙加厚三尺、还准备了大量火箭克制云梯，硬攻恐怕损失惨重！”',
      choices: [
        {
          text: '【针对性备战】下令天工坊连夜试制“防火湿牛皮战车+掘地道听声瓮”，提前把郝昭的招数全拆光！',
          hint: true,
          tag: '料敌先机',
          feedback: '你把郝昭历史上守城的招数逐一画在黑板上拆解，诸葛亮听得目瞪口呆：“陛下莫非在郝昭床底下安了探子？”攻城准备万无一失！',
          effects: { shock: 90, army: 120, health: 5 }
        },
        {
          text: '【心理瓦解】派人给郝昭的同乡靳详写信加送厚礼，暗中策反陈仓城内工匠。',
          tag: '谍战布局',
          feedback: '虽未能劝降死忠的郝昭，却摸清了陈仓粮仓与暗门位置，收获颇丰！',
          effects: { food: 180, shock: 65, army: 60 }
        }
      ]
    },
    {
      id: 'zhuge_zhan_edu',
      title: '百官捧杀年幼的诸葛瞻',
      tag: '名场面·防微杜渐',
      speaker: '诸葛亮',
      role: '大汉丞相',
      portrait: 'zhuge_tired',
      dialogue: '“陛下，犬子思远（诸葛瞻）才刚懂事，朝中便有人夸他有臣之风采，臣生怕他早慧而骄、日后不堪大用……”',
      choices: [
        {
          text: '【现代素质教育】“交给我！送进大汉讲武堂学数理和实战，再下基层县衙当三年小吏，谁敢吹捧我贬谁！”',
          hint: true,
          tag: '破除魔咒',
          feedback: '你彻底断绝了诸葛瞻“纸上谈兵”的历史悲剧！相父深深一揖，满眼感激：“陛下不仅救大汉，更救我诸葛一门！”',
          effects: { health: 10, shock: 75, army: 60 }
        },
        {
          text: '【御前伴读】留在宫中与朕一同读书批奏折，言传身教！',
          tag: '君臣佳话',
          feedback: '诸葛瞻耳濡目染学得一身务实本领，君臣父子情谊愈发深厚。',
          effects: { health: 7, shock: 55 }
        }
      ]
    },
    {
      id: 'royal_academy',
      title: '宗室皇亲闲散无事生非',
      tag: '名场面·全员KPI',
      speaker: '刘永',
      role: '鲁王（阿斗之弟）',
      portrait: 'adou',
      dialogue: '“皇兄！朝政有相父，打仗有将军，我们这些皇族子弟整天闲着斗鸡走狗，反被御史天天写奏折骂……”',
      choices: [
        {
          text: '【大汉科学院】“闲着干嘛！皇兄封你当‘大汉皇家研究院院长’，带宗室专攻农具、医药和机械！”',
          hint: true,
          tag: '激活人才',
          feedback: '皇室子弟不差钱又有闲，一头扎进格物致知竟然搞出十多项实用小发明，御史们集体闭嘴转粉！',
          effects: { shock: 90, food: 220, health: 4 }
        },
        {
          text: '【军营历练】“都给朕去汉中军营从伙夫做起，打下长安封大郡！”',
          tag: '皇家表率',
          feedback: '皇亲国戚亲自上阵扛粮练兵，三军感动到士气爆棚！',
          effects: { army: 130, shock: 70 }
        }
      ]
    },
    {
      id: 'luoyang_spy',
      title: '洛阳密探急报：曹魏内讧',
      tag: '名场面·趁火打劫',
      speaker: '军中斥候',
      role: '洛阳潜伏暗桩',
      portrait: 'scout',
      dialogue: '“密报陛下！魏帝曹叡大兴土木修建芳林园，耗尽国库民怨沸腾，曹氏宗亲与司马家族暗中互掐！”',
      choices: [
        {
          text: '【精准添柴】派细作在洛阳散发《魏帝荒淫实录》，同时高薪招募流离失所的关中工匠与流民！',
          hint: true,
          tag: '釜底抽薪',
          feedback: '数万中原流民与顶尖工匠扶老携幼奔赴汉中：“听说大汉皇帝管饱还发田！”大汉人口军力暴涨，曹魏后院起火！',
          effects: { army: 150, food: 240, shock: 95 }
        },
        {
          text: '【暗中囤资】趁曹魏通胀物价飞涨，派商队低价抄底中原铁矿与战马！',
          tag: '做空曹魏',
          feedback: '一波精准跨国套利，大汉军械库堆得满满当当！',
          effects: { army: 180, shock: 70 }
        }
      ]
    },
    {
      id: 'lebusishu_test',
      title: '梦中魅影：安乐公的诱惑',
      tag: '隐藏分支·灵魂拷问',
      speaker: '神秘幻影',
      role: '前世史书残影',
      portrait: 'adou',
      dialogue: '“阿斗啊……北伐何其艰难？何必辛辛苦苦跟司马懿拼命？不如放下担子躺平享乐，哪怕将来做个‘此间乐，不思蜀’的安乐公，也能安享晚年啊……”',
      choices: [
        {
          text: '【拔剑斩魔】“滚！朕既然穿成了刘禅，就要让相父长命百岁，让大汉赤旗插满洛阳城！”',
          hint: true,
          tag: '热血觉醒',
          feedback: '一剑斩碎史书残影！你从梦中惊醒，胸中豪气干云，连夜写下《新出师表》挂于殿门，百官读罢热泪盈眶！',
          effects: { shock: 120, army: 120, health: 8 }
        },
        {
          text: '【摆烂一瞬】“好像……当个咸鱼皇帝天天吃火锅也不错？”',
          tag: '躺平分支',
          isLazy: true,
          feedback: '你一连数日停朝享乐，朝堂上下人心浮动，历史似乎正在滑向某个熟悉又滑稽的角落……',
          effects: { food: 120, health: -8, shock: -30 }
        }
      ]
    }
  ],

  // 6. 多结局定义
  ENDINGS: {
    dual_sages: {
      id: 'dual_sages',
      title: '双圣临朝·相父百岁',
      rank: 'SSR · 隐藏真结局',
      badge: '🏆',
      theme: 'gold',
      subtitle: '满血卧龙伴圣主，四百年大汉再启黄金盛世',
      epilogue: '建兴盛世，大汉王师踏破洛阳！更令天下震动的是，诸葛丞相不仅未曾积劳成疾，反而在陛下“强制休假+黑科技工业革命”的悉心护持下精神矍铄、寿逾百岁！\n\n未央宫前，满血卧龙手摇羽扇，与手握现代科技蓝图的大汉天子并肩而立。后世史书记载：“季汉中兴，君臣相得如鱼得水，世称‘双圣临朝’！”'
    },
    han_restored: {
      id: 'han_restored',
      title: '一统天下·季汉中兴',
      rank: 'S · 辉煌正统结局',
      badge: '🐉',
      theme: 'gold',
      subtitle: '北定中原，攘除奸凶，兴复汉室，还于旧都',
      epilogue: '洛阳城头，大汉赤龙旗迎风猎猎！曾经被后世嘲讽“扶不起的阿斗”，凭跨时代远见与雷霆手腕，一步步逆天改命，亲手终结了三国乱世！\n\n太庙祭典之上，诸葛亮率百官伏地高呼：“臣等幸不辱命，今日还于旧都！”汉家正统，再续三百年辉煌！'
    },
    lebusishu: {
      id: 'lebusishu',
      title: '乐不思蜀·躺平大帝',
      rank: 'A · 搞笑隐藏结局',
      badge: '🍡',
      theme: 'amber',
      subtitle: '此间乐，不思北伐也',
      epilogue: '连续多月坚持贯彻“能躺绝不坐、能摸绝不干”的摆烂哲学，你在成都把火锅、麻将、蜀锦高定玩到了极致。北伐之事早已抛诸脑后，司马家派来议和时，你啃着兔头乐呵呵地签了《蜀魏永久休战吃喝协议》。\n\n虽未一统天下，但你活成了三国活得最久、吃得最胖的传奇“躺平大帝”——只是相父每晚都在书房里默默擦拭羽扇，叹息不已。'
    },
    star_falls: {
      id: 'star_falls',
      title: '星落五丈原',
      rank: 'B · 历史悲歌结局',
      badge: '🌠',
      theme: 'crimson',
      subtitle: '出师未捷身先死，长使英雄泪满襟',
      epilogue: '秋风萧瑟，一颗赤红巨星自五丈原上空缓缓坠落。因你长期疏于分担政务、未能及时让相父休养生息，武侯终究耗尽了最后一滴心血，溘然长逝于军帐之中。\n\n“陛下……臣未能助您克复中原，实乃平生大恨……” 临终遗表墨迹未干，大军悲痛撤回汉中。或许重来一世，你会早些夺过他手中的朱笔，护他安康。'
    },
    out_of_food: {
      id: 'out_of_food',
      title: '出师未捷·断粮折戟',
      rank: 'C · 失败结局',
      badge: '🥀',
      theme: 'crimson',
      subtitle: '兵马未动，粮草先绝',
      epilogue: '汉中粮仓见底，前线大军断炊三日，营中哗变四起，不得不忍痛下令全军撤回成都。曹魏趁势反攻，北伐宏图付诸东流。\n\n“打仗就是打后勤啊！”你望着空空如也的粮仓痛定思痛——下一周目，定要先屯田、搞曲辕犁、把粮草堆到溢出！'
    }
  }
};
