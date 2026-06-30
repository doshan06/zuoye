// 攻略详情页模拟数据

export const guideInfo = {
  id: 1,
  title: `黑神话悟空全收集攻略：打坐蒲团、精魄、珍玩位置一览`,
  tags: [
    { name: `全收集`, color: `purple` },
    { name: `视频`, color: `cyber` },
    { name: `已验证`, color: `green` }
  ],
  author: {
    name: `攻略达人小明`,
    avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop`,
    followers: `23.5k`,
    verified: true
  },
  publishTime: `2026-06-25`,
  updateTime: `2天前`,
  readCount: `45k`,
  likeCount: 3200,
  steps: 24,
  currentStep: 3,
  cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=800&h=450&fit=crop`,
  game: `黑神话：悟空`,
  gameSlug: `wukong`
}

export const guideToc = [
  {
    id: `ch1`,
    title: `第一章：火照黑云`,
    children: [
      { id: `ch1-1`, title: `1.1 苍狼林 - 打坐蒲团` },
      { id: `ch1-2`, title: `1.2 幽魂精魄获取` },
      { id: `ch1-3`, title: `1.3 广智珍玩位置` }
    ]
  },
  {
    id: `ch2`,
    title: `第二章：风起黄昏`,
    children: [
      { id: `ch2-1`, title: `2.1 黄风岭 - 打坐蒲团` },
      { id: `ch2-2`, title: `2.2 石先锋精魄` },
      { id: `ch2-3`, title: `2.3 隐藏BOSS位置` }
    ]
  },
  {
    id: `ch3`,
    title: `第三章：夜生白露`,
    children: [
      { id: `ch3-1`, title: `3.1 小西天 - 打坐蒲团` },
      { id: `ch3-2`, title: `3.2 黄眉精魄` },
      { id: `ch3-3`, title: `3.3 全珍玩收集` }
    ]
  },
  {
    id: `ch4`,
    title: `第四章：曲度紫鸳`,
    children: [
      { id: `ch4-1`, title: `4.1 盘丝岭 - 打坐蒲团` },
      { id: `ch4-2`, title: `4.2 蜘蛛精精魄` }
    ]
  },
  {
    id: `ch5`,
    title: `第五章：日落红尘`,
    children: [
      { id: `ch5-1`, title: `5.1 火焰山 - 打坐蒲团` },
      { id: `ch5-2`, title: `5.2 红孩儿精魄` }
    ]
  },
  {
    id: `ch6`,
    title: `第六章：未竟`,
    children: [
      { id: `ch6-1`, title: `6.1 花果山 - 打坐蒲团` },
      { id: `ch6-2`, title: `6.2 大圣残躯精魄` }
    ]
  }
]

export const guideSteps = [
  {
    id: `ch1`,
    title: `第一章：火照黑云`,
    content: [
      {
        type: `heading`,
        text: `1.1 苍狼林 - 打坐蒲团`
      },
      {
        type: `paragraph`,
        text: `从起点出发，沿左侧小路前进约50米，会在一棵枯树下发现第一个打坐蒲团。这个位置比较隐蔽，需要注意观察地面上的发光点。`
      },
      {
        type: `image`,
        src: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=800&h=450&fit=crop`,
        caption: `苍狼林打坐蒲团位置（红圈标记处）`
      },
      {
        type: `tip`,
        text: `提示：打坐蒲团可以恢复生命值和法力值，建议在BOSS战前使用。`
      },
      {
        type: `heading`,
        text: `1.2 幽魂精魄获取`
      },
      {
        type: `paragraph`,
        text: `幽魂是第一章的隐藏BOSS，位于苍狼林深处的墓地。击败后可以获得幽魂精魄，这是前期非常强力的精魄之一。`
      },
      {
        type: `image`,
        src: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=450&fit=crop`,
        caption: `幽魂BOSS战场景`
      },
      {
        type: `list`,
        title: `打法要点：`,
        items: [
          `第一阶段保持距离，躲避三连击`,
          `半血后进入二阶段，注意红光大范围AOE`,
          `推荐使用定身法打断其蓄力攻击`,
          `二阶段召唤分身时优先清理分身`
        ]
      },
      {
        type: `equipment`,
        title: `推荐配装`,
        items: [
          { name: `柳木棍`, type: `武器`, desc: `基础攻击力高，适合新手` },
          { name: `百戏衬钱衣`, type: `防具`, desc: `提供额外防御和生命值` },
          { name: `幽魂精魄`, type: `精魄`, desc: `击败幽魂后获得，可召唤幽魂助战` }
        ]
      }
    ]
  },
  {
    id: `ch2`,
    title: `第二章：风起黄昏`,
    content: [
      {
        type: `heading`,
        text: `2.1 黄风岭 - 打坐蒲团`
      },
      {
        type: `paragraph`,
        text: `进入黄风岭后，沿着主路前进，在第一个分岔路口右转，穿过一片竹林后即可看到打坐蒲团。`
      },
      {
        type: `image`,
        src: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&h=450&fit=crop`,
        caption: `黄风岭地图标注`
      },
      {
        type: `heading`,
        text: `2.2 石先锋精魄`
      },
      {
        type: `paragraph`,
        text: `石先锋位于黄风岭深处的石窟中。这个BOSS防御极高，需要使用破防技能才能造成有效伤害。`
      },
      {
        type: `video`,
        src: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop`,
        duration: `3:45`,
        caption: `石先锋无伤打法演示`
      }
    ]
  },
  {
    id: `ch3`,
    title: `第三章：夜生白露`,
    content: [
      {
        type: `heading`,
        text: `3.1 小西天 - 打坐蒲团`
      },
      {
        type: `paragraph`,
        text: `小西天的打坐蒲团位于雷音寺偏殿的佛像后面，需要推倒一面假墙才能进入。`
      },
      {
        type: `image`,
        src: `https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=800&h=450&fit=crop`,
        caption: `雷音寺偏殿隐藏区域`
      },
      {
        type: `heading`,
        text: `3.2 黄眉精魄`
      },
      {
        type: `paragraph`,
        text: `黄眉是第三章的最终BOSS，战斗分为三个阶段。每个阶段都有不同的攻击模式，需要灵活应对。`
      },
      {
        type: `list`,
        title: `三阶段打法：`,
        items: [
          `一阶段：躲避金铙攻击，利用间隙输出`,
          `二阶段：注意黄眉的瞬移技能，保持移动`,
          `三阶段：使用定身法+变身组合技快速破防`
        ]
      }
    ]
  }
]

export const relatedGuides = [
  {
    id: 2,
    title: `黑神话悟空全BOSS无伤打法合集`,
    author: `无伤达人`,
    views: `120k`,
    cover: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=180&fit=crop`
  },
  {
    id: 3,
    title: `黑神话悟空隐藏关卡全解锁指南`,
    author: `探索者小李`,
    views: `67k`,
    cover: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=300&h=180&fit=crop`
  },
  {
    id: 4,
    title: `黑神话悟空最强配装Build推荐`,
    author: `数据帝`,
    views: `92k`,
    cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=180&fit=crop`
  }
]
