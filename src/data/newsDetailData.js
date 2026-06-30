// 资讯详情页模拟数据

export const newsArticle = {
  id: 1,
  title: `黑神话：悟空全球销量突破2000万份，国产3A里程碑`,
  subtitle: ``,
  tags: [
    { name: `独家`, color: `brand` },
    { name: `PC`, color: `platform` },
    { name: `PS5`, color: `platform` }
  ],
  author: {
    name: `GameHub编辑部`,
    avatar: `https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop`,
    verified: true,
    followers: `1.2M`
  },
  publishTime: `2026-06-28`,
  readCount: `12.5k`,
  likeCount: 2340,
  commentCount: 856,
  collectCount: 567,
  coverImage: `https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=1200&h=600&fit=crop`,
  content: [
    {
      type: `paragraph`,
      text: `2026年6月28日，游戏科学官方宣布，《黑神话：悟空》全球销量正式突破2000万份。这一成绩不仅刷新了国产单机游戏的销售纪录，更标志着中国游戏产业在3A大作领域迈出了历史性的一步。`
    },
    {
      type: `paragraph`,
      text: `自2024年8月20日发售以来，《黑神话：悟空》凭借其惊艳的画面表现、深度的战斗系统和对中国传统文化的精彩演绎，迅速在全球范围内引发热潮。游戏在Steam平台的同时在线人数峰值达到240万，位列平台历史第二。`
    },
    {
      type: `image`,
      src: `https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop`,
      caption: `《黑神话：悟空》游戏实机画面`
    },
    {
      type: `heading`,
      level: 2,
      text: `销量里程碑回顾`
    },
    {
      type: `paragraph`,
      text: `回顾《黑神话：悟空》的销售历程，每一个节点都创造了新的纪录：`
    },
    {
      type: `list`,
      items: [
        `发售首日：销量突破450万份，Steam同时在线人数超120万`,
        `发售首周：全球销量突破1000万份`,
        `发售首月：销量达到1500万份，成为当月全球销量最高的单机游戏`,
        `发售至今：累计销量突破2000万份，总收入超过8亿美元`
      ]
    },
    {
      type: `quote`,
      text: `《黑神话：悟空》的成功证明了中国开发者完全有能力制作出世界级的3A游戏。这不仅是游戏科学的胜利，更是整个中国游戏产业的里程碑。`,
      author: `—— 游戏产业分析师 张明`
    },
    {
      type: `heading`,
      level: 2,
      text: `开发团队的心路历程`
    },
    {
      type: `paragraph`,
      text: `游戏科学创始人冯骥在接受采访时表示，团队从最初的7人发展到如今的300多人，经历了无数个不眠之夜。冯骥表示，团队想做一款能让全世界玩家都为之惊叹的游戏，悟空的故事只是开始。`
    },
    {
      type: `image`,
      src: `https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=450&fit=crop`,
      caption: `游戏科学工作室内部`
    },
    {
      type: `heading`,
      level: 2,
      text: `对行业的影响`
    },
    {
      type: `paragraph`,
      text: `《黑神话：悟空》的成功极大地提振了国内游戏开发者的信心。多家国内工作室纷纷宣布启动3A项目，包括《影之刃零》、《明末：渊虚之羽》等作品都受到了市场的广泛关注。`
    },
    {
      type: `paragraph`,
      text: `与此同时，游戏的海外表现同样亮眼。在欧美市场，《黑神话：悟空》的销量占比超过35%，证明了中国文化题材的游戏同样能够打动全球玩家。`
    },
    {
      type: `heading`,
      level: 2,
      text: `未来展望`
    },
    {
      type: `paragraph`,
      text: `据悉，游戏科学已经开始着手《黑神话》系列的下一部作品，并计划在未来推出DLC内容。同时，团队也在探索将游戏IP拓展到影视、动漫等领域的可能性。`
    },
    {
      type: `paragraph`,
      text: `对于广大玩家来说，2000万销量只是一个新的起点。随着更多国产3A大作的涌现，中国游戏产业的黄金时代正在到来。`
    }
  ]
}

export const relatedNews = [
  {
    id: 2,
    title: `《黑神话：悟空》DLC开发中，预计2027年发售`,
    cover: `https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=250&fit=crop`,
    views: `8.2k`
  },
  {
    id: 3,
    title: `影之刃零实机演示曝光，国产动作游戏新标杆`,
    cover: `https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop`,
    views: `6.5k`
  },
  {
    id: 4,
    title: `Steam夏季促销开启，千款游戏史低`,
    cover: `https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=400&h=250&fit=crop`,
    views: `15.3k`
  },
  {
    id: 5,
    title: `《明末：渊虚之羽》公布最新预告片`,
    cover: `https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=250&fit=crop`,
    views: `4.8k`
  }
]

export const comments = [
  {
    id: 1,
    author: `硬核玩家老王`,
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop`,
    content: `作为从第一个预告片就关注的老粉，看到2000万销量真的热泪盈眶。国产3A终于站起来了！`,
    time: `2小时前`,
    likes: 234,
    replies: [
      {
        id: 11,
        author: `游戏萌新`,
        avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop`,
        content: `同泪目！已经三周目了，每次都有新发现。`,
        time: `1小时前`,
        likes: 45
      }
    ]
  },
  {
    id: 2,
    author: `数据分析帝`,
    avatar: `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop`,
    content: `从商业角度看，8亿美元的收入对于一款买断制游戏来说是非常惊人的成绩。更难得的是，这几乎全是口碑传播带来的自然增长。`,
    time: `3小时前`,
    likes: 189,
    replies: []
  },
  {
    id: 3,
    author: `海外玩家Mike`,
    avatar: `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop`,
    content: `As a player from the US, I have to say this game is absolutely stunning. The combat system is deep and the art direction is breathtaking. Can't wait for the DLC!`,
    time: `5小时前`,
    likes: 156,
    replies: [
      {
        id: 31,
        author: `翻译君`,
        avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop`,
        content: `翻译：作为一名美国玩家，我不得不说这款游戏绝对令人惊叹。战斗系统很有深度，美术风格令人叹为观止。等不及DLC了！`,
        time: `4小时前`,
        likes: 89
      }
    ]
  },
  {
    id: 4,
    author: `国产游戏支持者`,
    avatar: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop`,
    content: `希望更多国内工作室能看到这个成绩，勇敢去做3A。我们玩家永远支持你们！`,
    time: `6小时前`,
    likes: 312,
    replies: []
  }
]
