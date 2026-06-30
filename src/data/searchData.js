// 搜索页模拟数据

export const searchSuggestions = [
  `黑神话悟空`,
  `艾尔登法环DLC`,
  `原神纳塔`,
  `Steam夏促`,
  `博德之门3攻略`,
  `RTX 5090`,
  `LPL决赛`,
  `鸣潮角色强度`
]

export const searchHistory = [
  `黑神话悟空全收集`,
  `艾尔登法环BOSS打法`,
  `Steam促销`
]

export const searchResults = {
  games: [
    {
      id: 1,
      name: `黑神话：悟空`,
      nameEn: `Black Myth: Wukong`,
      cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=200&h=280&fit=crop`,
      rating: 9.6,
      genre: `动作角色扮演`,
      platforms: [`pc`, `ps`, `xbox`],
      releaseDate: `2024-08-20`,
      developer: `游戏科学`,
      description: `国产3A里程碑之作，以西游记为背景的动作RPG`
    },
    {
      id: 2,
      name: `艾尔登法环`,
      nameEn: `Elden Ring`,
      cover: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=200&h=280&fit=crop`,
      rating: 9.8,
      genre: `动作角色扮演`,
      platforms: [`pc`, `ps`, `xbox`],
      releaseDate: `2022-02-25`,
      developer: `FromSoftware`,
      description: `宫崎英高与乔治·R·R·马丁联手打造的开放世界魂系游戏`
    },
    {
      id: 3,
      name: `博德之门3`,
      nameEn: `Baldur's Gate 3`,
      cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&h=280&fit=crop`,
      rating: 9.7,
      genre: `角色扮演`,
      platforms: [`pc`, `ps`, `xbox`],
      releaseDate: `2023-08-03`,
      developer: `Larian Studios`,
      description: `D&D规则下的史诗级CRPG，年度游戏大奖得主`
    }
  ],
  guides: [
    {
      id: 1,
      title: `黑神话悟空全收集攻略：打坐蒲团、精魄、珍玩位置一览`,
      cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=400&h=250&fit=crop`,
      author: `攻略达人小明`,
      views: `45k`,
      likes: `3.2k`,
      type: `全收集`,
      game: `黑神话：悟空`
    },
    {
      id: 2,
      title: `艾尔登法环DLC全武器测评及获取方式`,
      cover: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=250&fit=crop`,
      author: `数据帝`,
      views: `32k`,
      likes: `2.8k`,
      type: `配装`,
      game: `艾尔登法环`
    },
    {
      id: 3,
      title: `博德之门3 荣誉模式通关指南`,
      cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop`,
      author: `硬核玩家`,
      views: `28k`,
      likes: `2.1k`,
      type: `进阶`,
      game: `博德之门3`
    }
  ],
  news: [
    {
      id: 1,
      title: `黑神话：悟空全球销量突破2000万份`,
      cover: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=400&h=250&fit=crop`,
      tag: `行业新闻`,
      time: `2小时前`,
      views: `12.5k`
    },
    {
      id: 2,
      title: `Steam夏季促销开启，千款游戏史低`,
      cover: `https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=400&h=250&fit=crop`,
      tag: `促销`,
      time: `5小时前`,
      views: `8.3k`
    }
  ],
  users: [
    {
      id: 1,
      name: `攻略达人小明`,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop`,
      followers: `23.5k`,
      posts: 234,
      bio: `专注黑神话悟空攻略创作`
    },
    {
      id: 2,
      name: `数据帝`,
      avatar: `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop`,
      followers: `18.2k`,
      posts: 189,
      bio: `游戏数据分析与评测`
    }
  ],
  posts: [
    {
      id: 1,
      title: `黑神话悟空第六章全BOSS无伤打法心得`,
      author: `攻略达人`,
      replies: 2300,
      time: `3小时前`,
      tags: [`黑神话悟空`, `攻略心得`]
    },
    {
      id: 2,
      title: `求助：艾尔登法环DLC拉塔恩二阶段怎么打？`,
      author: `萌新玩家`,
      replies: 856,
      time: `30分钟前`,
      tags: [`艾尔登法环`, `求助攻略`]
    }
  ]
}

export const filterOptions = {
  platforms: [
    { id: `all`, name: `全部平台` },
    { id: `pc`, name: `PC` },
    { id: `ps`, name: `PlayStation` },
    { id: `xbox`, name: `Xbox` },
    { id: `nintendo`, name: `Nintendo` },
    { id: `mobile`, name: `移动端` }
  ],
  genres: [
    { id: `all`, name: `全部类型` },
    { id: `action`, name: `动作` },
    { id: `rpg`, name: `角色扮演` },
    { id: `fps`, name: `射击` },
    { id: `strategy`, name: `策略` },
    { id: `sports`, name: `体育` },
    { id: `indie`, name: `独立游戏` }
  ],
  timeRanges: [
    { id: `all`, name: `全部时间` },
    { id: `day`, name: `最近一天` },
    { id: `week`, name: `最近一周` },
    { id: `month`, name: `最近一月` },
    { id: `year`, name: `最近一年` }
  ],
  sorts: [
    { id: `relevance`, name: `相关度` },
    { id: `newest`, name: `最新` },
    { id: `popular`, name: `最热` }
  ]
}
