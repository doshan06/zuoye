import { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { 
  ChevronRight, ThumbsUp, Star, MessageCircle, Share2, Flag,
  Clock, Eye, User, Send, X
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { newsArticle, relatedNews, comments } from '../data/newsDetailData'

function NewsDetail() {
  const { id } = useParams()
  const [liked, setLiked] = useState(false)
  const [collected, setCollected] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [showSharePanel, setShowSharePanel] = useState(false)
  const [readingProgress, setReadingProgress] = useState(0)
  const [activeToc, setActiveToc] = useState('')
  const [lightboxImage, setLightboxImage] = useState(null)
  const [showTocMobile, setShowTocMobile] = useState(false)
  const contentRef = useRef(null)

  // 阅读进度条
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min((scrollTop / docHeight) * 100, 100)
      setReadingProgress(progress)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
      { rootMargin: '-100px 0px -60% 0px' }
    )

    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [])

  const tocItems = newsArticle.content
    .filter((block) => block.type === 'heading')
    .map((block, index) => ({
      id: `heading-${index}`,
      text: block.text,
      level: block.level
    }))

  const scrollToHeading = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
      setShowTocMobile(false)
    }
  }

  const renderContent = (block, index) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={index} className="text-sm sm:text-body text-dark-text leading-relaxed mb-4 sm:mb-5">
            {block.text}
          </p>
        )
      case 'heading':
        return (
          <h2
            key={index}
            id={`heading-${index}`}
            data-heading
            className="text-lg sm:text-h2 font-bold text-dark-text mt-8 sm:mt-10 mb-4 sm:mb-5 scroll-mt-24"
          >
            {block.text}
          </h2>
        )
      case 'image':
        return (
          <figure key={index} className="my-6 sm:my-8">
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
            <figcaption className="text-center text-[10px] sm:text-xs text-dark-muted mt-2">
              {block.caption}
            </figcaption>
          </figure>
        )
      case 'list':
        return (
          <ul key={index} className="my-4 sm:my-5 space-y-1.5 sm:space-y-2 pl-4 sm:pl-5">
            {block.items.map((item, i) => (
              <li key={i} className="text-sm sm:text-body text-dark-text leading-relaxed flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        )
      case 'quote':
        return (
          <blockquote key={index} className="my-6 sm:my-8 pl-4 sm:pl-5 border-l-4 border-brand bg-brand/5 rounded-r-lg py-3 sm:py-4 pr-3 sm:pr-4">
            <p className="text-sm sm:text-body text-dark-text italic leading-relaxed">
              {block.text}
            </p>
            <cite className="text-xs sm:text-sm text-dark-muted mt-2 block not-italic">
              {block.author}
            </cite>
          </blockquote>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen">
      {/* 阅读进度条 */}
      <div className="fixed top-14 sm:top-16 left-0 right-0 h-1 bg-dark-border/30 z-40">
        <div
          className="h-full bg-brand transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* 面包屑 */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-dark-muted mb-4 sm:mb-6 overflow-x-auto scrollbar-hide">
          <Link to="/" className="hover:text-brand transition-colors flex-shrink-0">首页</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
          <Link to="/news/1" className="hover:text-brand transition-colors flex-shrink-0">资讯</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
          <span className="text-dark-text flex-shrink-0">行业新闻</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* 主内容区 */}
          <div className="lg:col-span-8">
            <Reveal>
              {/* 标签 */}
              <div className="flex gap-2 mb-3 sm:mb-4">
                {newsArticle.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full ${
                      tag.color === 'brand'
                        ? 'bg-brand/20 text-brand border border-brand/30'
                        : 'bg-dark-border text-dark-muted'
                    }`}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* 标题 */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-dark-text leading-tight mb-3 sm:mb-4">
                {newsArticle.title}
              </h1>

              {/* 作者信息 */}
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-dark-border">
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  <img
                    src={newsArticle.author.avatar}
                    alt={newsArticle.author.name}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full ring-2 ring-brand/30 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="text-xs sm:text-sm font-medium text-dark-text truncate">
                        {newsArticle.author.name}
                      </span>
                      {newsArticle.author.verified && (
                        <span className="px-1 sm:px-1.5 py-0.5 bg-brand/20 text-brand text-[8px] sm:text-[10px] rounded flex-shrink-0">
                          ✓ 认证
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-dark-muted mt-0.5">
                      <span className="flex items-center gap-0.5 sm:gap-1"><Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {newsArticle.publishTime}</span>
                      <span className="flex items-center gap-0.5 sm:gap-1"><Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {newsArticle.readCount}阅读</span>
                    </div>
                  </div>
                </div>
                <button className="px-3 sm:px-4 py-1.5 bg-brand/10 text-brand text-xs sm:text-sm rounded-full border border-brand/30 hover:bg-brand hover:text-white transition-all flex-shrink-0">
                  关注
                </button>
              </div>
            </Reveal>

            {/* 头图 */}
            <Reveal>
              <div className="relative rounded-card overflow-hidden mb-6 sm:mb-8">
                <img
                  src={newsArticle.coverImage}
                  alt={newsArticle.title}
                  className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/40 to-transparent" />
              </div>
            </Reveal>

            {/* 正文 */}
            <div ref={contentRef} className="prose prose-invert max-w-none">
              {newsArticle.content.map((block, index) => renderContent(block, index))}
            </div>

            {/* 互动按钮 */}
            <Reveal>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-dark-border">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    liked
                      ? 'bg-brand text-white shadow-lg shadow-brand/30'
                      : 'bg-dark-card border border-dark-border text-dark-muted hover:text-brand hover:border-brand'
                  }`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${liked ? 'fill-white' : ''}`} />
                  {liked ? newsArticle.likeCount + 1 : newsArticle.likeCount}
                </button>

                <button
                  onClick={() => setCollected(!collected)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    collected
                      ? 'bg-energy/20 text-energy border border-energy/30'
                      : 'bg-dark-card border border-dark-border text-dark-muted hover:text-energy hover:border-energy'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${collected ? 'fill-energy' : ''}`} />
                  {collected ? '已收藏' : '收藏'}
                </button>

                <button
                  onClick={() => setShowSharePanel(!showSharePanel)}
                  className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium bg-dark-card border border-dark-border text-dark-muted hover:text-cyber hover:border-cyber transition-all"
                >
                  <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  分享
                </button>

                <button className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium bg-dark-card border border-dark-border text-dark-muted hover:text-red-500 hover:border-red-500 transition-all ml-auto">
                  <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">举报</span>
                </button>
              </div>

              {/* 分享面板 */}
              {showSharePanel && (
                <div className="mt-4 p-3 sm:p-4 bg-dark-card rounded-card border border-dark-border animate-fade-in">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-xs sm:text-sm font-medium text-dark-text">分享到</span>
                    <button onClick={() => setShowSharePanel(false)}>
                      <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-dark-muted hover:text-dark-text" />
                    </button>
                  </div>
                  <div className="flex gap-2 sm:gap-3">
                    {['微信', '微博', 'QQ', '复制链接'].map((platform) => (
                      <button
                        key={platform}
                        className="flex-1 py-2 text-[10px] sm:text-xs text-dark-muted bg-dark-border rounded-lg hover:bg-brand hover:text-white transition-all"
                        onClick={() => {
                          if (platform === '复制链接') {
                            navigator.clipboard?.writeText(window.location.href)
                          }
                          setShowSharePanel(false)
                        }}
                      >
                        {platform}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Reveal>

            {/* 相关推荐 */}
            <Reveal>
              <div className="mt-8 sm:mt-12">
                <h3 className="text-base sm:text-h3 font-bold text-dark-text mb-4 sm:mb-6">相关推荐</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {relatedNews.map((news) => (
                    <Link
                      key={news.id}
                      to={`/news/${news.id}`}
                      className="group flex gap-3 bg-dark-card rounded-card p-3 card-hover"
                    >
                      <div className="w-20 sm:w-24 h-14 sm:h-16 flex-shrink-0 rounded-lg overflow-hidden">
                        <img
                          src={news.cover}
                          alt={news.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-medium text-dark-text line-clamp-2 group-hover:text-brand transition-colors">
                          {news.title}
                        </h4>
                        <span className="text-[10px] sm:text-xs text-dark-muted mt-1 flex items-center gap-1">
                          <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {news.views}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 评论区 */}
            <Reveal>
              <div className="mt-8 sm:mt-12">
                <div className="flex items-center gap-2 mb-4 sm:mb-6">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyber" />
                  <h3 className="text-base sm:text-h3 font-bold text-dark-text">
                    评论区 ({newsArticle.commentCount})
                  </h3>
                </div>

                {/* 评论输入 */}
                <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-brand to-cyber flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="relative">
                      <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="写下你的评论..."
                        rows={3}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark-card border border-dark-border rounded-card text-xs sm:text-sm text-dark-text placeholder-dark-muted resize-none focus:outline-none focus:border-brand transition-colors"
                      />
                      <button className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 px-3 sm:px-4 py-1 sm:py-1.5 bg-brand text-white text-[10px] sm:text-xs rounded-lg hover:bg-brand-dark transition-colors flex items-center gap-1">
                        <Send className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> 发送
                      </button>
                    </div>
                  </div>
                </div>

                {/* 评论列表 */}
                <div className="space-y-4 sm:space-y-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-2 sm:gap-3">
                      <img
                        src={comment.avatar}
                        alt={comment.author}
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full ring-1 ring-dark-border flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                          <span className="text-xs sm:text-sm font-medium text-dark-text">
                            {comment.author}
                          </span>
                          <span className="text-[10px] sm:text-xs text-dark-muted">{comment.time}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-dark-text leading-relaxed mb-1.5 sm:mb-2">
                          {comment.content}
                        </p>
                        <div className="flex items-center gap-3 sm:gap-4">
                          <button className="flex items-center gap-1 text-[10px] sm:text-xs text-dark-muted hover:text-brand transition-colors">
                            <ThumbsUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {comment.likes}
                          </button>
                          <button className="text-[10px] sm:text-xs text-dark-muted hover:text-brand transition-colors">
                            回复
                          </button>
                          <button className="text-[10px] sm:text-xs text-dark-muted hover:text-red-500 transition-colors">
                            举报
                          </button>
                        </div>

                        {/* 回复列表 */}
                        {comment.replies.length > 0 && (
                          <div className="mt-2 sm:mt-3 pl-3 sm:pl-4 border-l-2 border-dark-border space-y-2 sm:space-y-3">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex gap-1.5 sm:gap-2">
                                <img
                                  src={reply.avatar}
                                  alt={reply.author}
                                  className="w-5 h-5 sm:w-7 sm:h-7 rounded-full ring-1 ring-dark-border flex-shrink-0"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5">
                                    <span className="text-[10px] sm:text-xs font-medium text-dark-text">
                                      {reply.author}
                                    </span>
                                    <span className="text-[10px] sm:text-xs text-dark-muted">{reply.time}</span>
                                  </div>
                                  <p className="text-[10px] sm:text-xs text-dark-text leading-relaxed mb-1">
                                    {reply.content}
                                  </p>
                                  <button className="flex items-center gap-1 text-[10px] sm:text-xs text-dark-muted hover:text-brand transition-colors">
                                    <ThumbsUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {reply.likes}
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* 右侧边栏 - 桌面端 */}
          <div className="hidden lg:block lg:col-span-4 space-y-6">
            {/* 作者信息卡片 */}
            <Reveal delay={0.1}>
              <div className="bg-dark-card rounded-card p-5 sticky top-24">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={newsArticle.author.avatar}
                    alt={newsArticle.author.name}
                    className="w-14 h-14 rounded-full ring-2 ring-brand/30"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-dark-text">
                        {newsArticle.author.name}
                      </span>
                      {newsArticle.author.verified && (
                        <span className="text-brand text-xs">✓</span>
                      )}
                    </div>
                    <p className="text-xs text-dark-muted">{newsArticle.author.followers} 粉丝</p>
                  </div>
                </div>
                <button className="w-full py-2 bg-brand text-white text-sm rounded-lg hover:bg-brand-dark transition-colors mb-2">
                  关注
                </button>
                <button className="w-full py-2 bg-dark-border text-dark-text text-sm rounded-lg hover:bg-dark-border/80 transition-colors">
                  私信
                </button>
              </div>
            </Reveal>

            {/* 目录导航 */}
            {tocItems.length > 0 && (
              <Reveal delay={0.2}>
                <div className="bg-dark-card rounded-card p-5 sticky top-72">
                  <h4 className="text-sm font-semibold text-dark-text mb-4">目录</h4>
                  <nav className="space-y-2">
                    {tocItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToHeading(item.id)}
                        className={`block w-full text-left text-sm transition-all duration-200 ${
                          activeToc === item.id
                            ? 'text-brand font-medium translate-x-1'
                            : 'text-dark-muted hover:text-dark-text hover:translate-x-1'
                        }`}
                        style={{ paddingLeft: `${(item.level - 2) * 12}px` }}
                      >
                        {item.text}
                      </button>
                    ))}
                  </nav>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      {/* 移动端浮动目录按钮 */}
      {tocItems.length > 0 && (
        <button
          onClick={() => setShowTocMobile(true)}
          className="lg:hidden fixed bottom-20 right-4 w-10 h-10 bg-brand rounded-full shadow-lg shadow-brand/30 flex items-center justify-center text-white z-30 active:scale-95 transition-transform"
        >
          <span className="text-xs font-bold">目录</span>
        </button>
      )}

      {/* 移动端目录弹窗 */}
      {showTocMobile && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setShowTocMobile(false)}>
          <div 
            className="absolute right-0 top-0 bottom-0 w-72 bg-dark-card border-l border-dark-border p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-dark-text">目录</h4>
              <button onClick={() => setShowTocMobile(false)}>
                <X className="w-5 h-5 text-dark-muted" />
              </button>
            </div>
            <nav className="space-y-2">
              {tocItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToHeading(item.id)}
                  className={`block w-full text-left text-sm py-2 px-2 rounded transition-all ${
                    activeToc === item.id
                      ? 'text-brand bg-brand/10 font-medium'
                      : 'text-dark-muted hover:text-dark-text hover:bg-dark-border/50'
                  }`}
                >
                  {item.text}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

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

export default NewsDetail
