import { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { 
  ChevronRight, ChevronLeft, ThumbsUp, ThumbsDown, Star, Share2, 
  Clock, Eye, User, CheckCircle, Play, MessageCircle, Bookmark,
  ChevronUp, ChevronDown, X, MapPin, Sword, Shield
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { guideInfo, guideToc, guideSteps, relatedGuides } from '../data/guideDetailData'

function GuideDetail() {
  const { id } = useParams()
  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)
  const [collected, setCollected] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [activeToc, setActiveToc] = useState('')
  const [showToc, setShowToc] = useState(true)
  const [lightboxImage, setLightboxImage] = useState(null)
  const contentRef = useRef(null)

  // 目录高亮
  useEffect(() => {
    const headings = contentRef.current?.querySelectorAll('[data-heading]')
    if (!headings) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveToc(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -60% 0px' }
    )

    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  // 渲染攻略内容块
  const renderContentBlock = (block, index) => {
    switch (block.type) {
      case 'heading':
        return (
          <h3
            key={index}
            data-heading
            id={`section-${index}`}
            className="text-xl font-bold text-dark-text mt-8 mb-4 scroll-mt-24 flex items-center gap-2"
          >
            <MapPin className="w-5 h-5 text-brand" />
            {block.text}
          </h3>
        )
      case 'paragraph':
        return (
          <p key={index} className="text-body text-dark-text leading-relaxed mb-4">
            {block.text}
          </p>
        )
      case 'image':
        return (
          <figure key={index} className="my-6">
            <div
              className="relative rounded-card overflow-hidden cursor-zoom-in group"
              onClick={() => setLightboxImage(block.src)}
            >
              <img
                src={block.src}
                alt={block.caption}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 text-white text-sm bg-black/50 px-3 py-1 rounded-full transition-opacity">
                  点击放大
                </span>
              </div>
            </div>
            <figcaption className="text-center text-xs text-dark-muted mt-2">
              {block.caption}
            </figcaption>
          </figure>
        )
      case 'video':
        return (
          <figure key={index} className="my-6">
            <div className="relative rounded-card overflow-hidden group cursor-pointer">
              <img
                src={block.src}
                alt={block.caption}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-brand/80 transition-all">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
              </div>
              <span className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 text-white text-xs rounded">
                {block.duration}
              </span>
            </div>
            <figcaption className="text-center text-xs text-dark-muted mt-2">
              {block.caption}
            </figcaption>
          </figure>
        )
      case 'list':
        return (
          <div key={index} className="my-4">
            {block.title && <p className="text-sm font-medium text-dark-text mb-2">{block.title}</p>}
            <ul className="space-y-2 pl-1">
              {block.items.map((item, i) => (
                <li key={i} className="text-sm text-dark-text leading-relaxed flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )
      case 'tip':
        return (
          <div key={index} className="my-4 p-4 bg-cyber/10 border border-cyber/30 rounded-card">
            <p className="text-sm text-cyber leading-relaxed">{block.text}</p>
          </div>
        )
      case 'equipment':
        return (
          <div key={index} className="my-4">
            <p className="text-sm font-medium text-dark-text mb-3 flex items-center gap-2">
              <Sword className="w-4 h-4 text-energy" />
              {block.title}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {block.items.map((item, i) => (
                <div key={i} className="bg-dark-bg/50 rounded-lg p-3 border border-dark-border hover:border-brand/50 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-3.5 h-3.5 text-brand" />
                    <span className="text-sm font-medium text-dark-text">{item.name}</span>
                  </div>
                  <span className="text-xs text-dark-muted">{item.type}</span>
                  <p className="text-xs text-dark-muted mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  // 步骤导航
  const totalSteps = guideSteps.reduce((acc, chapter) => acc + chapter.content.filter(b => b.type === 'heading').length, 0)

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      // 滚动到对应位置
      const headings = contentRef.current?.querySelectorAll('[data-heading]')
      if (headings && headings[currentStep - 2]) {
        headings[currentStep - 2].scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const goToNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
      const headings = contentRef.current?.querySelectorAll('[data-heading]')
      if (headings && headings[currentStep]) {
        headings[currentStep].scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 面包屑 */}
        <nav className="flex items-center gap-2 text-sm text-dark-muted mb-6">
          <Link to="/" className="hover:text-brand transition-colors">首页</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/game/wukong" className="hover:text-brand transition-colors">攻略</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/game/wukong" className="hover:text-brand transition-colors">{guideInfo.game}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-dark-text">全收集攻略</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 主内容区 */}
          <div className="lg:col-span-8">
            <Reveal>
              {/* 标签 */}
              <div className="flex gap-2 mb-4">
                {guideInfo.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      tag.color === 'purple' ? 'bg-brand/20 text-brand border border-brand/30' :
                      tag.color === 'cyber' ? 'bg-cyber/20 text-cyber border border-cyber/30' :
                      'bg-green-500/20 text-green-400 border border-green-500/30'
                    }`}
                  >
                    {tag.name === '已验证' && <CheckCircle className="w-3 h-3 inline mr-1" />}
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* 标题 */}
              <h1 className="text-2xl sm:text-3xl font-bold text-dark-text leading-tight mb-4">
                {guideInfo.title}
              </h1>

              {/* 作者信息 */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-dark-border">
                <div className="flex items-center gap-3">
                  <img
                    src={guideInfo.author.avatar}
                    alt={guideInfo.author.name}
                    className="w-10 h-10 rounded-full ring-2 ring-brand/30"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-dark-text">{guideInfo.author.name}</span>
                      {guideInfo.author.verified && (
                        <span className="text-brand text-xs">✓</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-dark-muted mt-0.5">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {guideInfo.updateTime}更新</span>
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {guideInfo.readCount}阅读</span>
                    </div>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-brand/10 text-brand text-sm rounded-full border border-brand/30 hover:bg-brand hover:text-white transition-all">
                  关注作者
                </button>
              </div>
            </Reveal>

            {/* 攻略头图 */}
            <Reveal>
              <div className="relative rounded-card overflow-hidden mb-8">
                <img
                  src={guideInfo.cover}
                  alt={guideInfo.title}
                  className="w-full h-56 sm:h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-sm text-white/80">{guideInfo.game}</span>
                  <span className="px-3 py-1 bg-brand/80 backdrop-blur-sm text-white text-xs rounded-full">
                    步骤 {currentStep}/{totalSteps}
                  </span>
                </div>
              </div>
            </Reveal>

            {/* 攻略正文 */}
            <div ref={contentRef}>
              {guideSteps.map((chapter, chapterIndex) => (
                <Reveal key={chapter.id} delay={chapterIndex * 0.1}>
                  <div className="mb-10">
                    <h2 
                      id={chapter.id}
                      data-heading
                      className="text-2xl font-bold text-brand mb-6 scroll-mt-24 flex items-center gap-2"
                    >
                      <span className="w-8 h-8 rounded-lg bg-brand/20 text-brand flex items-center justify-center text-sm">
                        {chapterIndex + 1}
                      </span>
                      {chapter.title}
                    </h2>
                    <div className="pl-4 border-l-2 border-brand/30">
                      {chapter.content.map((block, blockIndex) => renderContentBlock(block, `${chapterIndex}-${blockIndex}`))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 互动按钮 */}
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 mt-10 pt-8 border-t border-dark-border">
                <button
                  onClick={() => { setLiked(!liked); if (disliked) setDisliked(false) }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    liked
                      ? 'bg-brand text-white shadow-lg shadow-brand/30'
                      : 'bg-dark-card border border-dark-border text-dark-muted hover:text-brand hover:border-brand'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-white' : ''}`} />
                  有用 {liked ? guideInfo.likeCount + 1 : guideInfo.likeCount}
                </button>

                <button
                  onClick={() => { setDisliked(!disliked); if (liked) setLiked(false) }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    disliked
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-dark-card border border-dark-border text-dark-muted hover:text-red-500 hover:border-red-500'
                  }`}
                >
                  <ThumbsDown className={`w-4 h-4 ${disliked ? 'fill-red-400' : ''}`} />
                  无用
                </button>

                <button
                  onClick={() => setCollected(!collected)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    collected
                      ? 'bg-energy/20 text-energy border border-energy/30'
                      : 'bg-dark-card border border-dark-border text-dark-muted hover:text-energy hover:border-energy'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${collected ? 'fill-energy' : ''}`} />
                  {collected ? '已收藏' : '收藏'}
                </button>

                <button className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-dark-card border border-dark-border text-dark-muted hover:text-cyber hover:border-cyber transition-all ml-auto">
                  <Share2 className="w-4 h-4" /> 分享
                </button>
              </div>
            </Reveal>

            {/* 相关攻略 */}
            <Reveal>
              <div className="mt-12">
                <h3 className="text-h3 font-bold text-dark-text mb-6">相关攻略</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.id}
                      to={`/guide/${guide.id}`}
                      className="group block bg-dark-card rounded-card overflow-hidden card-hover"
                    >
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={guide.cover}
                          alt={guide.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-3">
                        <h4 className="text-sm font-medium text-dark-text line-clamp-2 group-hover:text-brand transition-colors">
                          {guide.title}
                        </h4>
                        <div className="flex items-center justify-between mt-2 text-xs text-dark-muted">
                          <span>{guide.author}</span>
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {guide.views}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* 右侧目录 */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-4">
              {/* 目录卡片 */}
              <Reveal delay={0.1}>
                <div className="bg-dark-card rounded-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-dark-text">攻略目录</h4>
                    <button 
                      onClick={() => setShowToc(!showToc)}
                      className="text-dark-muted hover:text-brand transition-colors"
                    >
                      {showToc ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {showToc && (
                    <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                      {guideToc.map((chapter) => (
                        <div key={chapter.id}>
                          <button
                            onClick={() => scrollToSection(chapter.id)}
                            className={`block w-full text-left text-sm font-medium py-2 px-2 rounded transition-all ${
                              activeToc === chapter.id
                                ? 'text-brand bg-brand/10'
                                : 'text-dark-text hover:bg-dark-border/50'
                            }`}
                          >
                            {chapter.title}
                          </button>
                          <div className="pl-4 space-y-0.5">
                            {chapter.children.map((child) => (
                              <button
                                key={child.id}
                                onClick={() => scrollToSection(`section-${guideSteps.findIndex(s => s.id === chapter.id)}-${chapter.children.indexOf(child)}`)}
                                className={`block w-full text-left text-xs py-1.5 px-2 rounded transition-all ${
                                  activeToc === child.id
                                    ? 'text-brand bg-brand/5'
                                    : 'text-dark-muted hover:text-dark-text hover:bg-dark-border/30'
                                }`}
                              >
                                {child.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </nav>
                  )}

                  {/* 进度 */}
                  <div className="mt-4 pt-4 border-t border-dark-border">
                    <div className="flex items-center justify-between text-xs text-dark-muted mb-2">
                      <span>阅读进度</span>
                      <span>{Math.round((currentStep / totalSteps) * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-brand rounded-full transition-all duration-300"
                        style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* 快捷操作 */}
                  <div className="mt-4 pt-4 border-t border-dark-border space-y-2">
                    <button 
                      onClick={() => setCollected(!collected)}
                      className={`w-full py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                        collected 
                          ? 'bg-energy/20 text-energy border border-energy/30' 
                          : 'bg-dark-border text-dark-text hover:bg-brand hover:text-white'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${collected ? 'fill-energy' : ''}`} />
                      {collected ? '已收藏攻略' : '收藏攻略'}
                    </button>
                    <button className="w-full py-2 rounded-lg text-sm font-medium bg-dark-border text-dark-text hover:bg-cyber hover:text-white transition-all flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" /> 分享攻略
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* 底部步骤导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark-card/95 backdrop-blur-md border-t border-dark-border z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={goToPrevStep}
              disabled={currentStep <= 1}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-dark-muted hover:text-dark-text hover:bg-dark-border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" /> 上一步
            </button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-dark-muted">步骤</span>
              <span className="text-sm font-bold text-brand font-mono">{currentStep}</span>
              <span className="text-sm text-dark-muted">/</span>
              <span className="text-sm text-dark-muted font-mono">{totalSteps}</span>
            </div>

            <button
              onClick={goToNextStep}
              disabled={currentStep >= totalSteps}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-dark-muted hover:text-dark-text hover:bg-dark-border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              下一步 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 图片灯箱 */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage}
            alt="放大查看"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}

export default GuideDetail
