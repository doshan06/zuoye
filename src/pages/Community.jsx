import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  MessageSquare, Plus, Flame, Star, Pin, ChevronRight, 
  Eye, Clock, Filter, TrendingUp, User, Search,
  MessageCircle, ChevronDown
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { 
  communityCategories, gameFilters, sortOptions, 
  hotTopics, forumPosts, activeUsers 
} from '../data/communityData'

function Community() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeGame, setActiveGame] = useState('all')
  const [activeSort, setActiveSort] = useState('latest_reply')
  const [showGameFilter, setShowGameFilter] = useState(false)

  // 状态图标映射
  const getStatusBadge = (post) => {
    if (post.isPinned) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-energy/20 text-energy text-xs rounded">
          <Pin className="w-3 h-3" /> 置顶
        </span>
      )
    }
    if (post.isHot) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-500/20 text-red-500 text-xs rounded animate-pulse-live">
          <Flame className="w-3 h-3" /> 热
        </span>
      )
    }
    if (post.isEssence) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand/20 text-brand text-xs rounded">
          <Star className="w-3 h-3 fill-brand" /> 精
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-cyber/20 text-cyber text-xs rounded">
        新
      </span>
    )
  }

  // 过滤帖子
  const filteredPosts = forumPosts.filter(post => {
    if (activeCategory !== 'all' && post.category !== activeCategory) return false
    if (activeGame !== 'all' && post.game !== activeGame && post.game !== 'all') return false
    return true
  })

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 左侧主内容 */}
          <div className="lg:col-span-9">
            {/* 页面标题 */}
            <Reveal>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-h2 font-bold text-dark-text flex items-center gap-2">
                  <MessageSquare className="w-7 h-7 text-cyber" />
                  社区论坛
                </h1>
                <button className="btn-primary flex items-center gap-2">
                  <Plus className="w-4 h-4" /> 发布帖子
                </button>
              </div>
            </Reveal>

            {/* 分类导航 */}
            <Reveal>
              <div className="bg-dark-card rounded-card p-4 mb-6">
                <div className="flex flex-wrap gap-2">
                  {communityCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs rounded-full transition-all duration-200 ${
                        activeCategory === cat.id
                          ? 'bg-brand text-white shadow-lg shadow-brand/20'
                          : 'bg-dark-border text-dark-muted hover:text-dark-text hover:bg-dark-border/80'
                      }`}
                    >
                      {cat.name}
                      <span className={`ml-1 ${activeCategory === cat.id ? 'text-white/70' : 'text-dark-muted/60'}`}>
                        {cat.count.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 排序 + 游戏筛选 */}
            <Reveal>
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <div className="flex items-center gap-1 overflow-x-auto">
                  {sortOptions.map((sort) => (
                    <button
                      key={sort.id}
                      onClick={() => setActiveSort(sort.id)}
                      className={`px-3 py-1.5 text-xs rounded-lg transition-all whitespace-nowrap ${
                        activeSort === sort.id
                          ? 'text-brand bg-brand/10 font-medium'
                          : 'text-dark-muted hover:text-dark-text hover:bg-dark-border'
                      }`}
                    >
                      {sort.name}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setShowGameFilter(!showGameFilter)}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs text-dark-muted bg-dark-card border border-dark-border rounded-lg hover:border-brand hover:text-brand transition-all"
                  >
                    <Filter className="w-3.5 h-3.5" />
                    {gameFilters.find(g => g.id === activeGame)?.name || '全部游戏'}
                    <ChevronDown className={`w-3 h-3 transition-transform ${showGameFilter ? 'rotate-180' : ''}`} />
                  </button>

                  {showGameFilter && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-dark-card border border-dark-border rounded-card shadow-xl z-20 py-2 animate-fade-in">
                      {gameFilters.map((game) => (
                        <button
                          key={game.id}
                          onClick={() => { setActiveGame(game.id); setShowGameFilter(false) }}
                          className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                            activeGame === game.id
                              ? 'text-brand bg-brand/10'
                              : 'text-dark-muted hover:text-dark-text hover:bg-dark-border/50'
                          }`}
                        >
                          {game.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* 帖子列表 */}
            <div className="bg-dark-card rounded-card divide-y divide-dark-border">
              {filteredPosts.length === 0 ? (
                <div className="p-12 text-center text-dark-muted">
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>暂无符合条件的帖子</p>
                </div>
              ) : (
                filteredPosts.map((post, index) => (
                  <Reveal key={post.id} delay={index * 0.05}>
                    <Link
                      to="/community"
                      className="flex items-start gap-4 p-4 hover:bg-dark-border/30 transition-all duration-200 group"
                    >
                      {/* 状态标识 */}
                      <div className="flex-shrink-0 mt-0.5">
                        {getStatusBadge(post)}
                      </div>

                      {/* 内容 */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-dark-text group-hover:text-brand transition-colors duration-200 truncate">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            <img src={post.avatar} alt={post.author} className="w-4 h-4 rounded-full" />
                            <span className="text-xs text-dark-muted">{post.author}</span>
                          </div>
                          <span className="text-xs text-dark-muted flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" /> {post.replies.toLocaleString()}回复
                          </span>
                          <span className="text-xs text-dark-muted flex items-center gap-1">
                            <Eye className="w-3 h-3" /> {post.views}
                          </span>
                          <span className="text-xs text-dark-muted">{post.time}</span>
                        </div>
                      </div>

                      {/* 标签 */}
                      <div className="hidden md:flex gap-2 flex-shrink-0">
                        {post.tags.map((tag, i) => (
                          <span 
                            key={i} 
                            className="px-2 py-0.5 bg-dark-border text-xs text-dark-muted rounded hover:bg-brand/20 hover:text-brand transition-colors cursor-pointer"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <ChevronRight className="w-4 h-4 text-dark-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                    </Link>
                  </Reveal>
                ))
              )}
            </div>

            {/* 分页 */}
            <Reveal>
              <div className="flex items-center justify-center gap-2 mt-6">
                <button className="w-8 h-8 rounded-lg bg-brand text-white text-sm font-medium">1</button>
                <button className="w-8 h-8 rounded-lg bg-dark-card text-dark-muted text-sm hover:bg-dark-border hover:text-dark-text transition-all">2</button>
                <button className="w-8 h-8 rounded-lg bg-dark-card text-dark-muted text-sm hover:bg-dark-border hover:text-dark-text transition-all">3</button>
                <span className="text-dark-muted px-2">...</span>
                <button className="w-8 h-8 rounded-lg bg-dark-card text-dark-muted text-sm hover:bg-dark-border hover:text-dark-text transition-all">10</button>
                <button className="px-3 h-8 rounded-lg bg-dark-card text-dark-muted text-sm hover:bg-dark-border hover:text-dark-text transition-all flex items-center gap-1">
                  下一页 <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* 右侧边栏 */}
          <div className="lg:col-span-3 space-y-6">
            {/* 热门话题 */}
            <Reveal delay={0.1}>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-energy" />
                  <h3 className="text-sm font-semibold text-dark-text">热门话题</h3>
                </div>
                <div className="space-y-2">
                  {hotTopics.map((topic, i) => (
                    <Link
                      key={topic.id}
                      to="/search"
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-dark-border/50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded text-xs font-bold flex items-center justify-center ${
                          i < 3 ? 'bg-brand/20 text-brand' : 'bg-dark-border text-dark-muted'
                        }`}>
                          {i + 1}
                        </span>
                        <span className="text-sm text-dark-text group-hover:text-brand transition-colors">
                          #{topic.name}
                        </span>
                      </div>
                      <span className="text-xs text-dark-muted">{topic.count}</span>
                    </Link>
                  ))}
                </div>
                <Link to="/search" className="block text-center text-xs text-dark-muted hover:text-brand mt-3 pt-3 border-t border-dark-border transition-colors">
                  更多话题 →
                </Link>
              </div>
            </Reveal>

            {/* 活跃玩家 */}
            <Reveal delay={0.2}>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-cyber" />
                  <h3 className="text-sm font-semibold text-dark-text">活跃玩家</h3>
                </div>
                <div className="space-y-3">
                  {activeUsers.map((user, i) => (
                    <div key={i} className="flex items-center gap-3 group cursor-pointer">
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                      <div className="flex-1 min-w-0">
                        <span className="text-sm text-dark-text group-hover:text-brand transition-colors block truncate">
                          {user.name}
                        </span>
                        <span className="text-xs text-dark-muted">{user.posts} 帖子</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 社区公告 */}
            <Reveal delay={0.3}>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Pin className="w-5 h-5 text-energy" />
                  <h3 className="text-sm font-semibold text-dark-text">社区公告</h3>
                </div>
                <div className="space-y-3">
                  <Link to="/community" className="block text-sm text-dark-text hover:text-brand transition-colors">
                    🎉 攻略征集赛活动开启，参与赢大奖！
                  </Link>
                  <Link to="/community" className="block text-sm text-dark-text hover:text-brand transition-colors">
                    📢 社区新版规已上线，请查阅
                  </Link>
                  <Link to="/community" className="block text-sm text-dark-text hover:text-brand transition-colors">
                    🛠️ 社区功能升级通知
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Community
