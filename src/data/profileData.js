// 个人中心模拟数据

export const userProfile = {
  id: 1,
  name: `游戏玩家小明`,
  avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop`,
  banner: `https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=300&fit=crop`,
  bio: `热爱动作游戏和RPG，专注黑神话悟空攻略创作 | 全平台玩家`,
  level: 15,
  exp: 7500,
  expMax: 10000,
  followers: 2340,
  following: 156,
  likes: 12800,
  joinDate: `2024-03-15`,
  location: `上海`,
  verified: true,
  badges: [
    { name: `攻略大师`, icon: `trophy`, color: `gold` },
    { name: `全收集控`, icon: `target`, color: `purple` },
    { name: `社区活跃`, icon: `flame`, color: `orange` }
  ]
}

export const userStats = {
  posts: 156,
  guides: 23,
  comments: 892,
  collections: 45,
  gameLibrary: 67,
  playtime: `2,340h`
}

export const myGuides = [
  {
    id: 1,
    title: `黑神话悟空全收集攻略：打坐蒲团、精魄、珍玩位置一览`,
    cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=300&h=180&fit=crop`,
    views: `45k`,
    likes: `3.2k`,
    status: `已发布`,
    updatedAt: `2天前`,
    game: `黑神话：悟空`
  },
  {
    id: 2,
    title: `艾尔登法环DLC全武器测评及获取方式`,
    cover: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=180&fit=crop`,
    views: `32k`,
    likes: `2.8k`,
    status: `已发布`,
    updatedAt: `1周前`,
    game: `艾尔登法环`
  },
  {
    id: 3,
    title: `博德之门3 荣誉模式通关指南`,
    cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=180&fit=crop`,
    views: `18k`,
    likes: `1.5k`,
    status: `审核中`,
    updatedAt: `刚刚`,
    game: `博德之门3`
  }
]

export const myCollections = [
  {
    id: 1,
    title: `黑神话悟空隐藏BOSS全位置整理`,
    type: `攻略`,
    cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=300&h=180&fit=crop`,
    author: `攻略达人老王`,
    savedAt: `3天前`
  },
  {
    id: 2,
    title: `RTX 5090 显卡性能测试报告`,
    type: `资讯`,
    cover: `https://images.unsplash.com/photo-1591488320449-011701bb6704?w=300&h=180&fit=crop`,
    author: `硬件评测师`,
    savedAt: `1周前`
  },
  {
    id: 3,
    title: `Steam夏季促销必买清单`,
    type: `资讯`,
    cover: `https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=300&h=180&fit=crop`,
    author: `GameHub编辑部`,
    savedAt: `2周前`
  },
  {
    id: 4,
    title: `鸣潮1.1版本角色强度排行榜`,
    type: `攻略`,
    cover: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=300&h=180&fit=crop`,
    author: `数据帝`,
    savedAt: `3周前`
  }
]

export const myGames = [
  {
    id: 1,
    name: `黑神话：悟空`,
    cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=200&h=280&fit=crop`,
    platform: `pc`,
    playtime: `120h`,
    rating: 5,
    status: `进行中`
  },
  {
    id: 2,
    name: `艾尔登法环`,
    cover: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=200&h=280&fit=crop`,
    platform: `ps`,
    playtime: `200h`,
    rating: 5,
    status: `已通关`
  },
  {
    id: 3,
    name: `博德之门3`,
    cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&h=280&fit=crop`,
    platform: `pc`,
    playtime: `85h`,
    rating: 4,
    status: `进行中`
  },
  {
    id: 4,
    name: `原神`,
    cover: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=200&h=280&fit=crop`,
    platform: `mobile`,
    playtime: `500h`,
    rating: 4,
    status: `常驻`
  }
]

export const notifications = [
  {
    id: 1,
    type: `like`,
    content: `攻略达人老王 赞了你的攻略《黑神话悟空全收集攻略》`,
    time: `5分钟前`,
    read: false
  },
  {
    id: 2,
    type: `comment`,
    content: `萌新玩家 评论了你的攻略：太详细了，感谢！`,
    time: `30分钟前`,
    read: false
  },
  {
    id: 3,
    type: `follow`,
    content: `数据帝 关注了你`,
    time: `2小时前`,
    read: true
  },
  {
    id: 4,
    type: `system`,
    content: `你的攻略《博德之门3 荣誉模式通关指南》已提交审核`,
    time: `3小时前`,
    read: true
  }
]

export const achievements = [
  { id: 1, name: `攻略大师`, desc: `发布10篇精华攻略`, icon: `trophy`, unlocked: true, progress: `12/10` },
  { id: 2, name: `全收集控`, desc: `完成5款游戏全收集攻略`, icon: `target`, unlocked: true, progress: `5/5` },
  { id: 3, name: `视频达人`, desc: `视频攻略总播放量100万+`, icon: `video`, unlocked: false, progress: `67k/100万` },
  { id: 4, name: `社区活跃`, desc: `连续签到365天`, icon: `flame`, unlocked: true, progress: `365/365` },
  { id: 5, name: `游戏库收藏家`, desc: `游戏库添加100款游戏`, icon: `gamepad`, unlocked: false, progress: `67/100` },
  { id: 6, name: `评论达人`, desc: `发表评论1000条`, icon: `message`, unlocked: false, progress: `892/1000` }
]
