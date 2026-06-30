import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  Gamepad2, Search, Bell, User, Menu, X, 
  Newspaper, BookOpen, MessageSquare, Compass, Home,
  Plus
} from 'lucide-react'

function Layout() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    setMobileMenuOpen(false)
  }, [location])

  const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/news/1', label: '资讯', icon: Newspaper },
    { path: '/game/wukong', label: '攻略', icon: BookOpen },
    { path: '/community', label: '社区', icon: MessageSquare },
    { path: '/search', label: '发现', icon: Compass },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  // 底部Tab导航项（移动端专用）
  const bottomNavItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/news/1', label: '资讯', icon: Newspaper },
    { path: '/community', label: '发布', icon: Plus, isCenter: true },
    { path: '/community', label: '社区', icon: MessageSquare },
    { path: '/profile', label: '我的', icon: User },
  ]

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-dark-bg/95 backdrop-blur-md border-b border-dark-border shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-brand rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-brand/30 transition-shadow">
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-gradient hidden sm:block">GameHub</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'text-brand bg-brand/10'
                      : 'text-dark-muted hover:text-dark-text hover:bg-dark-card'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-lg text-dark-muted hover:text-dark-text hover:bg-dark-card transition-colors"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Notifications - hidden on smallest screens */}
              <button className="hidden sm:flex p-2 rounded-lg text-dark-muted hover:text-dark-text hover:bg-dark-card transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-energy rounded-full"></span>
              </button>

              {/* User Avatar */}
              <Link 
                to="/profile"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-brand to-cyber flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-brand/50 transition-all"
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </Link>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-dark-muted hover:text-dark-text hover:bg-dark-card transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-dark-border bg-dark-bg/95 backdrop-blur-md px-4 py-3">
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-muted" />
                <input
                  type="text"
                  placeholder="搜索游戏、攻略、资讯..."
                  className="w-full pl-10 pr-4 py-2.5 bg-dark-card border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:border-brand transition-colors text-sm"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-dark-border bg-dark-bg/95 backdrop-blur-md">
            <nav className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(item.path)
                      ? 'text-brand bg-brand/10'
                      : 'text-dark-muted hover:text-dark-text hover:bg-dark-card'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-14 sm:pt-16 pb-16 md:pb-0">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-card/95 backdrop-blur-md border-t border-dark-border z-50 safe-bottom">
        <div className="flex items-center justify-around h-14">
          {bottomNavItems.map((item) => (
            item.isCenter ? (
              <Link
                key={item.label}
                to={item.path}
                className="relative -top-3"
              >
                <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center shadow-lg shadow-brand/30 active:scale-95 transition-transform">
                  <Plus className="w-6 h-6 text-white" />
                </div>
              </Link>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-0.5 py-1 px-3 transition-colors ${
                  isActive(item.path)
                    ? 'text-brand'
                    : 'text-dark-muted'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px]">{item.label}</span>
              </Link>
            )
          ))}
        </div>
      </nav>

      {/* Footer - hidden on mobile */}
      <footer className="hidden md:block bg-dark-card border-t border-dark-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                  <Gamepad2 className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-gradient">GameHub</span>
              </div>
              <p className="text-sm text-dark-muted leading-relaxed">
                懂玩家的游戏百科全书<br />
                覆盖全平台，从入门到精通
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-dark-text mb-4">关于我们</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">关于GameHub</a></li>
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">加入我们</a></li>
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">联系方式</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-dark-text mb-4">商务合作</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">广告投放</a></li>
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">内容合作</a></li>
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">品牌联动</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-dark-text mb-4">法律信息</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">用户协议</a></li>
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">隐私政策</a></li>
                <li><a href="#" className="text-sm text-dark-muted hover:text-brand transition-colors">社区规范</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-dark-border mt-8 pt-8 text-center">
            <p className="text-xs text-dark-muted">
              © 2026 GameHub. All rights reserved. 懂玩家的游戏百科全书
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
