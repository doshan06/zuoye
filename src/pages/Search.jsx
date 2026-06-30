import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Search as SearchIcon, X, Clock, TrendingUp, Star, Gamepad2, 
  BookOpen, Newspaper, User, MessageSquare, ChevronRight,
  Eye, ThumbsUp, Filter, SlidersHorizontal
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { 
  searchSuggestions, searchHistory, searchResults, filterOptions 
} from '../data/searchData'

function SearchPage() {
  const [query, setQuery] = useState('黑神话')
  const [activeTab, setActiveTab] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    platform: 'all',
    genre: 'all',
    timeRange: 'all',
    sort: 'relevance'
  })

  const tabs = [
    { id: 'all', label: '全部', icon: SearchIcon },
    { id: 'games', label: '游戏', icon: Gamepad2 },
    { id: 'guides', label: '攻略', icon: BookOpen },
    { id: 'news', label: '资讯', icon: Newspaper },
    { id: 'users', label: '用户', icon: User },
    { id: 'posts', label: '帖子', icon: MessageSquare }
  ]

  const platformColors = {
    pc: 'bg-platform-pc',
    ps: 'bg-platform-ps',
    xbox: 'bg-platform-xbox',
    nintendo: 'bg-platform-nintendo',
    mobile: 'bg-platform-mobile'
  }

  const platformLabels = {
    pc: 'PC', ps: 'PS5', xbox: 'XB', nintendo: 'NS', mobile: 'MB'
  }

  const typeColors = {
    '全收集': 'bg-purple-500/20 text-purple-400',
    '配装': 'bg-orange-500/20 text-orange-400',
    '进阶': 'bg-blue-500/20 text-blue-400',
    '新手': 'bg-green-500/20 text-green-400',
    '速通': 'bg-red-500/20 text-red-400'
  }

  const clearHistory = () => {
    // 清除搜索历史
  }

  const totalResults = searchResults.games.length + searchResults.guides.length + 
                       searchResults.news.length + searchResults.users.length + searchResults.posts.length

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* 搜索框 */}
        <Reveal>
          <div className="max-w-3xl mx-auto mb-8">
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索游戏、攻略、资讯、用户..."
                className="w-full pl-12 pr-12 py-4 bg-dark-card border border-dark-border rounded-card text-dark-text placeholder-dark-muted focus:outline-none focus:border-brand transition-colors text-lg"
              />
              {query && (
                <button 
                  onClick={() => setQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-muted hover:text-dark-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* 搜索历史和热门搜索 */}
            {!query && (
              <div className="mt-6 space-y-6">
                {/* 搜索历史 */}
                {searchHistory.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-dark-text flex items-center gap-2">
                        <Clock className="w-4 h-4 text-dark-muted" /> 搜索历史
                      </h3>
                      <button 
                        onClick={clearHistory}
                        className="text-xs text-dark-muted hover:text-brand transition-colors"
                      >
                        清除
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {searchHistory.map((item, i) => (
                        <button
                          key={i}
                          onClick={() => setQuery(item)}
                          className="px-3 py-1.5 bg-dark-card border border-dark-border rounded-full text-xs text-dark-muted hover:text-dark-text hover:border-brand transition-all"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 热门搜索 */}
                <div>
                  <h3 className="text-sm font-medium text-dark-text flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-energy" /> 热门搜索
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {searchSuggestions.map((item, i) => (
                      <button
                        key={i}
                        onClick={() => setQuery(item)}
                        className="px-3 py-1.5 bg-dark-card border border-dark-border rounded-full text-xs text-dark-muted hover:text-brand hover:border-brand transition-all"
                      >
                        {i < 3 && <span className="text-energy mr-1">{i + 1}</span>}
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* 搜索结果 */}
        {query && (
          <>
            {/* Tab 导航 + 筛选 */}
            <Reveal>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-1 overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'text-brand border-brand'
                          : 'text-dark-muted border-transparent hover:text-dark-text hover:border-dark-border'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                      {tab.id === 'all' && (
                        <span className="text-xs text-dark-muted">({totalResults})</span>
                      )}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-3 py-2 text-xs rounded-lg border transition-all ${
                    showFilters 
                      ? 'border-brand text-brand bg-brand/10' 
                      : 'border-dark-border text-dark-muted hover:text-dark-text hover:bg-dark-border'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  筛选
                </button>
              </div>
            </Reveal>

            {/* 筛选面板 */}
            {showFilters && (
              <Reveal>
                <div className="bg-dark-card rounded-card p-5 mb-6 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="text-xs text-dark-muted mb-2 block">平台</label>
                      <select 
                        value={filters.platform}
                        onChange={(e) => setFilters({...filters, platform: e.target.value})}
                        className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm text-dark-text focus:outline-none focus:border-brand"
                      >
                        {filterOptions.platforms.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-dark-muted mb-2 block">类型</label>
                      <select 
                        value={filters.genre}
                        onChange={(e) => setFilters({...filters, genre: e.target.value})}
                        className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm text-dark-text focus:outline-none focus:border-brand"
                      >
                        {filterOptions.genres.map(g => (
                          <option key={g.id} value={g.id}>{g.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-dark-muted mb-2 block">时间</label>
                      <select 
                        value={filters.timeRange}
                        onChange={(e) => setFilters({...filters, timeRange: e.target.value})}
                        className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm text-dark-text focus:outline-none focus:border-brand"
                      >
                        {filterOptions.timeRanges.map(t => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-dark-muted mb-2 block">排序</label>
                      <select 
                        value={filters.sort}
                        onChange={(e) => setFilters({...filters, sort: e.target.value})}
                        className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm text-dark-text focus:outline-none focus:border-brand"
                      >
                        {filterOptions.sorts.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            {/* 结果内容 */}
            <div className="space-y-8">
              {/* 游戏结果 */}
              {(activeTab === 'all' || activeTab === 'games') && searchResults.games.length > 0 && (
                <Reveal>
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-h3 font-bold text-dark-text flex items-center gap-2">
                        <Gamepad2 className="w-5 h-5 text-brand" />
                        游戏 ({searchResults.games.length})
                      </h3>
                      {activeTab === 'all' && (
                        <button 
                          onClick={() => setActiveTab('games')}
                          className="text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group"
                        >
                          查看全部 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {searchResults.games.map((game) => (
                        <Link
                          key={game.id}
                          to={`/game/${game.name}`}
                          className="group flex gap-4 bg-dark-card rounded-card p-4 card-hover"
                        >
                          <div className="w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden">
                            <img src={game.cover} alt={game.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-dark-text group-hover:text-brand transition-colors mb-1">
                              {game.name}
                            </h4>
                            <p className="text-xs text-dark-muted mb-2">{game.nameEn}</p>
                            <div className="flex items-center gap-1 mb-2">
                              <Star className="w-3 h-3 text-energy fill-energy" />
                              <span className="text-xs text-energy font-medium">{game.rating}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mb-2">
                              {game.platforms.map(p => (
                                <span key={p} className={`px-1.5 py-0.5 ${platformColors[p]} rounded text-[10px] text-white`}>
                                  {platformLabels[p]}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-dark-muted line-clamp-2">{game.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                </Reveal>
              )}

              {/* 攻略结果 */}
              {(activeTab === 'all' || activeTab === 'guides') && searchResults.guides.length > 0 && (
                <Reveal>
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-h3 font-bold text-dark-text flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-cyber" />
                        攻略 ({searchResults.guides.length})
                      </h3>
                      {activeTab === 'all' && (
                        <button 
                          onClick={() => setActiveTab('guides')}
                          className="text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group"
                        >
                          查看全部 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {searchResults.guides.map((guide) => (
                        <Link
                          key={guide.id}
                          to={`/guide/${guide.id}`}
                          className="group bg-dark-card rounded-card overflow-hidden card-hover"
                        >
                          <div className="relative aspect-video overflow-hidden">
                            <img 
                              src={guide.cover} 
                              alt={guide.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <span className={`absolute top-2 left-2 px-2 py-0.5 text-xs rounded ${typeColors[guide.type] || 'bg-dark-border text-dark-muted'}`}>
                              {guide.type}
                            </span>
                          </div>
                          <div className="p-4">
                            <h4 className="text-sm font-semibold text-dark-text line-clamp-2 group-hover:text-brand transition-colors mb-2">
                              {guide.title}
                            </h4>
                            <div className="flex items-center justify-between text-xs text-dark-muted">
                              <span>{guide.author}</span>
                              <div className="flex items-center gap-3">
                                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {guide.views}</span>
                                <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {guide.likes}</span>
                              </div>
                            </div>
                            <span className="text-xs text-brand mt-2 block">{guide.game}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                </Reveal>
              )}

              {/* 资讯结果 */}
              {(activeTab === 'all' || activeTab === 'news') && searchResults.news.length > 0 && (
                <Reveal>
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-h3 font-bold text-dark-text flex items-center gap-2">
                        <Newspaper className="w-5 h-5 text-energy" />
                        资讯 ({searchResults.news.length})
                      </h3>
                      {activeTab === 'all' && (
                        <button 
                          onClick={() => setActiveTab('news')}
                          className="text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group"
                        >
                          查看全部 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {searchResults.news.map((news) => (
                        <Link
                          key={news.id}
                          to={`/news/${news.id}`}
                          className="group flex gap-4 bg-dark-card rounded-card p-4 card-hover"
                        >
                          <div className="w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                            <img src={news.cover} alt={news.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-dark-text line-clamp-2 group-hover:text-brand transition-colors">
                              {news.title}
                            </h4>
                            <div className="flex items-center gap-3 mt-2 text-xs text-dark-muted">
                              <span className="px-2 py-0.5 bg-brand/20 text-brand rounded text-[10px]">{news.tag}</span>
                              <span>{news.time}</span>
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {news.views}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                </Reveal>
              )}

              {/* 用户结果 */}
              {(activeTab === 'all' || activeTab === 'users') && searchResults.users.length > 0 && (
                <Reveal>
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-h3 font-bold text-dark-text flex items-center gap-2">
                        <User className="w-5 h-5 text-cyber" />
                        用户 ({searchResults.users.length})
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {searchResults.users.map((user) => (
                        <div
                          key={user.id}
                          className="flex items-center gap-4 bg-dark-card rounded-card p-4 card-hover cursor-pointer"
                        >
                          <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full ring-2 ring-brand/30" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-dark-text">{user.name}</h4>
                            <p className="text-xs text-dark-muted mt-0.5">{user.bio}</p>
                            <div className="flex items-center gap-3 mt-1 text-xs text-dark-muted">
                              <span>{user.followers} 粉丝</span>
                              <span>{user.posts} 帖子</span>
                            </div>
                          </div>
                          <button className="px-4 py-1.5 bg-brand/10 text-brand text-xs rounded-full border border-brand/30 hover:bg-brand hover:text-white transition-all flex-shrink-0">
                            关注
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                </Reveal>
              )}

              {/* 帖子结果 */}
              {(activeTab === 'all' || activeTab === 'posts') && searchResults.posts.length > 0 && (
                <Reveal>
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-h3 font-bold text-dark-text flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-brand" />
                        帖子 ({searchResults.posts.length})
                      </h3>
                    </div>
                    <div className="bg-dark-card rounded-card divide-y divide-dark-border">
                      {searchResults.posts.map((post) => (
                        <Link
                          key={post.id}
                          to="/community"
                          className="flex items-center justify-between p-4 hover:bg-dark-border/30 transition-all group"
                        >
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-dark-text group-hover:text-brand transition-colors truncate">
                              {post.title}
                            </h4>
                            <div className="flex items-center gap-3 mt-1 text-xs text-dark-muted">
                              <span>{post.author}</span>
                              <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {post.replies}回复</span>
                              <span>{post.time}</span>
                            </div>
                          </div>
                          <div className="hidden sm:flex gap-2 flex-shrink-0">
                            {post.tags.map((tag, i) => (
                              <span key={i} className="px-2 py-0.5 bg-dark-border text-xs text-dark-muted rounded">{tag}</span>
                            ))}
                          </div>
                          <ChevronRight className="w-4 h-4 text-dark-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0 ml-2" />
                        </Link>
                      ))}
                    </div>
                  </section>
                </Reveal>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default SearchPage
