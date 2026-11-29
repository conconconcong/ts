/* V0.30 historical and explicitly provisional skill records. */
const V30_DATA={
  "skills": {
    "龙形圣体": {
      "type": "被动",
      "desc": "增加耐力和气血上限",
      "effect": "hp"
    },
    "魔化鳞甲": {
      "type": "被动",
      "desc": "提升法术防御",
      "effect": "magicArmor"
    },
    "龙鳞甲胄": {
      "type": "被动",
      "desc": "提升物理防御",
      "effect": "armor"
    },
    "烈焰祝福": {
      "type": "被动",
      "desc": "提升法术攻击",
      "effect": "magic"
    },
    "焰灵护体": {
      "type": "被动",
      "desc": "提升法术防御",
      "effect": "magicArmor"
    },
    "浴火重生": {
      "type": "被动",
      "desc": "倒下后复活；单机每场一次",
      "effect": "revive"
    },
    "火焰甲胄": {
      "type": "被动",
      "desc": "提升物理防御",
      "effect": "armor"
    },
    "火焰迅捷": {
      "type": "被动",
      "desc": "提高速度；当前固定回合制暂不结算",
      "effect": "pending"
    },
    "元素守护（抗魔）": {
      "type": "被动",
      "desc": "法术防御",
      "effect": "magicArmor"
    },
    "元素守护（坚硬）": {
      "type": "被动",
      "desc": "物理防御",
      "effect": "armor"
    },
    "元素祝福": {
      "type": "被动",
      "desc": "提升法术攻击",
      "effect": "magic"
    },
    "元素守护（暴击）": {
      "type": "被动",
      "desc": "提升物理暴击；括号是本地区分标识",
      "effect": "crit"
    },
    "元素守护（闪避）": {
      "type": "被动",
      "desc": "提升双闪避；括号是本地区分标识",
      "effect": "dodge"
    },
    "元素守护（复仇）": {
      "type": "被动",
      "desc": "物理命中后可能追加法术攻击",
      "effect": "follow"
    },
    "战斗智慧": {
      "type": "被动",
      "desc": "提高法力上限",
      "effect": "mp"
    },
    "战斗艺术": {
      "type": "被动",
      "desc": "提高物理攻击与暴击",
      "effect": "physcrit"
    },
    "战斗信仰": {
      "type": "被动",
      "desc": "提高闪避",
      "effect": "dodge"
    },
    "战斗韧性": {
      "type": "被动",
      "desc": "提高耐力和物防",
      "effect": "hparmor"
    },
    "战斗狂热": {
      "type": "被动",
      "desc": "提高暴击；速度暂不结算",
      "effect": "crit"
    },
    "冥想": {
      "type": "被动",
      "desc": "回合恢复法力",
      "effect": "regen"
    },
    "智慧守护": {
      "type": "被动",
      "desc": "法力分担所受伤害",
      "effect": "manaShield"
    },
    "智慧超群": {
      "type": "被动",
      "desc": "增强智力与法术伤害",
      "effect": "magic"
    },
    "招架": {
      "type": "被动",
      "desc": "提升物理防御",
      "effect": "armor"
    },
    "金丝软甲": {
      "type": "被动",
      "desc": "提升物理防御",
      "effect": "armor"
    },
    "健壮": {
      "type": "被动",
      "desc": "提升耐力与气血",
      "effect": "hp"
    },
    "法术洞察": {
      "type": "被动",
      "desc": "提升法术闪避；当前敌方未分法术攻击",
      "effect": "pending"
    },
    "法术精通": {
      "type": "被动",
      "desc": "提升法术攻击",
      "effect": "magic"
    },
    "家传宝剑": {
      "type": "被动",
      "desc": "提高物理攻击",
      "effect": "phys"
    },
    "灵力庇佑": {
      "type": "被动",
      "desc": "精灵系活动天赋；单机暂用法力上限加成",
      "effect": "mp"
    },
    "万法归宗": {
      "type": "被动",
      "desc": "精灵系活动天赋；单机暂用法攻加成",
      "effect": "magic"
    },
    "生命庇佑": {
      "type": "被动",
      "desc": "妖怪系等活动天赋；单机暂用气血加成",
      "effect": "hp"
    },
    "黑暗视觉": {
      "type": "被动",
      "desc": "妖怪系活动天赋；原版具体效果待核实",
      "effect": "pending"
    },
    "红色尖角": {
      "type": "被动",
      "desc": "提高法术攻击",
      "effect": "magic"
    },
    "红色犄角": {
      "type": "被动",
      "desc": "提高双防",
      "effect": "armor"
    },
    "蓝色尖角": {
      "type": "被动",
      "desc": "提高物理攻击",
      "effect": "phys"
    },
    "黑色三连星": {
      "type": "被动",
      "desc": "提高气血、法力；速度暂不结算",
      "effect": "hpmp"
    },
    "蓝色犄角": {
      "type": "被动",
      "desc": "提高双防",
      "effect": "armor"
    },
    "粉红之种": {
      "type": "被动",
      "desc": "提高气血、法力；速度暂不结算",
      "effect": "hpmp"
    },
    "长寿": {
      "type": "被动",
      "desc": "提高寿命上限；当前存档只记录剩余寿命",
      "effect": "pending"
    },
    "天生蛮力": {
      "type": "被动",
      "desc": "物攻加成",
      "effect": "phys"
    },
    "生命祝福": {
      "type": "被动",
      "desc": "气血加成",
      "effect": "hp"
    },
    "天生灵性": {
      "type": "被动",
      "desc": "法力加成",
      "effect": "mp"
    },
    "野性赐福": {
      "type": "被动",
      "desc": "耐力加成",
      "effect": "hp"
    },
    "嗜血狂暴": {
      "type": "被动",
      "desc": "物理暴击",
      "effect": "crit"
    },
    "自然屏障": {
      "type": "被动",
      "desc": "法术防御",
      "effect": "magicArmor"
    },
    "魔性毛皮": {
      "type": "被动",
      "desc": "法术防御",
      "effect": "magicArmor"
    },
    "魔力鳞片": {
      "type": "被动",
      "desc": "法术防御",
      "effect": "magicArmor"
    },
    "硬甲壳": {
      "type": "被动",
      "desc": "物理防御",
      "effect": "armor"
    },
    "火魔爆": {
      "type": "主动",
      "desc": "全体法术攻击，附带灼烧",
      "mode": "magic",
      "scope": "all",
      "effect": "burn",
      "life": 0
    },
    "风魔爆": {
      "type": "主动",
      "desc": "全体法术伤害，消耗寿命",
      "mode": "magic",
      "scope": "all",
      "effect": "",
      "life": 1
    },
    "土魔爆": {
      "type": "主动",
      "desc": "全体法术伤害；迟缓用本地减速状态近似",
      "mode": "magic",
      "scope": "all",
      "effect": "slow",
      "life": 0
    },
    "雷魔爆": {
      "type": "主动",
      "desc": "群体法术攻击；单机效果近似",
      "mode": "magic",
      "scope": "all",
      "effect": "stun",
      "life": 0
    },
    "龙息·乱": {
      "type": "主动",
      "desc": "十字法术攻击，随机附带状态；消耗寿命",
      "mode": "magic",
      "scope": "cross",
      "effect": "random",
      "life": 1
    },
    "灵幻龙爪": {
      "type": "主动",
      "desc": "单体法术攻击",
      "mode": "magic",
      "scope": "single",
      "effect": "",
      "life": 0
    },
    "法力灼烧": {
      "type": "主动",
      "desc": "单体法术攻击，额外削减有法力属性的目标法力",
      "mode": "magic",
      "scope": "single",
      "effect": "manaBurn",
      "life": 0
    },
    "断月十字斩": {
      "type": "主动",
      "desc": "十字物理攻击",
      "mode": "physical",
      "scope": "cross",
      "effect": "",
      "life": 0
    },
    "法力吸取（物理）": {
      "type": "主动",
      "desc": "单体物理攻击并吸取目标法力，消耗寿命",
      "mode": "physical",
      "scope": "single",
      "effect": "drain",
      "life": 1
    },
    "法力吸取（法术）": {
      "type": "主动",
      "desc": "单体法术攻击并吸取目标法力，消耗寿命",
      "mode": "magic",
      "scope": "single",
      "effect": "drain",
      "life": 1
    },
    "吸血魔刃": {
      "type": "主动",
      "desc": "单体物理攻击，恢复自身气血；消耗寿命",
      "mode": "physical",
      "scope": "single",
      "effect": "leech",
      "life": 1
    },
    "冲撞": {
      "type": "主动",
      "desc": "物理攻击，有概率波及相邻敌人",
      "mode": "physical",
      "scope": "adjacent",
      "effect": "",
      "life": 0
    },
    "三倍速冲击": {
      "type": "主动",
      "desc": "十字物理攻击；混乱以短暂无法行动近似",
      "mode": "physical",
      "scope": "cross",
      "effect": "stun",
      "life": 0
    },
    "羊驼之声": {
      "type": "主动",
      "desc": "全体法术伤害，附带迟缓",
      "mode": "magic",
      "scope": "all",
      "effect": "slow",
      "life": 0
    },
    "喜洋羊之声": {
      "type": "主动",
      "desc": "全体法术伤害，附带迟缓",
      "mode": "magic",
      "scope": "all",
      "effect": "slow",
      "life": 0
    },
    "祈福": {
      "type": "辅助",
      "desc": "恢复宠物自身气血",
      "mode": "support",
      "scope": "self",
      "effect": "heal",
      "life": 0
    },
    "援护": {
      "type": "辅助",
      "desc": "本回合为人物承担伤害",
      "mode": "support",
      "scope": "ally",
      "effect": "guard",
      "life": 0
    },
    "火焰环绕": {
      "type": "辅助",
      "desc": "友方受击时反伤；本地以保护人物近似",
      "mode": "support",
      "scope": "ally",
      "effect": "reflect",
      "life": 0
    },
    "元素力量（迅捷）": {
      "type": "辅助",
      "desc": "速度与物理闪避；固定回合制用闪避加成近似",
      "mode": "support",
      "scope": "self",
      "effect": "dodge",
      "life": 0
    },
    "元素力量（法术）": {
      "type": "辅助",
      "desc": "提高法攻和法闪；当前只结算法攻",
      "mode": "support",
      "scope": "self",
      "effect": "magicBuff",
      "life": 0
    },
    "智慧祷言": {
      "type": "辅助",
      "desc": "消耗寿命恢复自身法力",
      "mode": "support",
      "scope": "self",
      "effect": "mana",
      "life": 1
    },
    "九转回魂": {
      "type": "辅助",
      "desc": "活动天赋；当前用恢复倒下宠物以外的友方气血近似",
      "mode": "support",
      "scope": "ally",
      "effect": "healHero",
      "life": 0
    },
    "灵力冲击（离线）": {
      "type": "主动",
      "desc": "尚未识别精灵专属技时的临时单体法术",
      "mode": "magic",
      "scope": "single",
      "effect": "",
      "life": 0
    },
    "利爪猛击": {
      "type": "主动",
      "desc": "单体物攻，流血",
      "mode": "physical",
      "scope": "single",
      "effect": "bleed",
      "life": 0
    },
    "撕咬": {
      "type": "主动",
      "desc": "单体物攻",
      "mode": "physical",
      "scope": "single",
      "effect": "",
      "life": 0
    },
    "野蛮冲撞": {
      "type": "主动",
      "desc": "单体物攻，有概率晕眩",
      "mode": "physical",
      "scope": "single",
      "effect": "stun",
      "life": 1
    },
    "野性冲撞": {
      "type": "主动",
      "desc": "单体物攻，有概率晕眩",
      "mode": "physical",
      "scope": "single",
      "effect": "stun",
      "life": 1
    },
    "野性穿刺": {
      "type": "主动",
      "desc": "单体物攻",
      "mode": "physical",
      "scope": "single",
      "effect": "",
      "life": 0
    },
    "毒性穿刺": {
      "type": "主动",
      "desc": "单体物攻，中毒",
      "mode": "physical",
      "scope": "single",
      "effect": "poison",
      "life": 1
    },
    "注魔水冲": {
      "type": "主动",
      "desc": "单体物攻",
      "mode": "physical",
      "scope": "single",
      "effect": "",
      "life": 0
    },
    "水魔爆": {
      "type": "主动",
      "desc": "全体物理攻击，消耗寿命",
      "mode": "physical",
      "scope": "all",
      "effect": "",
      "life": 1
    }
  },
  "records": {
    "layer300153": {
      "name": "朱雀",
      "source": "god2009",
      "status": "名称视觉匹配，技能表有据",
      "groups": [
        [
          "烈焰祝福",
          "法力灼烧",
          "焰灵护体",
          "长寿",
          "浴火重生"
        ],
        [
          "生命祝福",
          "火焰甲胄",
          "火焰迅捷"
        ],
        [
          "火焰环绕",
          "火魔爆"
        ]
      ],
      "apt": [
        [
          1800,
          3200
        ],
        [
          1800,
          3200
        ],
        [
          5850,
          8150
        ],
        [
          3600,
          5400
        ],
        [
          3150,
          4850
        ]
      ]
    },
    "layer300154": {
      "name": "白虎",
      "source": "god2009",
      "status": "名称视觉匹配，技能表有据",
      "groups": [
        [
          "利爪猛击",
          "撕咬",
          "元素守护（抗魔）",
          "元素守护（坚硬）"
        ],
        [
          "元素力量（迅捷）",
          "元素力量（法术）",
          "元素祝福",
          "长寿",
          "元素守护（暴击）",
          "元素守护（闪避）"
        ],
        [
          "元素守护（复仇）",
          "天生蛮力"
        ]
      ],
      "apt": [
        [
          4500,
          6500
        ],
        [
          2250,
          3750
        ],
        [
          3600,
          5400
        ],
        [
          4050,
          5950
        ],
        [
          1800,
          3200
        ]
      ]
    },
    "layer300155": {
      "name": "玄武",
      "source": "xuanwu2011",
      "status": "后期资料，模型关联待核对",
      "groups": [
        [
          "龙形圣体",
          "魔化鳞甲",
          "龙鳞甲胄",
          "生命祝福",
          "长寿"
        ],
        [
          "援护"
        ],
        [
          "土魔爆"
        ]
      ],
      "apt": [
        [
          5400,
          7600
        ],
        [
          4500,
          6500
        ],
        [
          1800,
          3200
        ],
        [
          1800,
          3200
        ],
        [
          900,
          2100
        ]
      ]
    },
    "layer300237": {
      "name": "小金龙候选",
      "source": "god2009",
      "status": "暂按小金龙资料；编号与宠物身份未证实",
      "groups": [
        [
          "龙鳞甲胄",
          "魔化鳞甲",
          "龙形圣体"
        ],
        [
          "生命祝福",
          "龙息·乱",
          "撕咬",
          "灵幻龙爪",
          "水魔爆",
          "天生蛮力"
        ],
        [
          "风魔爆"
        ]
      ],
      "apt": [
        [
          2700,
          4300
        ],
        [
          3150,
          4850
        ],
        [
          4500,
          6500
        ],
        [
          3150,
          4850
        ],
        [
          2700,
          4300
        ]
      ]
    },
    "extra340008": {
      "name": "小金龙候选",
      "source": "god2009",
      "status": "暂按小金龙资料；编号与宠物身份未证实",
      "groups": [
        [
          "龙鳞甲胄",
          "魔化鳞甲",
          "龙形圣体"
        ],
        [
          "生命祝福",
          "龙息·乱",
          "撕咬",
          "灵幻龙爪",
          "水魔爆",
          "天生蛮力"
        ],
        [
          "风魔爆"
        ]
      ],
      "apt": [
        [
          2700,
          4300
        ],
        [
          3150,
          4850
        ],
        [
          4500,
          6500
        ],
        [
          3150,
          4850
        ],
        [
          2700,
          4300
        ]
      ]
    },
    "layer300075": {
      "name": "黑龙候选",
      "source": "god2009",
      "status": "暂按黑龙资料；编号与宠物身份未证实",
      "groups": [
        [
          "龙鳞甲胄",
          "魔化鳞甲",
          "龙形圣体",
          "水魔爆",
          "天生蛮力"
        ],
        [
          "生命祝福",
          "撕咬",
          "野蛮冲撞"
        ],
        [
          "风魔爆",
          "龙息·乱"
        ]
      ],
      "apt": [
        [
          4500,
          6500
        ],
        [
          3150,
          4850
        ],
        [
          2700,
          4300
        ],
        [
          3150,
          4850
        ],
        [
          2700,
          4300
        ]
      ]
    },
    "layer300238": {
      "name": "黑龙候选",
      "source": "god2009",
      "status": "暂按黑龙资料；编号与宠物身份未证实",
      "groups": [
        [
          "龙鳞甲胄",
          "魔化鳞甲",
          "龙形圣体",
          "水魔爆",
          "天生蛮力"
        ],
        [
          "生命祝福",
          "撕咬",
          "野蛮冲撞"
        ],
        [
          "风魔爆",
          "龙息·乱"
        ]
      ],
      "apt": [
        [
          4500,
          6500
        ],
        [
          3150,
          4850
        ],
        [
          2700,
          4300
        ],
        [
          3150,
          4850
        ],
        [
          2700,
          4300
        ]
      ]
    },
    "layer300239": {
      "name": "熊猫武神候选",
      "source": "god2009",
      "status": "暂按熊猫武神资料；编号与宠物身份未证实",
      "groups": [
        [
          "断月十字斩",
          "天生蛮力",
          "长寿",
          "生命祝福",
          "野蛮冲撞"
        ],
        [
          "战斗智慧",
          "战斗艺术",
          "战斗信仰",
          "战斗韧性",
          "战斗狂热",
          "冥想"
        ],
        [
          "智慧守护",
          "智慧超群",
          "智慧祷言"
        ]
      ],
      "apt": [
        [
          5850,
          8150
        ],
        [
          3600,
          5400
        ],
        [
          1800,
          3200
        ],
        [
          3150,
          4850
        ],
        [
          1800,
          3200
        ]
      ]
    },
    "extra340010": {
      "name": "熊猫武神候选",
      "source": "god2009",
      "status": "暂按熊猫武神资料；编号与宠物身份未证实",
      "groups": [
        [
          "断月十字斩",
          "天生蛮力",
          "长寿",
          "生命祝福",
          "野蛮冲撞"
        ],
        [
          "战斗智慧",
          "战斗艺术",
          "战斗信仰",
          "战斗韧性",
          "战斗狂热",
          "冥想"
        ],
        [
          "智慧守护",
          "智慧超群",
          "智慧祷言"
        ]
      ],
      "apt": [
        [
          5850,
          8150
        ],
        [
          3600,
          5400
        ],
        [
          1800,
          3200
        ],
        [
          3150,
          4850
        ],
        [
          1800,
          3200
        ]
      ]
    },
    "layer300157": {
      "name": "粉红喜洋羊候选",
      "source": "god2009",
      "status": "暂按粉红喜洋羊资料；编号与宠物身份未证实",
      "groups": [
        [
          "冲撞",
          "三倍速冲击",
          "红色尖角"
        ],
        [
          "羊驼之声",
          "祈福",
          "红色犄角",
          "蓝色尖角",
          "黑色三连星",
          "长寿",
          "生命祝福",
          "天生灵性"
        ],
        []
      ],
      "apt": null
    },
    "layer300156": {
      "name": "蓝色喜洋羊候选",
      "source": "beast2009",
      "status": "暂按真蓝色喜洋羊资料；未确认是否为真版",
      "groups": [
        [
          "冲撞",
          "自然屏障",
          "喜洋羊之声"
        ],
        [
          "三倍速冲击",
          "粉红之种",
          "祈福",
          "蓝色犄角",
          "长寿",
          "天生灵性"
        ],
        [
          "嗜血狂暴",
          "生命祝福",
          "天生蛮力"
        ]
      ],
      "apt": null
    },
    "tiger": {
      "name": "猛虎",
      "source": "talent2009",
      "status": "史料部分技能",
      "groups": [
        [
          "利爪猛击",
          "撕咬",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "wolf": {
      "name": "灰狼",
      "source": "talent2009",
      "status": "银狼资料近似，灰狼身份未核实",
      "groups": [
        [
          "撕咬",
          "野性冲撞",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "cow": {
      "name": "青牛",
      "source": "talent2009",
      "status": "史料部分技能",
      "groups": [
        [
          "野性冲撞",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "boar": {
      "name": "野猪",
      "source": "talent2009",
      "status": "卷牙野猪资料近似",
      "groups": [
        [
          "野性冲撞",
          "野性穿刺",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "monkey": {
      "name": "猿猴",
      "source": "talent2009",
      "status": "灵猿资料近似",
      "groups": [
        [
          "野性冲撞",
          "魔性毛皮",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "crow": {
      "name": "黑乌鸦",
      "source": "talent2009",
      "status": "大乌鸦资料近似",
      "groups": [
        [
          "野性冲撞",
          "野性穿刺",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "extra310029": {
      "name": "蝎子候选",
      "source": "talent2009",
      "status": "模型身份待核对",
      "groups": [
        [
          "毒性穿刺",
          "野性穿刺",
          "硬甲壳",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "extra310030": {
      "name": "蜘蛛候选",
      "source": "talent2009",
      "status": "模型身份待核对",
      "groups": [
        [
          "毒性穿刺",
          "撕咬",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    },
    "extra310031": {
      "name": "蜈蚣候选",
      "source": "talent2009",
      "status": "模型身份待核对",
      "groups": [
        [
          "毒性穿刺",
          "撕咬",
          "硬甲壳",
          "天生灵性",
          "野性赐福",
          "自然屏障",
          "嗜血狂暴",
          "天生蛮力",
          "生命祝福",
          "长寿"
        ],
        [],
        []
      ],
      "apt": null
    }
  },
  "provisional": {
    "野兽": [
      "利爪猛击|撕咬|野性冲撞|天生灵性|野性赐福",
      "自然屏障|生命祝福|天生蛮力",
      "嗜血狂暴|长寿"
    ],
    "人形": [
      "招架|健壮|法力吸取（物理）|法力吸取（法术）",
      "援护|冥想|智慧超群|法术精通",
      "生命祝福|长寿"
    ],
    "妖怪": [
      "撕咬|野蛮冲撞|生命庇佑",
      "天生蛮力|野性赐福|自然屏障",
      "黑暗视觉|长寿"
    ],
    "精灵": [
      "灵力冲击（离线）|灵力庇佑|生命祝福",
      "智慧超群|法术精通",
      "万法归宗|长寿"
    ],
    "神兽": [
      "撕咬|灵力冲击（离线）|生命祝福",
      "天生蛮力|天生灵性|自然屏障",
      "长寿|智慧超群"
    ]
  },
  "activity": {
    "moonhealer": [
      "招架",
      "冥想",
      "九转回魂",
      "法术洞察"
    ],
    "catdemon": [
      "生命庇佑",
      "天生蛮力",
      "黑暗视觉"
    ],
    "butterflyred": [
      "灵力庇佑",
      "生命祝福",
      "智慧超群",
      "万法归宗"
    ]
  },
  "sources": {
    "god2009": "https://news.4399.com/tianshuqitan/jingyanxinde/200909-09-27253.html",
    "beast2009": "https://games.sina.com.cn/o/z/tsqt/2009-04-29/1033327639.shtml",
    "talent2009": "https://www.07073.com/webgame/juese/tianshuqitan/xinde/340929.html",
    "human2009": "https://games.sina.com.cn/o/z/tsqt/2009-04-29/1044327646.shtml",
    "activity2009": "https://www.07073.com/webgame/juese/tuanshuqitan/xinwen/321797.html",
    "activity2011": "https://www.07073.com/webgame/juese/tianshuqitan/xinwen/456131.html",
    "xuanwu2011": "https://forum.gamer.com.tw/C.php?bsn=16689&snA=3120",
    "beastOld": "https://games.sina.com.cn/o/z/tsqt/2009-04-29/1006327614.shtml"
  }
};

V30_DATA.historical={"甄族少女":{"name":"甄族少女","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["招架","金丝软甲"],["援护","法力吸取（物理）","健壮","智慧超群","天生蛮力","冥想","长寿","法术洞察"],["生命祝福"]],"apt":[[3600,5400],[1800,3200],[900,2100],[4050,5950],[450,1550]]},"神秘少女":{"name":"神秘少女","model":"layer300194","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["法术洞察","法力吸取（法术）"],["智慧超群","长寿","健壮","援护","天生蛮力","法术精通","冥想"],["生命祝福"]],"apt":[[450,1550],[900,2100],[3600,5400],[4050,5950],[1800,3200]]},"无名女侠":{"name":"无名女侠","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","家传宝剑"],["吸血魔刃","法力吸取（物理）","冥想","健壮","援护","招架","智慧超群"],["法术洞察","生命祝福","长寿"]]},"格斗少女":{"name":"格斗少女","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","健壮"],["野蛮冲撞","天生蛮力","冥想","援护","法力吸取（物理）","智慧超群","长寿"],["法术洞察","生命祝福"]]},"女剑灵":{"name":"女剑灵","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["招架","法力吸取（物理）"],["天生蛮力","传家宝剑","吸血魔刃","冥想","援护","智慧超群","健壮"],["长寿","法术洞察","生命祝福"]]},"黑水刺客":{"name":"黑水刺客","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","招架"],["天生蛮力","援护","冥想","吸血魔刃","健壮","法力吸取（物理）","智慧超群"],["长寿","生命祝福","法术洞察"]]},"迷梦泽术士":{"name":"迷梦泽术士","model":"layer300194","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","招架"],["援护","涌泉","冥想","法术精通","健壮","法力吸取（法术）","智慧超群"],["长寿","生命祝福"]]},"迷梦泽侍卫":{"name":"迷梦泽侍卫","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","招架"],["天生蛮力","援护","冥想","健壮","吸血魔刃","法力吸取（物理）","智慧超群"],["法术洞察","生命祝福","长寿"]]},"拜火教徒":{"name":"拜火教徒","model":"layer300194","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","援护"],["智慧超群","冥想","劫火","健壮","法力吸取（法术）","火魔爆","法术精通"],["长寿","生命祝福"]]},"黄金港剑士":{"name":"黄金港剑士","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","家传宝剑"],["吸血魔刃","法力吸取（物理）","冥想","健壮","援护","招架","智慧超群"],["法术洞察","生命祝福","长寿"]]},"黄金港侍卫":{"name":"黄金港侍卫","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","招架"],["天生蛮力","援护","冥想","健壮","吸血魔刃","法力吸取（物理）","智慧超群"],["法术洞察","生命祝福","长寿"]]},"黄金港拳师":{"name":"黄金港拳师","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","健壮"],["野蛮冲撞","天生蛮力","冥想","援护","法力吸取（物理）","智慧超群","长寿"],["法术洞察","生命祝福"]]},"落月医者":{"name":"落月医者","model":"layer300194","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","招架"],["生生不息","健壮","冥想","九转回魂","援护","智慧超群","法力吸取（法术）","法术精通"],["法术洞察","长寿"]]},"落月修真者":{"name":"落月修真者","model":"layer300194","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[["金丝软甲","泉涌"],["法术洞察","冥想","法术精通","援护","健壮","法力吸取（法术）","智慧超群"],["长寿","生命祝福"]]},"不留手":{"name":"不留手","model":"layer300159","source":"human2009","status":"2009年人形宠物图鉴；原模型编号未确认，当前使用候选造型","category":"人形","groups":[[],[],[]]}};
Object.assign(V30_DATA.skills,{"涌泉":{"type":"主动","mode":"magic","effect":"none","scope":"two","life":0,"desc":"法术攻击一至两个敌人；本地威力为模拟"},"泉涌":{"type":"主动","mode":"magic","effect":"none","scope":"two","life":0,"desc":"法术攻击一至两个敌人；原图鉴名称为泉涌"},"劫火":{"type":"主动","mode":"magic","effect":"none","scope":"single","life":0,"desc":"单体法术攻击"},"生生不息":{"type":"辅助","mode":"support","effect":"healHero","scope":"single","life":0,"desc":"治疗友方；当前单人战斗治疗主人"},"九转回魂":{"type":"辅助","mode":"support","effect":"reviveAlly","scope":"single","life":0,"desc":"复活倒下的友方；当前未实现多人战斗复活目标，不消耗法力"},"龙吟":{"type":"辅助","mode":"support","effect":"defenseBuff","scope":"single","life":0,"desc":"普通领悟技能，提高友方防御；本地持续3回合"},"龙腾":{"type":"辅助","mode":"support","effect":"hpBuff","scope":"single","life":0,"desc":"普通领悟技能，提高友方气血上限；本地本回合后续伤害护盾近似，非原版上限公式"},"月蚀":{"type":"辅助","mode":"support","effect":"hitBuff","scope":"single","life":0,"desc":"普通领悟技能，提高友方命中；命中系统尚未恢复，暂不消耗法力"},"传家宝剑":{"type":"被动","effect":"phys","desc":"提高物理攻击；保留历史图鉴名称变体"},"素莲":{"type":"主动","mode":"physical","effect":"poison","scope":"single","life":0,"desc":"普通领悟技能，单体物理攻击附带中毒"}});
V30_DATA.sources.human2009='https://games.sina.com.cn/o/z/tsqt/2009-04-29/1044327646.shtml';

// Correct named source model identities; keep original skill lists and historical names.
V30_DATA.historical['落月医者'].model='moonhealer';V30_DATA.historical['拜火教徒'].model='foxrabbit';
V30_DATA.historical['落月医者'].status='105_luoyueyizhe 原版具名模型；2009人形天赋表；数值为离线模拟';V30_DATA.historical['拜火教徒'].status='102_baihuojiaotu 原版具名模型；2009人形天赋表；数值为离线模拟';
