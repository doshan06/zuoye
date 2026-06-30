// 社区论坛页模拟数据

export const communityCategories = [
  { id: `all`, name: `全部`, count: 12456 },
  { id: `general`, name: `综合讨论`, count: 3456 },
  { id: `help`, name: `求助攻略`, count: 2341 },
  { id: `showcase`, name: `晒卡`, count: 1234 },
  { id: `mod`, name: `MOD分享`, count: 567 },
  { id: `fanart`, name: `二创同人`, count: 1890 },
  { id: `hardware`, name: `硬件讨论`, count: 1456 },
  { id: `official`, name: `官方公告`, count: 123 },
  { id: `feedback`, name: `反馈建议`, count: 789 }
]

export const gameFilters = [
  { id: `all`, name: `全部游戏` },
  { id: `wukong`, name: `黑神话：悟空` },
  { id: `elden`, name: `艾尔登法环` },
  { id: `genshin`, name: `原神` },
  { id: `baldur`, name: `博德之门3` },
  { id: `zelda`, name: `塞尔达传说` },
  { id: `cyberpunk`, name: `赛博朋克2077` },
  { id: `wuthering`, name: `鸣潮` }
]

export const sortOptions = [
  { id: `latest_reply`, name: `最新回复` },
  { id: `latest_post`, name: `最新发布` },
  { id: `most_replies`, name: `最多回复` },
  { id: `essence`, name: `精华帖` },
  { id: `following`, name: `我的关注` }
]

export const hotTopics = [
  { id: 1, name: `黑神话悟空`, count: `12.3k` },
  { id: 2, name: `艾尔登法环`, count: `8.7k` },
  { id: 3, name: `原神纳塔`, count: `6.5k` },
  { id: 4, name: `Steam夏促`, count: `5.2k` },
  { id: 5, name: `LPL决赛`, count: `4.8k` },
  { id: 6, name: `鸣潮1.1`, count: `3.9k` },
  { id: 7, name: `博德之门3`, count: `3.2k` },
  { id: 8, name: `塞尔达传说`, count: `2.8k` }
]

export const forumPosts = [
  {
    id: 1,
    title: `社区版规及发帖指南`,
    author: `GameHub管理员`,
    avatar: `https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop`,
    replies: 234,
    views: `12.5k`,
    time: `2026-01-01`,
    tags: [`官方公告`],
    isPinned: true,
    isHot: false,
    isEssence: false,
    category: `official`,
    game: `all`
  },
  {
    id: 2,
    title: `黑神话悟空第六章全BOSS无伤打法心得`,
    author: `攻略达人`,
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop`,
    replies: 2300,
    views: `45.2k`,
    time: `3小时前`,
    tags: [`黑神话悟空`, `攻略心得`],
    isPinned: false,
    isHot: true,
    isEssence: true,
    category: `general`,
    game: `wukong`
  },
  {
    id: 3,
    title: `鸣潮1.1版本角色强度排行榜（附培养建议）`,
    author: `数据帝`,
    avatar: `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop`,
    replies: 1800,
    views: `32.1k`,
    time: `5小时前`,
    tags: [`鸣潮`, `数据分析`],
    isPinned: false,
    isHot: false,
    isEssence: true,
    category: `general`,
    game: `wuthering`
  },
  {
    id: 4,
    title: `求助：艾尔登法环DLC拉塔恩二阶段怎么打？`,
    author: `萌新玩家`,
    avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop`,
    replies: 856,
    views: `15.3k`,
    time: `30分钟前`,
    tags: [`艾尔登法环`, `求助攻略`],
    isPinned: false,
    isHot: false,
    isEssence: false,
    category: `help`,
    game: `elden`
  },
  {
    id: 5,
    title: `晒一下我的电竞房布置，欢迎交流`,
    author: `玩家小王`,
    avatar: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop`,
    replies: 456,
    views: `8.9k`,
    time: `1小时前`,
    tags: [`硬件外设`, `晒图`],
    isPinned: false,
    isHot: false,
    isEssence: false,
    category: `hardware`,
    game: `all`
  },
  {
    id: 6,
    title: `黑神话悟空MOD：4K高清材质包分享`,
    author: `MOD大神`,
    avatar: `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop`,
    replies: 678,
    views: `21.4k`,
    time: `2小时前`,
    tags: [`黑神话悟空`, `MOD分享`],
    isPinned: false,
    isHot: true,
    isEssence: true,
    category: `mod`,
    game: `wukong`
  },
  {
    id: 7,
    title: `画了一组黑神话悟空的同人图，求点评`,
    author: `画师小美`,
    avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop`,
    replies: 234,
    views: `6.7k`,
    time: `4小时前`,
    tags: [`黑神话悟空`, `二创同人`],
    isPinned: false,
    isHot: false,
    isEssence: false,
    category: `fanart`,
    game: `wukong`
  },
  {
    id: 8,
    title: `RTX 5090 显卡性能测试报告`,
    author: `硬件评测师`,
    avatar: `https://images.unsplash.com/photo-1591488320449-011701bb6704?w=50&h=50&fit=crop`,
    replies: 567,
    views: `18.2k`,
    time: `6小时前`,
    tags: [`硬件外设`, `评测`],
    isPinned: false,
    isHot: false,
    isEssence: false,
    category: `hardware`,
    game: `all`
  },
  {
    id: 9,
    title: `大家觉得博德之门3哪个职业最强？`,
    author: `RPG爱好者`,
    avatar: `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop`,
    replies: 1234,
    views: `28.9k`,
    time: `8小时前`,
    tags: [`博德之门3`, `综合讨论`],
    isPinned: false,
    isHot: true,
    isEssence: false,
    category: `general`,
    game: `baldur`
  },
  {
    id: 10,
    title: `GameHub社区活动：攻略征集赛开启！`,
    author: `GameHub运营`,
    avatar: `https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop`,
    replies: 89,
    views: `5.6k`,
    time: `1天前`,
    tags: [`官方公告`, `活动`],
    isPinned: true,
    isHot: false,
    isEssence: false,
    category: `official`,
    game: `all`
  }
]

export const activeUsers = [
  { name: `攻略达人`, avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop`, posts: 234 },
  { name: `数据帝`, avatar: `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=40&h=40&fit=crop`, posts: 189 },
  { name: `MOD大神`, avatar: `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop`, posts: 156 },
  { name: `画师小美`, avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop`, posts: 134 },
  { name: `硬件评测师`, avatar: `https://images.unsplash.com/photo-1591488320449-011701bb6704?w=40&h=40&fit=crop`, posts: 98 }
]
