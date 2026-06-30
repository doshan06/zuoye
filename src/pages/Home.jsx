import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { 
  Flame, ChevronRight, ChevronLeft, Star, Play, 
  Eye, ThumbsUp, MessageCircle, Radio, Trophy,
  Calendar, TrendingUp, ArrowUp, ArrowDown, Minus,
  Gamepad2, Clock, User
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { 
  heroSlides, hotNews, hotGames, featuredGuides, 
  esportsMatches, hotTopics, communityPosts, 
  scheduleItems, teamRankings 
} from '../data/homeData'

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const slideTimer = useRef(null)
  const touchStartX = useRef(0)

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }, [])

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % heroSlides.length)
  }, [currentSlide, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)
  }, [currentSlide, goToSlide])

  useEffect(() => {
    if (isAutoPlaying) {
      slideTimer.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }, 5000)
    }
    return () => clearInterval(slideTimer.current)
  }, [isAutoPlaying])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide()
      else prevSlide()
    }
  }

  const platformColors = {
    pc: 'bg-platform-pc',
    ps: 'bg-platform-ps',
    xbox: 'bg-platform-xbox',
    nintendo: 'bg-platform-nintendo',
    mobile: 'bg-platform-mobile'
  }

  const platformLabels = {
    pc: 'PC', ps: 'PS', xbox: 'XB', nintendo: 'NS', mobile: 'MB'
  }

  return (
    <div className="min-h-screen">
      {/* ========== HERO 轮播 Banner ========== */}
      <section 
        className="relative h-[300px] sm:h-[420px] md:h-[500px] overflow-hidden"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/70 to-dark-bg/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/90 via-dark-bg/40 to-transparent" />
            </div>

            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-10 sm:pb-12 md:pb-16">
              <div className="max-w-2xl animate-slide-up">
                <span className="inline-block px-3 py-1 bg-brand/20 text-brand text-xs font-medium rounded-full mb-3 sm:mb-4 border border-brand/30 backdrop-blur-sm">
                  {slide.tag}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-dark-muted mb-4 sm:mb-6 drop-shadow line-clamp-2">
                  {slide.subtitle}
                </p>
                <Link 
                  to={slide.link}
                  className="btn-primary inline-flex items-center gap-2 text-sm sm:text-base"
                >
                  {slide.cta}
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* 轮播控制 - 移动端隐藏箭头 */}
        <button 
          onClick={prevSlide}
          className="hidden sm:flex absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-card/60 backdrop-blur-sm border border-dark-border items-center justify-center text-white hover:bg-brand hover:border-brand hover:scale-110 transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={nextSlide}
          className="hidden sm:flex absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-card/60 backdrop-blur-sm border border-dark-border items-center justify-center text-white hover:bg-brand hover:border-brand hover:scale-110 transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* 指示器 */}
        <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === currentSlide 
                  ? 'w-8 sm:w-10 bg-brand shadow-lg shadow-brand/50' 
                  : 'w-3 sm:w-4 bg-dark-muted/40 hover:bg-dark-muted/70'
              }`}
            />
          ))}
        </div>

        {/* 进度条 */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-dark-border/30 z-20">
          <div 
            className="h-full bg-brand/60 transition-all duration-500 ease-linear"
            style={{ width: `${((currentSlide + 1) / heroSlides.length) * 100}%` }}
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-12 sm:space-y-16">

        {/* ========== 热门资讯 ========== */}
        <Reveal>
          <section>
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="section-title text-lg sm:text-h2">
                <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-energy" />
                热门资讯
              </h2>
              <Link to="/news/1" className="text-xs sm:text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group">
                查看更多 <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {hotNews.map((news, i) => (
                <Reveal key={news.id} delay={i * 0.1}>
                  <Link 
                    to={`/news/${news.id}`}
                    className="group block bg-dark-card rounded-card overflow-hidden card-hover"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img 
                        src={news.cover} 
                        alt={news.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] sm:text-xs font-medium rounded text-white shadow-lg ${
                        news.tagColor === 'brand' ? 'bg-brand' :
                        news.tagColor === 'energy' ? 'bg-energy' :
                        'bg-cyber'
                      }`}>
                        {news.tag}
                      </span>
                    </div>
                    <div className="p-3 sm:p-4">
                      <h3 className="text-xs sm:text-sm font-semibold text-dark-text line-clamp-2 group-hover:text-brand transition-colors duration-300">
                        {news.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 sm:mt-3 text-[10px] sm:text-xs text-dark-muted">
                        <span className="flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {news.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {news.views}
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ========== 本周热门游戏 ========== */}
        <Reveal>
          <section>
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="section-title text-lg sm:text-h2">
                <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6 text-cyber" />
                本周热门游戏
              </h2>
              <Link to="/search" className="text-xs sm:text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group">
                全部游戏 <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
              {hotGames.map((game, i) => (
                <Reveal key={game.id} delay={i * 0.08}>
                  <Link 
                    to={`/game/${game.name}`}
                    className="group block"
                  >
                    <div className="relative aspect-[3/4] rounded-card overflow-hidden mb-1.5 sm:mb-2 shadow-lg shadow-black/20">
                      <img 
                        src={game.cover} 
                        alt={game.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-brand/90 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          查看详情
                        </span>
                      </div>
                      <div className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 flex gap-0.5 sm:gap-1">
                        {game.platform.map(p => (
                          <span key={p} className={`w-4 h-4 sm:w-5 sm:h-5 ${platformColors[p]} rounded text-[7px] sm:text-[8px] flex items-center justify-center text-white font-bold shadow-md`}>
                            {platformLabels[p]}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h3 className="text-xs sm:text-sm font-medium text-dark-text truncate group-hover:text-brand transition-colors duration-300">
                      {game.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5 sm:mt-1">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-energy fill-energy" />
                      <span className="text-[10px] sm:text-xs text-energy font-medium">{game.rating}</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ========== 精选攻略 ========== */}
        <Reveal>
          <section>
            <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-2 sm:gap-3">
              <h2 className="section-title text-lg sm:text-h2">
                <BookOpenIcon />
                精选攻略
              </h2>
              <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide pb-1">
                {['全部', '新手', '进阶', '全收集', '配装', '速通'].map((filter, i) => (
                  <button 
                    key={filter}
                    className={`px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs rounded-full transition-all duration-200 hover:scale-105 flex-shrink-0 ${
                      i === 0 
                        ? 'bg-brand text-white shadow-lg shadow-brand/30' 
                        : 'bg-dark-card text-dark-muted hover:text-dark-text hover:bg-dark-border'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {featuredGuides.map((guide, i) => (
                <Reveal key={guide.id} delay={i * 0.12}>
                  <Link 
                    to={`/guide/${guide.id}`}
                    className="group flex gap-3 sm:gap-4 bg-dark-card rounded-card p-3 sm:p-4 card-hover"
                  >
                    <div className="relative w-28 sm:w-36 md:w-40 h-20 sm:h-24 md:h-28 flex-shrink-0 rounded-lg overflow-hidden">
                      <img 
                        src={guide.cover} 
                        alt={guide.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {guide.hasVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors duration-300">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-brand/80 transition-all duration-300">
                            <Play className="w-3 h-3 sm:w-4 sm:h-4 text-white fill-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                          <span className="px-1.5 sm:px-2 py-0.5 bg-cyber/20 text-cyber text-[10px] sm:text-xs rounded">{guide.type}</span>
                          {guide.progress && (
                            <span className="text-[10px] sm:text-xs text-dark-muted">进度 {guide.progress}</span>
                          )}
                        </div>
                        <h3 className="text-xs sm:text-sm font-semibold text-dark-text line-clamp-2 group-hover:text-brand transition-colors duration-300">
                          {guide.title}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between mt-1.5 sm:mt-2">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <img src={guide.authorAvatar} alt={guide.author} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full ring-1 ring-dark-border" />
                          <span className="text-[10px] sm:text-xs text-dark-muted">{guide.author}</span>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-dark-muted">
                          <span className="flex items-center gap-0.5 sm:gap-1"><Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {guide.views}</span>
                          <span className="flex items-center gap-0.5 sm:gap-1"><ThumbsUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {guide.likes}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ========== 电竞赛事 + 赛程 ========== */}
        <Reveal>
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* 赛事直播 */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="section-title text-lg sm:text-h2">
                  <Radio className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                  电竞赛事
                </h2>
              </div>

              <div className="bg-dark-card rounded-card overflow-hidden">
                {esportsMatches.map((match, i) => (
                  <Reveal key={match.id} delay={i * 0.15}>
                    <div className="p-3 sm:p-4 border-b border-dark-border last:border-0">
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-1.5 sm:px-2 py-0.5 bg-dark-border text-[10px] sm:text-xs rounded text-dark-muted">{match.league}</span>
                          {match.status === 'live' && (
                            <span className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-red-500 font-medium">
                              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-red-500"></span>
                              </span>
                              LIVE
                            </span>
                          )}
                          {match.status === 'upcoming' && (
                            <span className="text-[10px] sm:text-xs text-dark-muted">{match.time}</span>
                          )}
                        </div>
                        {match.viewers && (
                          <span className="text-[10px] sm:text-xs text-dark-muted flex items-center gap-1">
                            <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {match.viewers}
                          </span>
                        )}
                      </div>

                      <div className="relative rounded-lg overflow-hidden mb-2 sm:mb-3 group">
                        <img src={match.poster} alt={match.title} className="w-full h-36 sm:h-48 md:h-56 object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/30 to-transparent" />
                        <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between">
                          <div className="text-center">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-dark-card/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg md:text-xl mb-1 ring-1 ring-dark-border group-hover:ring-brand/50 transition-all">
                              {match.team1.logo}
                            </div>
                            <span className="text-xs sm:text-sm text-dark-text font-medium">{match.team1.name}</span>
                          </div>
                          <div className="text-center px-2 sm:px-4">
                            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-mono drop-shadow-lg">
                              {match.team1.score} - {match.team2.score}
                            </div>
                            <span className="text-[10px] sm:text-xs text-dark-muted">{match.title}</span>
                          </div>
                          <div className="text-center">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-dark-card/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg md:text-xl mb-1 ring-1 ring-dark-border group-hover:ring-brand/50 transition-all">
                              {match.team2.logo}
                            </div>
                            <span className="text-xs sm:text-sm text-dark-text font-medium">{match.team2.name}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 btn-primary py-1.5 sm:py-2 text-xs sm:text-sm">
                          <span className="flex items-center justify-center gap-1.5 sm:gap-2">
                            {match.status === 'live' ? (
                              <><Radio className="w-3 h-3 sm:w-4 sm:h-4" /> 观看直播</>
                            ) : (
                              <><Calendar className="w-3 h-3 sm:w-4 sm:h-4" /> 预约提醒</>
                            )}
                          </span>
                        </button>
                        <button className="flex-1 btn-secondary py-1.5 sm:py-2 text-xs sm:text-sm hover:bg-dark-border transition-colors">
                          查看数据
                        </button>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* 赛程表 + 排行榜 + 话题 */}
            <div className="space-y-4 sm:space-y-6">
              {/* 赛程 */}
              <Reveal delay={0.1}>
                <div className="bg-dark-card rounded-card p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-cyber" />
                    <h3 className="text-xs sm:text-sm font-semibold text-dark-text">赛程表</h3>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    {scheduleItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 rounded-lg hover:bg-dark-border/50 transition-all duration-200 cursor-pointer group">
                        <span className="text-[10px] sm:text-xs text-dark-muted w-10 sm:w-12 flex-shrink-0 font-mono">{item.time}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm text-dark-text font-medium truncate group-hover:text-brand transition-colors">{item.match}</p>
                          <p className="text-[10px] sm:text-xs text-dark-muted">{item.league}</p>
                        </div>
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-dark-muted opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* 战队排行 */}
              <Reveal delay={0.2}>
                <div className="bg-dark-card rounded-card p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-energy" />
                    <h3 className="text-xs sm:text-sm font-semibold text-dark-text">热门战队</h3>
                  </div>
                  <div className="space-y-0.5 sm:space-y-1">
                    {teamRankings.map((team, i) => (
                      <div key={team.rank} className="flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-lg hover:bg-dark-border/50 transition-all duration-200 cursor-pointer group">
                        <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded text-[10px] sm:text-xs font-bold flex items-center justify-center transition-all ${
                          team.rank <= 3 ? 'bg-brand/20 text-brand' : 'bg-dark-border text-dark-muted'
                        }`}>
                          {team.rank}
                        </span>
                        <span className="text-xs sm:text-sm text-dark-text font-medium flex-1 group-hover:text-brand transition-colors">{team.name}</span>
                        <span className="text-[10px] sm:text-xs text-dark-muted font-mono">{team.points}</span>
                        {team.change === 'up' && <ArrowUp className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-500" />}
                        {team.change === 'down' && <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-500" />}
                        {team.change === 'same' && <Minus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-dark-muted" />}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* 热门话题 */}
              <Reveal delay={0.3}>
                <div className="bg-dark-card rounded-card p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-energy" />
                    <h3 className="text-xs sm:text-sm font-semibold text-dark-text">热门话题</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {hotTopics.map((topic, i) => (
                      <Link 
                        key={i} 
                        to="/search"
                        className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-dark-border rounded-full text-[10px] sm:text-xs text-dark-muted hover:text-brand hover:bg-brand/10 hover:scale-105 transition-all duration-200"
                      >
                        {topic}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </Reveal>

        {/* ========== 社区热帖 ========== */}
        <Reveal>
          <section>
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="section-title text-lg sm:text-h2">
                <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-cyber" />
                社区热帖
              </h2>
              <Link to="/community" className="text-xs sm:text-sm text-dark-muted hover:text-brand flex items-center gap-1 transition-colors group">
                进入社区 <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="bg-dark-card rounded-card divide-y divide-dark-border">
              {communityPosts.map((post, i) => (
                <Reveal key={post.id} delay={i * 0.08}>
                  <Link 
                    to="/community"
                    className="flex items-start gap-2 sm:gap-4 p-3 sm:p-4 hover:bg-dark-border/30 transition-all duration-200 group"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {post.isHot && (
                        <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 bg-red-500/20 text-red-500 text-[10px] sm:text-xs rounded animate-pulse-live">
                          <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> 热
                        </span>
                      )}
                      {post.isPinned && (
                        <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 bg-energy/20 text-energy text-[10px] sm:text-xs rounded">
                          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-energy" /> 精
                        </span>
                      )}
                      {!post.isHot && !post.isPinned && (
                        <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 bg-cyber/20 text-cyber text-[10px] sm:text-xs rounded">
                          新
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs sm:text-sm font-medium text-dark-text group-hover:text-brand transition-colors duration-200 truncate">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-1.5 flex-wrap">
                        <span className="text-[10px] sm:text-xs text-dark-muted flex items-center gap-0.5 sm:gap-1">
                          <User className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {post.author}
                        </span>
                        <span className="text-[10px] sm:text-xs text-dark-muted flex items-center gap-0.5 sm:gap-1">
                          <MessageCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {post.replies.toLocaleString()}回复
                        </span>
                        <span className="text-[10px] sm:text-xs text-dark-muted">{post.time}</span>
                      </div>
                    </div>
                    <div className="hidden sm:flex gap-2 flex-shrink-0">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 bg-dark-border text-xs text-dark-muted rounded hover:bg-brand/20 hover:text-brand transition-colors cursor-pointer">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-dark-muted opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 flex-shrink-0 mt-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  )
}

// 内联图标组件
function BookOpenIcon() {
  return (
    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  )
}

export default Home
