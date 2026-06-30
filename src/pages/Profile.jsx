import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  User, Settings, BookOpen, Heart, Gamepad2, Bell,
  Star, Trophy, MessageSquare, Eye, ThumbsUp, Clock,
  ChevronRight, MapPin, Calendar, CheckCircle, Lock,
  Pencil, Trash2, Share2, Edit3
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { 
  userProfile, userStats, myGuides, myCollections,
  myGames, notifications, achievements
} from '../data/profileData'

function Profile() {
  const [activeTab, setActiveTab] = useState('overview')
  const [editMode, setEditMode] = useState(false)

  const tabs = [
    { id: 'overview', label: '概览', icon: User },
    { id: 'guides', label: '我的攻略', icon: BookOpen },
    { id: 'collections', label: '收藏', icon: Heart },
    { id: 'games', label: '游戏库', icon: Gamepad2 },
    { id: 'achievements', label: '成就', icon: Trophy },
    { id: 'notifications', label: '消息', icon: Bell },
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

  const statusColors = {
    '已发布': 'text-green-400',
    '审核中': 'text-energy',
    '草稿': 'text-dark-muted'
  }

  const notificationIcons = {
    like: { icon: ThumbsUp, color: 'text-brand' },
    comment: { icon: MessageSquare, color: 'text-cyber' },
    follow: { icon: User, color: 'text-energy' },
    system: { icon: Bell, color: 'text-dark-muted' }
  }

  return (
    <div className="min-h-screen">
      {/* 封面 Banner */}
      <div className="relative h-[200px] sm:h-[250px]">
        <img
          src={userProfile.banner}
          alt="个人主页封面"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 用户信息卡片 */}
        <div className="relative -mt-16 mb-8">
          <Reveal>
            <div className="bg-dark-card rounded-card p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6">
                {/* 头像 */}
                <div className="relative -mt-20 sm:-mt-24">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden ring-4 ring-dark-bg shadow-2xl">
                    <img src={userProfile.avatar} alt={userProfile.name} className="w-full h-full object-cover" />
                  </div>
                  {userProfile.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand rounded-full flex items-center justify-center ring-2 ring-dark-bg">
                      <CheckCircle className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </div>

                {/* 信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-2xl font-bold text-dark-text">{userProfile.name}</h1>
                    <span className="px-2 py-0.5 bg-brand/20 text-brand text-xs rounded-full border border-brand/30">
                      Lv.{userProfile.level}
                    </span>
                  </div>
                  <p className="text-sm text-dark-muted mb-3">{userProfile.bio}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-dark-muted">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {userProfile.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {userProfile.joinDate} 加入</span>
                  </div>
                </div>

                {/* 统计数据 */}
                <div className="flex gap-6 sm:gap-8 text-center">
                  <div>
                    <div className="text-xl font-bold text-dark-text">{userProfile.followers.toLocaleString()}</div>
                    <div className="text-xs text-dark-muted">粉丝</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-dark-text">{userProfile.following}</div>
                    <div className="text-xs text-dark-muted">关注</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-dark-text">{(userProfile.likes / 1000).toFixed(1)}k</div>
                    <div className="text-xs text-dark-muted">获赞</div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-2 flex-shrink-0">
                  <button 
                    onClick={() => setEditMode(!editMode)}
                    className="px-4 py-2 bg-brand text-white text-sm rounded-lg hover:bg-brand-dark transition-all flex items-center gap-2"
                  >
                    <Edit3 className="w-4 h-4" /> 编辑资料
                  </button>
                  <button className="px-4 py-2 bg-dark-border text-dark-text text-sm rounded-lg hover:bg-dark-card border border-dark-border transition-all">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 等级进度 */}
              <div className="mt-6 pt-4 border-t border-dark-border">
                <div className="flex items-center justify-between text-xs text-dark-muted mb-2">
                  <span>等级进度</span>
                  <span>{userProfile.exp} / {userProfile.expMax} EXP</span>
                </div>
                <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-brand to-cyber rounded-full transition-all duration-500"
                    style={{ width: `${(userProfile.exp / userProfile.expMax) * 100}%` }}
                  />
                </div>
              </div>

              {/* 徽章 */}
              <div className="flex flex-wrap gap-2 mt-4">
                {userProfile.badges.map((badge, i) => (
                  <span 
                    key={i} 
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                      badge.color === 'gold' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      badge.color === 'purple' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                      'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                    }`}
                  >
                    <Trophy className="w-3 h-3" />
                    {badge.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* 数据概览 */}
        <Reveal>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-8">
            {[
              { label: '帖子', value: userStats.posts, icon: MessageSquare },
              { label: '攻略', value: userStats.guides, icon: BookOpen },
              { label: '评论', value: userStats.comments, icon: MessageSquare },
              { label: '收藏', value: userStats.collections, icon: Heart },
              { label: '游戏库', value: userStats.gameLibrary, icon: Gamepad2 },
              { label: '游戏时长', value: userStats.playtime, icon: Clock },
            ].map((stat, i) => (
              <div key={i} className="bg-dark-card rounded-card p-4 text-center hover:bg-dark-border/30 transition-colors cursor-pointer">
                <stat.icon className="w-5 h-5 text-brand mx-auto mb-2" />
                <div className="text-lg font-bold text-dark-text">{stat.value}</div>
                <div className="text-xs text-dark-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Tab 导航 */}
        <div className="border-b border-dark-border mb-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-brand border-brand'
                    : 'text-dark-muted border-transparent hover:text-dark-text hover:border-dark-border'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.id === 'notifications' && (
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 概览内容 */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 最近攻略 */}
            <Reveal>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-dark-text">最近攻略</h3>
                  <button onClick={() => setActiveTab('guides')} className="text-xs text-dark-muted hover:text-brand transition-colors">
                    查看全部
                  </button>
                </div>
                <div className="space-y-3">
                  {myGuides.slice(0, 3).map((guide) => (
                    <Link key={guide.id} to={`/guide/${guide.id}`} className="flex gap-3 group">
                      <div className="w-16 h-10 rounded overflow-hidden flex-shrink-0">
                        <img src={guide.cover} alt={guide.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm text-dark-text truncate group-hover:text-brand transition-colors">{guide.title}</h4>
                        <div className="flex items-center gap-2 mt-1 text-xs text-dark-muted">
                          <span className={statusColors[guide.status]}>{guide.status}</span>
                          <span>{guide.updatedAt}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 最近收藏 */}
            <Reveal delay={0.1}>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-dark-text">最近收藏</h3>
                  <button onClick={() => setActiveTab('collections')} className="text-xs text-dark-muted hover:text-brand transition-colors">
                    查看全部
                  </button>
                </div>
                <div className="space-y-3">
                  {myCollections.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex gap-3 group cursor-pointer">
                      <div className="w-16 h-10 rounded overflow-hidden flex-shrink-0">
                        <img src={item.cover} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm text-dark-text truncate group-hover:text-brand transition-colors">{item.title}</h4>
                        <div className="flex items-center gap-2 mt-1 text-xs text-dark-muted">
                          <span className="px-1.5 py-0.5 bg-dark-border rounded text-[10px]">{item.type}</span>
                          <span>{item.savedAt}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 最近游玩 */}
            <Reveal delay={0.2}>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-dark-text">最近游玩</h3>
                  <button onClick={() => setActiveTab('games')} className="text-xs text-dark-muted hover:text-brand transition-colors">
                    查看全部
                  </button>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {myGames.slice(0, 4).map((game) => (
                    <Link key={game.id} to={`/game/${game.name}`} className="flex-shrink-0 group">
                      <div className="w-20 h-28 rounded-lg overflow-hidden mb-1">
                        <img src={game.cover} alt={game.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <p className="text-xs text-dark-text truncate w-20 group-hover:text-brand transition-colors">{game.name}</p>
                      <p className="text-[10px] text-dark-muted">{game.playtime}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 成就进度 */}
            <Reveal delay={0.3}>
              <div className="bg-dark-card rounded-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-dark-text">成就进度</h3>
                  <button onClick={() => setActiveTab('achievements')} className="text-xs text-dark-muted hover:text-brand transition-colors">
                    查看全部
                  </button>
                </div>
                <div className="space-y-3">
                  {achievements.slice(0, 4).map((ach) => (
                    <div key={ach.id} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        ach.unlocked ? 'bg-brand/20 text-brand' : 'bg-dark-border text-dark-muted'
                      }`}>
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${ach.unlocked ? 'text-dark-text' : 'text-dark-muted'}`}>{ach.name}</span>
                          <span className="text-xs text-dark-muted">{ach.progress}</span>
                        </div>
                        <div className="h-1.5 bg-dark-border rounded-full mt-1 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${ach.unlocked ? 'bg-brand' : 'bg-dark-muted'}`}
                            style={{ width: ach.unlocked ? '100%' : '60%' }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* 我的攻略 */}
        {activeTab === 'guides' && (
          <Reveal>
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-h3 font-bold text-dark-text">我的攻略 ({myGuides.length})</h3>
                <button className="btn-primary text-sm flex items-center gap-2">
                  <Pencil className="w-4 h-4" /> 写攻略
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myGuides.map((guide) => (
                  <div key={guide.id} className="bg-dark-card rounded-card overflow-hidden group">
                    <div className="relative aspect-video overflow-hidden">
                      <img src={guide.cover} alt={guide.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute top-2 right-2">
                        <span className={`px-2 py-0.5 text-xs rounded ${statusColors[guide.status]}`}>
                          {guide.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="text-sm font-semibold text-dark-text line-clamp-2 group-hover:text-brand transition-colors mb-2">
                        {guide.title}
                      </h4>
                      <span className="text-xs text-brand mb-2 block">{guide.game}</span>
                      <div className="flex items-center justify-between text-xs text-dark-muted">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {guide.views}</span>
                          <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {guide.likes}</span>
                        </div>
                        <span>{guide.updatedAt}</span>
                      </div>
                      <div className="flex gap-2 mt-3 pt-3 border-t border-dark-border">
                        <button className="flex-1 py-1.5 text-xs text-dark-muted bg-dark-border rounded hover:text-brand hover:bg-brand/10 transition-all flex items-center justify-center gap-1">
                          <Pencil className="w-3 h-3" /> 编辑
                        </button>
                        <button className="flex-1 py-1.5 text-xs text-dark-muted bg-dark-border rounded hover:text-red-500 hover:bg-red-500/10 transition-all flex items-center justify-center gap-1">
                          <Trash2 className="w-3 h-3" /> 删除
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 收藏 */}
        {activeTab === 'collections' && (
          <Reveal>
            <div>
              <h3 className="text-h3 font-bold text-dark-text mb-6">我的收藏 ({myCollections.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {myCollections.map((item) => (
                  <div key={item.id} className="bg-dark-card rounded-card overflow-hidden card-hover group cursor-pointer">
                    <div className="aspect-video overflow-hidden">
                      <img src={item.cover} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-4">
                      <span className="px-2 py-0.5 bg-dark-border text-[10px] text-dark-muted rounded">{item.type}</span>
                      <h4 className="text-sm font-medium text-dark-text mt-2 line-clamp-2 group-hover:text-brand transition-colors">
                        {item.title}
                      </h4>
                      <div className="flex items-center justify-between mt-2 text-xs text-dark-muted">
                        <span>{item.author}</span>
                        <span>{item.savedAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 游戏库 */}
        {activeTab === 'games' && (
          <Reveal>
            <div>
              <h3 className="text-h3 font-bold text-dark-text mb-6">游戏库 ({myGames.length})</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {myGames.map((game) => (
                  <Link key={game.id} to={`/game/${game.name}`} className="group block">
                    <div className="relative aspect-[3/4] rounded-card overflow-hidden mb-2">
                      <img src={game.cover} alt={game.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute top-2 right-2">
                        <span className={`px-1.5 py-0.5 ${platformColors[game.platform]} rounded text-[10px] text-white font-bold`}>
                          {platformLabels[game.platform]}
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-dark-bg/90 to-transparent">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                          game.status === '已通关' ? 'bg-green-500/20 text-green-400' :
                          game.status === '进行中' ? 'bg-brand/20 text-brand' :
                          'bg-cyber/20 text-cyber'
                        }`}>
                          {game.status}
                        </span>
                      </div>
                    </div>
                    <h4 className="text-sm font-medium text-dark-text truncate group-hover:text-brand transition-colors">{game.name}</h4>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="flex">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className={`w-3 h-3 ${i <= game.rating ? 'text-energy fill-energy' : 'text-dark-border'}`} />
                        ))}
                      </div>
                      <span className="text-[10px] text-dark-muted">{game.playtime}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 成就 */}
        {activeTab === 'achievements' && (
          <Reveal>
            <div>
              <h3 className="text-h3 font-bold text-dark-text mb-6">我的成就</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((ach) => (
                  <div 
                    key={ach.id} 
                    className={`bg-dark-card rounded-card p-5 transition-all ${
                      ach.unlocked ? 'ring-1 ring-brand/30' : 'opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        ach.unlocked ? 'bg-brand/20 text-brand' : 'bg-dark-border text-dark-muted'
                      }`}>
                        <Trophy className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-semibold ${ach.unlocked ? 'text-dark-text' : 'text-dark-muted'}`}>
                          {ach.name}
                        </h4>
                        <p className="text-xs text-dark-muted mt-0.5">{ach.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-dark-muted mb-1">
                      <span>进度</span>
                      <span>{ach.progress}</span>
                    </div>
                    <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${ach.unlocked ? 'bg-brand' : 'bg-dark-muted'}`}
                        style={{ width: ach.unlocked ? '100%' : '65%' }}
                      />
                    </div>
                    {ach.unlocked && (
                      <div className="mt-3 flex items-center gap-1 text-xs text-green-400">
                        <CheckCircle className="w-3 h-3" /> 已解锁
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 消息通知 */}
        {activeTab === 'notifications' && (
          <Reveal>
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-h3 font-bold text-dark-text">消息通知</h3>
                <button className="text-xs text-dark-muted hover:text-brand transition-colors">
                  全部标记为已读
                </button>
              </div>
              <div className="bg-dark-card rounded-card divide-y divide-dark-border">
                {notifications.map((notif) => {
                  const NotifIcon = notificationIcons[notif.type]?.icon || Bell
                  const iconColor = notificationIcons[notif.type]?.color || 'text-dark-muted'
                  return (
                    <div 
                      key={notif.id} 
                      className={`flex items-start gap-4 p-4 hover:bg-dark-border/30 transition-all cursor-pointer ${
                        !notif.read ? 'bg-brand/5' : ''
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full bg-dark-border flex items-center justify-center flex-shrink-0 ${iconColor}`}>
                        <NotifIcon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${!notif.read ? 'text-dark-text font-medium' : 'text-dark-muted'}`}>
                          {notif.content}
                        </p>
                        <span className="text-xs text-dark-muted mt-1">{notif.time}</span>
                      </div>
                      {!notif.read && (
                        <span className="w-2 h-2 bg-brand rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  )
}

export default Profile
