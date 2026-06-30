// 游戏专题页模拟数据

export const gameInfo = {
  slug: `wukong`,
  name: `黑神话：悟空`,
  nameEn: `Black Myth: Wukong`,
  cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=1200&h=500&fit=crop`,
  platforms: [`pc`, `ps`, `xbox`],
  rating: 9.6,
  genre: `动作角色扮演`,
  releaseDate: `2024-08-20`,
  developer: `游戏科学`,
  publisher: `游戏科学`,
  languages: [`中文`, `英文`, `日文`, `韩文`],
  size: `130GB`,
  description: `《黑神话：悟空》是由游戏科学开发的一款动作角色扮演游戏，以中国古典名著《西游记》为背景，玩家将扮演一位天命人，踏上寻找真相的冒险之旅。游戏采用虚幻引擎5开发，拥有顶级的画面表现和深度的战斗系统。`,
  shortDesc: `国产3A里程碑之作，以西游记为背景的动作RPG`,

  requirements: {
    minimum: {
      os: `Windows 10 64-bit`,
      cpu: `Intel Core i5-8400 / AMD Ryzen 5 1600`,
      gpu: `NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB`,
      ram: `16 GB`,
      storage: `130 GB SSD`
    },
    recommended: {
      os: `Windows 10/11 64-bit`,
      cpu: `Intel Core i7-9700 / AMD Ryzen 5 5500`,
      gpu: `NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700`,
      ram: `16 GB`,
      storage: `130 GB SSD`
    }
  },

  ratingDistribution: [
    { score: 5, percent: 68 },
    { score: 4, percent: 22 },
    { score: 3, percent: 6 },
    { score: 2, percent: 2 },
    { score: 1, percent: 2 }
  ],

  radarScores: {
    graphics: 9.8,
    gameplay: 9.5,
    story: 9.2,
    music: 9.6,
    optimization: 8.5
  },

  tags: [`动作`, `RPG`, `神话`, `单人`, `困难`, `开放世界`]
}

export const gameGuides = [
  {
    id: 1,
    title: `新手入门指南：从入门到精通`,
    type: `新手`,
    author: `攻略达人小明`,
    views: `85k`,
    likes: `5.2k`,
    cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=400&h=250&fit=crop`,
    updatedAt: `2天前`
  },
  {
    id: 2,
    title: `全BOSS打法攻略：从幽魂到二郎神`,
    type: `进阶`,
    author: `硬核玩家老王`,
    views: `120k`,
    likes: `8.7k`,
    cover: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=250&fit=crop`,
    updatedAt: `1周前`
  },
  {
    id: 3,
    title: `隐藏关卡全解锁：六六村、浮屠塔`,
    type: `全收集`,
    author: `探索者小李`,
    views: `67k`,
    likes: `4.1k`,
    cover: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=250&fit=crop`,
    updatedAt: `3天前`
  },
  {
    id: 4,
    title: `全收集地图：打坐蒲团、精魄、珍玩位置`,
    type: `全收集`,
    author: `地图绘制者`,
    views: `156k`,
    likes: `12.3k`,
    cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop`,
    updatedAt: `昨天`
  },
  {
    id: 5,
    title: `最强配装Build推荐：暴击流、法术流`,
    type: `配装`,
    author: `数据帝`,
    views: `92k`,
    likes: `6.8k`,
    cover: `https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=400&h=250&fit=crop`,
    updatedAt: `5天前`
  },
  {
    id: 6,
    title: `速通挑战：Any% 世界纪录解析`,
    type: `速通`,
    author: `速通达人`,
    views: `34k`,
    likes: `2.1k`,
    cover: `https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop`,
    updatedAt: `1个月前`
  }
]

export const gameReviews = [
  {
    id: 1,
    author: `资深玩家阿强`,
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop`,
    rating: 5,
    playtime: `85h`,
    content: `国产3A的里程碑之作，战斗系统深度令人满意。每一个BOSS战都设计精良，让人欲罢不能。画面表现力更是达到了国际一流水准。`,
    likes: 456,
    time: `2天前`
  },
  {
    id: 2,
    author: `游戏评测师小美`,
    avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop`,
    rating: 5,
    playtime: `120h`,
    content: `从第一个预告片等到现在，游戏科学没有让我们失望。西游记的重新演绎既保留了经典元素，又加入了全新的解读。强烈推荐给所有动作游戏爱好者。`,
    likes: 312,
    time: `1周前`
  },
  {
    id: 3,
    author: `海外玩家John`,
    avatar: `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop`,
    rating: 4,
    playtime: `60h`,
    content: `Amazing game! The combat is fluid and challenging. My only complaint is the optimization on lower-end PCs, but otherwise it's a masterpiece.`,
    likes: 189,
    time: `3天前`
  }
]

export const gameVideos = [
  {
    id: 1,
    title: `黑神话悟空 全流程实况解说 第一章`,
    thumbnail: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=400&h=225&fit=crop`,
    duration: `2:34:15`,
    author: `实况主小杰`,
    views: `1.2M`
  },
  {
    id: 2,
    title: `黑神话悟空 全BOSS无伤打法合集`,
    thumbnail: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=225&fit=crop`,
    duration: `45:30`,
    author: `无伤达人`,
    views: `890k`
  },
  {
    id: 3,
    title: `黑神话悟空 剧情深度解析`,
    thumbnail: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=225&fit=crop`,
    duration: `28:45`,
    author: `剧情研究室`,
    views: `567k`
  }
]

export const gameDiscussions = [
  {
    id: 1,
    title: `大家觉得哪个BOSS最难打？`,
    author: `萌新求助`,
    replies: 234,
    time: `2小时前`
  },
  {
    id: 2,
    title: `分享几个隐藏彩蛋，你们发现了吗？`,
    author: `探索狂人`,
    replies: 189,
    time: `5小时前`
  },
  {
    id: 3,
    title: `关于DLC的猜测和期待`,
    author: `预言家`,
    replies: 456,
    time: `1天前`
  }
]
