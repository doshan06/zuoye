import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { 
  ChevronRight, Star, BookOpen, MessageSquare, Video, 
  Info, ThumbsUp, Clock, Eye, Play, ChevronDown, ChevronUp,
  Monitor, Gamepad2, Smartphone, Pencil, Plus, Heart
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { 
  gameInfo, gameGuides, gameReviews, gameVideos, gameDiscussions 
} from '../data/gameHubData'

function GameHub() {
  const { slug } = useParams()
  const [activeTab, setActiveTab] = useState('overview')
  const [showAllRequirements, setShowAllRequirements] = useState(false)
  const [liked, setLiked] = useState(false)
  const [inLibrary, setInLibrary] = useState(false)

  const tabs = [
    { id: 'overview', label: '概览', icon: Info },
    { id: 'guides', label: '攻略', icon: BookOpen },
    { id: 'reviews', label: '评测', icon: Star },
    { id: 'discussions', label: '讨论', icon: MessageSquare },
    { id: 'videos', label: '视频', icon: Video },
  ]

  const platformColors = {
    pc: 'bg-platform-pc',
    ps: 'bg-platform-ps',
    xbox: 'bg-platform-xbox',
    nintendo: 'bg-platform-nintendo',
    mobile: 'bg-platform-mobile'
  }

  const platformLabels = {
    pc: 'PC', ps: 'PS5', xbox: 'Xbox', nintendo: 'Switch', mobile: 'Mobile'
  }

  const typeColors = {
    '新手': 'bg-green-500/20 text-green-400',
    '进阶': 'bg-blue-500/20 text-blue-400',
    '全收集': 'bg-purple-500/20 text-purple-400',
    '配装': 'bg-orange-500/20 text-orange-400',
    '速通': 'bg-red-500/20 text-red-400'
  }

  const maxPercent = Math.max(...gameInfo.ratingDistribution.map(r => r.percent))

  return (
    <div className="min-h-screen">
      {/* ========== 封面大图 ========== */}
      <div className="relative h-[200px] sm:h-[300px] md:h-[400px] overflow-hidden">
        <img
          src={gameInfo.cover}
          alt={gameInfo.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/70 to-dark-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/80 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 md:pb-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 sm:gap-4 md:gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    {gameInfo.platforms.map(p => (
                      <span key={p} className={`px-2 py-0.5 sm:px-2.5 sm:py-1 ${platformColors[p]} rounded text-[10px] sm:text-xs text-white font-medium`}>
                        {platformLabels[p]}
                      </span>
                    ))}
                  </div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">
                    {gameInfo.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-dark-muted mb-2 sm:mb-3">{gameInfo.nameEn}</p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <div className="flex">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i <= Math.round(gameInfo.rating/2) ? 'text-energy fill-energy' : 'text-dark-border'}`} />
                        ))}
                      </div>
                      <span className="text-energy font-bold text-sm sm:text-lg">{gameInfo.rating}</span>
                    </div>
                    <span className="text-dark-muted">{gameInfo.genre}</span>
                    <span className="text-dark-muted">{gameInfo.releaseDate} 发售</span>
                  </div>
                </div>

                <div className="flex gap-1.5 sm:gap-2 flex-shrink-0 w-full sm:w-auto">
                  <button 
                    onClick={() => setInLibrary(!inLibrary)}
                    className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center justify-center gap-1 sm:gap-2 ${
                      inLibrary 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                        : 'bg-brand text-white hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30'
                    }`}
                  >
                    {inLibrary ? <><ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" /> 已入库</> : <><Plus className="w-3 h-3 sm:w-4 sm:h-4" /> 入库</>}
                  </button>
                  <button 
                    onClick={() => setLiked(!liked)}
                    className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center justify-center gap-1 sm:gap-2 ${
                      liked 
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                        : 'bg-dark-card border border-dark-border text-dark-text hover:border-red-500 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${liked ? 'fill-red-400' : ''}`} />
                    <span className="hidden sm:inline">{liked ? '已关注' : '关注'}</span>
                  </button>
                  <button className="flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium bg-dark-card border border-dark-border text-dark-text hover:border-cyber hover:text-cyber transition-all flex items-center justify-center gap-1 sm:gap-2">
                    <Pencil className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">评测</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* ========== Tab 导航 ========== */}
        <div className="border-b border-dark-border mb-4 sm:mb-8">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-brand border-brand'
                    : 'text-dark-muted border-transparent hover:text-dark-text hover:border-dark-border'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ========== 概览内容 ========== */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              <Reveal>
                <div className="bg-dark-card rounded-card p-4 sm:p-6">
                  <h3 className="text-base sm:text-h3 font-bold text-dark-text mb-3 sm:mb-4">游戏简介</h3>
                  <p className="text-sm sm:text-body text-dark-text leading-relaxed">
                    {gameInfo.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                    {gameInfo.tags.map(tag => (
                      <span key={tag} className="px-2 sm:px-3 py-0.5 sm:py-1 bg-dark-border text-[10px] sm:text-xs text-dark-muted rounded-full hover:bg-brand/20 hover:text-brand transition-colors cursor-pointer">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="bg-dark-card rounded-card p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="text-base sm:text-h3 font-bold text-dark-text">最新攻略</h3>
                    <button 
                      onClick={() => setActiveTab('guides')}
                      className="text-xs sm:text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group"
                    >
                      查看全部 <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {gameGuides.slice(0, 4).map((guide) => (
                      <Link
                        key={guide.id}
                        to={`/guide/${guide.id}`}
                        className="flex items-center gap-3 sm:gap-4 p-2 sm:p-3 rounded-lg hover:bg-dark-border/50 transition-all group"
                      >
                        <div className="w-12 h-8 sm:w-16 sm:h-10 rounded overflow-hidden flex-shrink-0">
                          <img src={guide.cover} alt={guide.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs sm:text-sm text-dark-text truncate group-hover:text-brand transition-colors">
                            {guide.title}
                          </h4>
                          <div className="flex items-center gap-2 sm:gap-3 mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-dark-muted">
                            <span>{guide.author}</span>
                            <span className="flex items-center gap-0.5 sm:gap-1"><Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {guide.views}</span>
                          </div>
                        </div>
                        <span className={`px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs rounded flex-shrink-0 ${typeColors[guide.type] || 'bg-dark-border text-dark-muted'}`}>
                          {guide.type}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="bg-dark-card rounded-card p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="text-base sm:text-h3 font-bold text-dark-text">玩家热评</h3>
                    <button 
                      onClick={() => setActiveTab('reviews')}
                      className="text-xs sm:text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group"
                    >
                      全部评测 <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {gameReviews.slice(0, 2).map((review) => (
                      <div key={review.id} className="p-3 sm:p-4 bg-dark-bg/50 rounded-lg">
                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                          <img src={review.avatar} alt={review.author} className="w-6 h-6 sm:w-8 sm:h-8 rounded-full" />
                          <div>
                            <span className="text-xs sm:text-sm font-medium text-dark-text">{review.author}</span>
                            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-dark-muted">
                              <div className="flex">
                                {[1,2,3,4,5].map(i => (
                                  <Star key={i} className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${i <= review.rating ? 'text-energy fill-energy' : 'text-dark-border'}`} />
                                ))}
                              </div>
                              <span>游戏时长: {review.playtime}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-dark-text leading-relaxed line-clamp-3">
                          {review.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <Reveal delay={0.1}>
                <div className="bg-dark-card rounded-card p-4 sm:p-5 lg:sticky lg:top-24">
                  <h4 className="text-xs sm:text-sm font-semibold text-dark-text mb-3 sm:mb-4">基础信息</h4>
                  <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    {[
                      { label: '开发商', value: gameInfo.developer },
                      { label: '发行商', value: gameInfo.publisher },
                      { label: '平台', value: gameInfo.platforms.map(p => platformLabels[p]).join('/') },
                      { label: '语言', value: gameInfo.languages.join('/') },
                      { label: '大小', value: gameInfo.size },
                      { label: '发售日期', value: gameInfo.releaseDate },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between">
                        <span className="text-dark-muted">{item.label}</span>
                        <span className="text-dark-text text-right max-w-[60%]">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-dark-border">
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <h4 className="text-xs sm:text-sm font-semibold text-dark-text">配置要求</h4>
                      <button 
                        onClick={() => setShowAllRequirements(!showAllRequirements)}
                        className="text-[10px] sm:text-xs text-brand flex items-center gap-0.5 sm:gap-1 hover:underline"
                      >
                        {showAllRequirements ? '收起' : '展开'}
                        {showAllRequirements ? <ChevronUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : <ChevronDown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                      </button>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <div>
                        <span className="text-[10px] sm:text-xs text-dark-muted font-medium">最低配置</span>
                        <div className="mt-1 space-y-1 sm:space-y-1.5 text-[10px] sm:text-xs">
                          {[
                            { label: '系统', value: gameInfo.requirements.minimum.os },
                            { label: 'CPU', value: gameInfo.requirements.minimum.cpu },
                            { label: '显卡', value: gameInfo.requirements.minimum.gpu },
                            { label: '内存', value: gameInfo.requirements.minimum.ram },
                          ].map(item => (
                            <div key={item.label} className="flex justify-between">
                              <span className="text-dark-muted">{item.label}</span>
                              <span className="text-dark-text text-right max-w-[55%] sm:max-w-[60%]">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {showAllRequirements && (
                        <div className="pt-2 sm:pt-3 border-t border-dark-border animate-fade-in">
                          <span className="text-[10px] sm:text-xs text-cyber font-medium">推荐配置</span>
                          <div className="mt-1 space-y-1 sm:space-y-1.5 text-[10px] sm:text-xs">
                            {[
                              { label: '系统', value: gameInfo.requirements.recommended.os },
                              { label: 'CPU', value: gameInfo.requirements.recommended.cpu },
                              { label: '显卡', value: gameInfo.requirements.recommended.gpu },
                              { label: '内存', value: gameInfo.requirements.recommended.ram },
                            ].map(item => (
                              <div key={item.label} className="flex justify-between">
                                <span className="text-dark-muted">{item.label}</span>
                                <span className="text-dark-text text-right max-w-[55%] sm:max-w-[60%]">{item.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="bg-dark-card rounded-card p-4 sm:p-5">
                  <h4 className="text-xs sm:text-sm font-semibold text-dark-text mb-3 sm:mb-4">评分分布</h4>
                  <div className="space-y-1.5 sm:space-y-2">
                    {gameInfo.ratingDistribution.map((item) => (
                      <div key={item.score} className="flex items-center gap-2 sm:gap-3">
                        <div className="flex items-center gap-0.5 sm:gap-1 w-8 sm:w-10">
                          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-energy fill-energy" />
                          <span className="text-xs sm:text-sm text-dark-text">{item.score}</span>
                        </div>
                        <div className="flex-1 h-1.5 sm:h-2 bg-dark-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-energy to-energy-light rounded-full transition-all duration-700"
                            style={{ width: `${(item.percent / maxPercent) * 100}%` }}
                          />
                        </div>
                        <span className="text-[10px] sm:text-xs text-dark-muted w-6 sm:w-8 text-right">{item.percent}%</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-dark-border">
                    <div className="grid grid-cols-5 gap-1 sm:gap-2 text-center">
                      {Object.entries(gameInfo.radarScores).map(([key, score]) => (
                        <div key={key}>
                          <div className="text-base sm:text-lg font-bold text-brand font-mono">{score}</div>
                          <div className="text-[9px] sm:text-[10px] text-dark-muted capitalize">
                            {key === 'graphics' ? '画面' :
                             key === 'gameplay' ? '玩法' :
                             key === 'story' ? '剧情' :
                             key === 'music' ? '音乐' : '优化'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        )}

        {/* ========== 攻略内容 ========== */}
        {activeTab === 'guides' && (
          <Reveal>
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-base sm:text-h3 font-bold text-dark-text">全部攻略 ({gameGuides.length})</h3>
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide">
                  {['最新', '最热', '最多点赞'].map((sort, i) => (
                    <button 
                      key={sort}
                      className={`px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs rounded-full transition-all flex-shrink-0 ${
                        i === 0 ? 'bg-brand text-white' : 'bg-dark-card text-dark-muted hover:text-dark-text'
                      }`}
                    >
                      {sort}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {gameGuides.map((guide) => (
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
                      <span className={`absolute top-2 left-2 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs rounded ${typeColors[guide.type] || 'bg-dark-border text-dark-muted'}`}>
                        {guide.type}
                      </span>
                    </div>
                    <div className="p-3 sm:p-4">
                      <h4 className="text-xs sm:text-sm font-semibold text-dark-text line-clamp-2 group-hover:text-brand transition-colors mb-1.5 sm:mb-2">
                        {guide.title}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] sm:text-xs text-dark-muted">
                        <span>{guide.author}</span>
                        <span>{guide.updatedAt}更新</span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 mt-1.5 sm:mt-2 text-[10px] sm:text-xs text-dark-muted">
                        <span className="flex items-center gap-0.5 sm:gap-1"><Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {guide.views}</span>
                        <span className="flex items-center gap-0.5 sm:gap-1"><ThumbsUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {guide.likes}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* ========== 评测内容 ========== */}
        {activeTab === 'reviews' && (
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-base sm:text-h3 font-bold text-dark-text">玩家评测 ({gameReviews.length})</h3>
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide">
                  {['全部', '好评', '中评', '差评'].map((filter, i) => (
                    <button 
                      key={filter}
                      className={`px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs rounded-full transition-all flex-shrink-0 ${
                        i === 0 ? 'bg-brand text-white' : 'bg-dark-card text-dark-muted hover:text-dark-text'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {gameReviews.map((review) => (
                  <div key={review.id} className="bg-dark-card rounded-card p-4 sm:p-5">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <img src={review.avatar} alt={review.author} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2 flex-wrap">
                          <span className="text-xs sm:text-sm font-medium text-dark-text">{review.author}</span>
                          <div className="flex">
                            {[1,2,3,4,5].map(i => (
                              <Star key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i <= review.rating ? 'text-energy fill-energy' : 'text-dark-border'}`} />
                            ))}
                          </div>
                          <span className="text-[10px] sm:text-xs text-dark-muted">游戏时长: {review.playtime}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-dark-text leading-relaxed mb-2 sm:mb-3">
                          {review.content}
                        </p>
                        <div className="flex items-center gap-3 sm:gap-4">
                          <button className="flex items-center gap-1 text-[10px] sm:text-xs text-dark-muted hover:text-brand transition-colors">
                            <ThumbsUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {review.likes}
                          </button>
                          <span className="text-[10px] sm:text-xs text-dark-muted">{review.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* ========== 讨论内容 ========== */}
        {activeTab === 'discussions' && (
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-base sm:text-h3 font-bold text-dark-text">玩家讨论</h3>
                <button className="btn-primary text-xs sm:text-sm">
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" /> 发起讨论
                </button>
              </div>
              <div className="bg-dark-card rounded-card divide-y divide-dark-border">
                {gameDiscussions.map((post) => (
                  <Link
                    key={post.id}
                    to="/community"
                    className="flex items-center justify-between p-3 sm:p-4 hover:bg-dark-border/30 transition-all group"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-medium text-dark-text group-hover:text-brand transition-colors truncate">
                        {post.title}
                      </h4>
                      <div className="flex items-center gap-2 sm:gap-3 mt-1 text-[10px] sm:text-xs text-dark-muted">
                        <span>{post.author}</span>
                        <span className="flex items-center gap-0.5 sm:gap-1"><MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {post.replies}回复</span>
                        <span>{post.time}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-dark-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0 ml-2" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* ========== 视频内容 ========== */}
        {activeTab === 'videos' && (
          <Reveal>
            <div>
              <h3 className="text-base sm:text-h3 font-bold text-dark-text mb-4 sm:mb-6">视频攻略</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {gameVideos.map((video) => (
                  <div key={video.id} className="group bg-dark-card rounded-card overflow-hidden card-hover cursor-pointer">
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-brand/80 transition-all">
                          <Play className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
                        </div>
                      </div>
                      <span className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 px-1.5 sm:px-2 py-0.5 bg-black/70 text-white text-[10px] sm:text-xs rounded">
                        {video.duration}
                      </span>
                    </div>
                    <div className="p-3 sm:p-4">
                      <h4 className="text-xs sm:text-sm font-semibold text-dark-text line-clamp-2 group-hover:text-brand transition-colors mb-1.5 sm:mb-2">
                        {video.title}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] sm:text-xs text-dark-muted">
                        <span>{video.author}</span>
                        <span className="flex items-center gap-0.5 sm:gap-1"><Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {video.views}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  )
}

export default GameHub
