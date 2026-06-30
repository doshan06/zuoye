import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NewsDetail from './pages/NewsDetail'
import GameHub from './pages/GameHub'
import GuideDetail from './pages/GuideDetail'
import Community from './pages/Community'
import Search from './pages/Search'
import Profile from './pages/Profile'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="news/:id" element={<NewsDetail />} />
        <Route path="game/:slug" element={<GameHub />} />
        <Route path="guide/:id" element={<GuideDetail />} />
        <Route path="community" element={<Community />} />
        <Route path="search" element={<Search />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<div className="text-center py-20 text-dark-muted">404 - 页面不存在</div>} />
      </Route>
    </Routes>
  )
}

export default App
