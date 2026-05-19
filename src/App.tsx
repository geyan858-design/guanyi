/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BottomNav, TopBar } from './components/Layout';
import { assertSupabaseEnv } from './lib/supabaseClient';
import Home from './pages/Home';
import Discovery from './pages/Discovery';
import Messages from './pages/Messages';
import MedicineBox from './pages/MedicineBox';
import Practice from './pages/Practice';
import Meridian from './pages/Meridian';
import FormulaDetail from './pages/FormulaDetail';
import HerbEncyclopedia from './pages/HerbEncyclopedia';
import HerbCabinet from './pages/HerbCabinet';
import HerbCabinetManage from './pages/HerbCabinetManage';
import HerbCabinetNew from './pages/HerbCabinetNew';
import HerbDetail from './pages/HerbDetail';
import RecipeLibrary from './pages/RecipeLibrary';
import Profile from './pages/Profile';
import Login from './pages/Login';
import AuthResetPassword from './pages/AuthResetPassword';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname + location.search}
        initial={{ opacity: 1, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0.96, x: -6 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const AppContent: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    // 阶段 0：仅用于启动时校验环境变量是否配置完成
    assertSupabaseEnv();
  }, []);
  
  // 根据当前路由决定顶部标题
  const getTitle = (path: string) => {
    if (path === '/') return '观颐';
    if (path === '/discovery') return '探索';
    if (path === '/messages') return '消息中心';
    if (path === '/medicine-box') return '智能药箱';
    if (path === '/practice') return '养生实践';
    if (path === '/meridian') return '经络交互';
    if (path === '/formula') return '经典方剂';
    if (path === '/encyclopedia') return '本草百科';
    if (path.startsWith('/encyclopedia/cabinet/')) return '药柜分类';
    if (path === '/encyclopedia/manage') return '管理药柜';
    if (path === '/encyclopedia/cabinets/new') return '新建药柜';
    if (path === '/herb-detail') return '本草详情';
    if (path === '/recipes') return '膳食工坊';
    if (path === '/profile') return '个人中心';
    if (path === '/login') return '登录';
    if (path === '/auth/reset-password') return '重置密码';
    return '观颐';
  };

  return (
    <div className="min-h-screen bg-background parchment-texture">
      <TopBar
        title={getTitle(location.pathname)}
        showSearch={location.pathname !== '/login' && location.pathname !== '/auth/reset-password'}
        showSettings={location.pathname === '/profile'}
      />
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discovery" element={<Discovery />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/medicine-box" element={<MedicineBox />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/meridian" element={<Meridian />} />
          <Route path="/formula" element={<FormulaDetail />} />
          <Route path="/encyclopedia" element={<HerbEncyclopedia />} />
          <Route path="/encyclopedia/manage" element={<HerbCabinetManage />} />
          <Route path="/encyclopedia/cabinets/new" element={<HerbCabinetNew />} />
          <Route path="/encyclopedia/cabinet/:category" element={<HerbCabinet />} />
          <Route path="/herb-detail" element={<HerbDetail />} />
          <Route path="/recipes" element={<RecipeLibrary />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/reset-password" element={<AuthResetPassword />} />
        </Routes>
      </PageWrapper>
      {location.pathname !== '/login' && location.pathname !== '/auth/reset-password' && <BottomNav />}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

