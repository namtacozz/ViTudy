'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Plus, 
  Flame, 
  CheckCircle2, 
  Target, 
  LogIn, 
  Star,
  User,
  Sparkles,
  LogOut,
  Store,
  Home,
  BookOpen,
  CalendarCheck,
  HelpCircle,
  LayoutGrid,
  List,
  MoreHorizontal,
  Copy,
  Pencil,
  Trash2,
  ArrowRight,
  Layers,
  Clock,
  MousePointer2,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useViToken } from '@/context/ViTokenContext';
import { useStudySpace } from '@/context/StudySpaceContext';
import { TopUpModal } from '@/components/payment/TopUpModal';
import { MarketModal } from '@/components/modals/MarketModal';
import { AiConfigModal } from '@/components/modals/AiConfigModal';
import { getAssetPath } from '@/lib/assets';
import { StudySpace } from '@/types/studyspace';
import { formatRelativeTimeVN } from '@/lib/dateVN';
import { EmptyState } from '@/components/common/EmptyState';
import { INITIAL_MARKET_ITEMS } from '@/data/marketMockData';

interface HomePageProps {
  onEnterDesk: (spaceId?: string) => void;
  onCreateSpace?: (templateType?: 'blank' | 'midterm' | 'curriculum_exam' | 'group_study') => void;
}

export function HomePage({ onEnterDesk, onCreateSpace }: HomePageProps) {
  const { user, profile, status, signOut } = useAuth();
  const { wallet, claimDailyStreak } = useViToken();
  const { 
    spaces, 
    switchSpace, 
    createSpaceFromTemplate, 
    toggleStarSpace,
    deleteSpace,
    deleteSpaces,
    renameSpace,
    duplicateSpace
  } = useStudySpace();
  const [selectedSpaceIds, setSelectedSpaceIds] = useState<string[]>([]);
  const [isBatchDeleteModalOpen, setIsBatchDeleteModalOpen] = useState(false);
  const [isDeletingBatch, setIsDeletingBatch] = useState(false);

  const toggleSelectSpace = (spaceId: string) => {
    setSelectedSpaceIds(prev =>
      prev.includes(spaceId) ? prev.filter(id => id !== spaceId) : [...prev, spaceId]
    );
  };

  const handleConfirmBatchDelete = async () => {
    if (selectedSpaceIds.length === 0) return;
    setIsDeletingBatch(true);
    try {
      await deleteSpaces(selectedSpaceIds);
      setSelectedSpaceIds([]);
      setIsBatchDeleteModalOpen(false);
    } finally {
      setIsDeletingBatch(false);
    }
  };
  const router = useRouter();

  const balance = wallet?.balance ?? 50;
  const streakDays = wallet?.streakDays ?? 1;

  const isAuthenticated = status === 'authenticated';
  const userName = profile?.display_name || user?.user_metadata?.full_name || user?.email || 'Bạn';

  const getShortGreetingName = (fullName: string) => {
    if (typeof window !== 'undefined') {
      const storedNick = localStorage.getItem('vitudy_user_nickname');
      if (storedNick && storedNick.trim()) return storedNick.trim();
    }
    if (!fullName) return 'Bạn';
    const trimmed = fullName.trim();
    if (trimmed.includes('@')) return trimmed.split('@')[0];
    const words = trimmed.split(/\s+/);
    return words[0] || 'Bạn';
  };
  const shortName = isAuthenticated ? getShortGreetingName(userName) : 'Bạn';

  // Streak status
  const todayStr = new Date().toISOString().split('T')[0];
  const isClaimedToday = wallet?.lastClaimDate === todayStr;
  const [claimFeedback, setClaimFeedback] = useState<string | null>(null);

  const [searchFilter, setSearchFilter] = useState('');
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [isMarketOpen, setIsMarketOpen] = useState(false);
  const [isAiConfigOpen, setIsAiConfigOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [showAllSpaces, setShowAllSpaces] = useState(false);
  const [activeNav, setActiveNav] = useState<'home' | 'my_desks' | 'starred'>('home');
  const [ownershipTab, setOwnershipTab] = useState<'mine' | 'shared'>('mine');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [menuOpenSpaceId, setMenuOpenSpaceId] = useState<string | null>(null);
  const [editingSpaceId, setEditingSpaceId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState<string>('');

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Phím tắt Ctrl+K / Cmd+K focus ô tìm kiếm
  useEffect(() => {
    const handleSearchShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleSearchShortcut);
    return () => window.removeEventListener('keydown', handleSearchShortcut);
  }, []);

  // Close profile dropdown and row menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setIsProfileDropdownOpen(false);
      }
      if (!target.closest('[data-row-menu="true"]')) {
        setMenuOpenSpaceId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Random motivational quote for daily cockpit
  const MOTIVATIONAL_QUOTES = useMemo(() => [
    (name: string) => `Ôn bài thôi, ${name}`,
    (name: string) => `${name} à, đến lúc học rồi!!!`,
    (name: string) => `Một ngày đẹp trời để học hành, ${name}`,
    (name: string) => `Sẵn sàng rồi chứ, ${name}`,
    (name: string) => `Vào bàn học ngay thôi, ${name}`,
    (name: string) => `Tập trung, chăm chỉ, phấn đấu, cố lên ${name}`,
    (name: string) => `Tương lai tươi sáng phía xa, đang chờ ${name} đó!`,
    (name: string) => `Chúc học tốt, ${name} ~ Vịt`,
    (name: string) => `Ngần ngại gì mà không bắt đầu cơ chứ đúng không ${name}.`,
  ], []);

  const [quoteIndex, setQuoteIndex] = useState(0);
  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length));
  }, [MOTIVATIONAL_QUOTES.length]);

  const randomQuote = MOTIVATIONAL_QUOTES[quoteIndex](shortName);

  // Handle streak claim
  const handleClaimStreak = () => {
    if (claimDailyStreak) {
      const res = claimDailyStreak();
      if (res.message) {
        setClaimFeedback(res.message);
        setTimeout(() => setClaimFeedback(null), 3000);
      }
    }
  };

  // Handle template selection
  const handleSelectTemplate = (templateType: 'blank' | 'midterm' | 'curriculum_exam' | 'group_study') => {
    if (createSpaceFromTemplate) {
      const newSpaceId = createSpaceFromTemplate(templateType);
      onEnterDesk(newSpaceId);
    } else {
      onEnterDesk();
    }
  };

  // Handle opening a space from recent table
  const handleOpenSpace = (spaceId: string) => {
    switchSpace(spaceId);
    onEnterDesk(spaceId);
  };

  // Helper tính số tài liệu
  const getSpaceSummary = (space: StudySpace) => {
    if (space.items && space.items.length > 0) {
      const books = space.items.filter(i => i.type === 'book').length;
      const papers = space.items.filter(i => i.type === 'paper').length;
      const notes = space.items.filter(i => i.type === 'sticky_note').length;
      
      const parts: string[] = [];
      if (books > 0) parts.push(`${books} sách`);
      if (papers > 0) parts.push(`${papers} tờ`);
      if (notes > 0) parts.push(`${notes} ghi chú`);
      if (parts.length > 0) return parts.join(' · ');
    }
    return 'Chưa có tài liệu';
  };

  const getRecentTimeString = (space: StudySpace) => {
    return formatRelativeTimeVN(space.lastOpenedAt || space.updatedAt || space.createdAt);
  };

  // Filter spaces: Chỉ hiển thị các bàn học có tài liệu hoặc ghi chú thực sự (loại bỏ các bàn học rỗng demo/thử nghiệm)
  const validSpaces = useMemo(() => {
    return spaces.filter(s => s.items && s.items.length > 0);
  }, [spaces]);

  const filteredSpaces = validSpaces.filter((s) => {
    if (activeNav === 'starred' && !s.starred) return false;
    if (ownershipTab === 'shared' && !s.isShared) {
      // Demo: if no shared spaces exist, empty list
      return false;
    }
    if (!searchFilter.trim()) return true;
    const query = searchFilter.toLowerCase().trim();
    return (
      s.name.toLowerCase().includes(query) ||
      (s.description && s.description.toLowerCase().includes(query)) ||
      (s.subject && s.subject.toLowerCase().includes(query))
    );
  });

  const displayedSpaces = showAllSpaces ? filteredSpaces : filteredSpaces.slice(0, 6);
  const latestSpace = validSpaces[0] || null;
  const starredSpaces = useMemo(() => validSpaces.filter((s) => s.starred), [validSpaces]);
  const totalItemsCount = useMemo(
    () => validSpaces.reduce((acc, s) => acc + (s.items?.length || 0), 0),
    [validSpaces]
  );
  const featuredMarketItems = useMemo(
    () => [...INITIAL_MARKET_ITEMS].sort((a, b) => b.aiScore - a.aiScore).slice(0, 4),
    []
  );

  const handleSignOut = async () => {
    setIsProfileDropdownOpen(false);
    await signOut();
    router.refresh();
  };

  const handleStartRename = (space: StudySpace, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSpaceId(space.id);
    setEditingName(space.name.replace(/\(Demo\)/i, '').trim());
    setMenuOpenSpaceId(null);
  };

  const handleSaveRename = (spaceId: string) => {
    if (renameSpace && editingName.trim()) {
      renameSpace(spaceId, editingName.trim());
    }
    setEditingSpaceId(null);
  };

  const handleDuplicate = (spaceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (duplicateSpace) {
      duplicateSpace(spaceId);
    }
    setMenuOpenSpaceId(null);
  };

  const handleDelete = (spaceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (deleteSpace) {
      if (window.confirm('Bạn có chắc chắn muốn xóa bàn học này?')) {
        deleteSpace(spaceId);
      }
    }
    setMenuOpenSpaceId(null);
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-[#faf8f5] text-stone-900 flex font-sans selection:bg-orange-100 selection:text-[#E0562D]">
      {/* ================= LEFT SIDEBAR (Notion/Miro Style - Desktop Only) ================= */}
      <aside className="hidden md:flex w-60 md:w-64 flex-shrink-0 border-r border-[#ece7e1] bg-[#faf8f5] p-4 flex-col justify-between h-screen overflow-y-auto no-scrollbar select-none">
        <div className="flex flex-col">
          {/* Logo Brand: Duy nhất 1 logo ViTudy trên thanh bên */}
          <div className="flex items-center gap-2.5 mb-4 px-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath('/icons/vitudy.png')}
              alt="ViTudy"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg object-contain shadow-2xs flex-shrink-0"
              style={{ width: '28px', height: '28px', maxWidth: '28px', maxHeight: '28px' }}
            />
            <span className="text-lg font-black tracking-tight text-[#E0562D] leading-none">
              ViTudy
            </span>
          </div>

          {/* Search Input with Ctrl+K Hint */}
          <div className="relative mb-4">
            <div className="flex items-center gap-2 bg-[#f3eee8] border border-stone-200/90 rounded-xl px-2.5 py-2 text-[13px] text-stone-800 focus-within:border-stone-400 focus-within:bg-white transition-all shadow-2xs">
              <Search className="w-4 h-4 text-stone-500 flex-shrink-0 stroke-[2.2]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Tìm bàn học, tài liệu..."
                className="w-full min-w-0 bg-transparent placeholder:text-stone-400 text-stone-800 focus:outline-none text-[13px]"
              />
              <kbd className="hidden sm:inline-flex items-center whitespace-nowrap shrink-0 text-[10px] text-stone-500 bg-stone-200/80 px-1.5 py-0.5 rounded font-mono">
                Ctrl K
              </kbd>
            </div>
          </div>

          {/* Navigation Links with Slim Clean Icons */}
          <nav className="space-y-1 text-[13.5px] font-semibold">
            <button
              onClick={() => setActiveNav('home')}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${
                activeNav === 'home'
                  ? 'bg-[#eee8df] text-stone-900 font-bold shadow-2xs'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#f3eee7]'
              }`}
            >
              <Home className={`w-4 h-4 ${activeNav === 'home' ? 'text-[#E0562D]' : 'text-stone-500'}`} />
              <span>Trang chủ</span>
            </button>

            <button
              onClick={() => {
                setActiveNav('my_desks');
                onEnterDesk();
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${
                activeNav === 'my_desks'
                  ? 'bg-[#eee8df] text-stone-900 font-bold shadow-2xs'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#f3eee7]'
              }`}
            >
              <BookOpen className={`w-4 h-4 ${activeNav === 'my_desks' ? 'text-[#E0562D]' : 'text-stone-500'}`} />
              <span>Bàn học của tôi</span>
            </button>

            <button
              onClick={() => setActiveNav('starred')}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${
                activeNav === 'starred'
                  ? 'bg-[#eee8df] text-stone-900 font-bold shadow-2xs'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#f3eee7]'
              }`}
            >
              <Star className={`w-4 h-4 ${activeNav === 'starred' ? 'text-amber-500 fill-amber-400' : 'text-stone-500'}`} />
              <span>Đã gắn dấu sao</span>
            </button>

            <button
              onClick={() => setIsMarketOpen(true)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-[#f3eee7] transition-all cursor-pointer flex items-center gap-2.5"
            >
              <Store className="w-4 h-4 text-stone-500" />
              <span>Chợ tài liệu</span>
            </button>

            <Link
              href="/dashboard"
              className="w-full px-3 py-2.5 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-[#f3eee7] transition-all flex items-center gap-2.5"
            >
              <CalendarCheck className="w-4 h-4 text-stone-500" />
              <span>Nhật ký học</span>
            </Link>
          </nav>

          {/* Tổng quan nhanh ở khoảng giữa Sidebar */}
          <div className="mt-5 pt-4 border-t border-stone-200/70 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 px-1">
              Tổng quan của bạn
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/80 border border-stone-200/80 rounded-xl px-2.5 py-2">
                <div className="text-base font-bold text-stone-900 leading-tight">{validSpaces.length}</div>
                <div className="text-[11px] text-stone-500">bàn học</div>
              </div>
              <div className="bg-white/80 border border-stone-200/80 rounded-xl px-2.5 py-2">
                <div className="text-base font-bold text-stone-900 leading-tight">{totalItemsCount}</div>
                <div className="text-[11px] text-stone-500">tài liệu</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleSelectTemplate('blank')}
              className="w-full px-3 py-2 bg-white border border-stone-200/90 hover:border-[#E0562D] hover:text-[#E0562D] text-stone-700 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tạo bàn học mới</span>
            </button>
          </div>
        </div>

        {/* Sidebar Bottom: Sleek Balance Chip & Help Link */}
        <div className="pt-3 border-t border-stone-200/70 space-y-2">
          {/* Compact Balance Chip */}
          <div className="bg-[#f5efe6] border border-[#e8dfd3] rounded-xl px-2.5 py-1.5 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={getAssetPath('/icons/vitoken.svg')} 
                alt="ViToken" 
                width={15}
                height={15}
                className="w-3.5 h-3.5 object-contain flex-shrink-0" 
                style={{ width: '15px', height: '15px', maxWidth: '15px', maxHeight: '15px' }}
              />
              <span className="text-xs font-bold text-stone-900 font-sans">
                {(typeof balance === 'number' ? balance : 50).toLocaleString('vi-VN')} ViToken
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsTopUpOpen(true)}
              className="px-2 py-0.5 bg-[#E0562D] hover:bg-[#c9451e] text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer active:scale-95"
            >
              + Nạp
            </button>
          </div>

          {/* Help & About Footer Link */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 px-1 pt-1">
            <button
              type="button"
              onClick={() => setIsMarketOpen(true)}
              className="flex items-center gap-1 hover:text-stone-800 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
              <span>Trợ giúp & Tài liệu</span>
            </button>
            <span className="text-[10px] text-stone-400 font-mono">v1.2.0</span>
          </div>
        </div>
      </aside>

      {/* ================= MOBILE DRAWER BACKDROP & PANEL ================= */}
      {isMobileDrawerOpen && typeof document !== 'undefined' && createPortal(
        <div 
          onClick={() => setIsMobileDrawerOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-2xs z-[9995] md:hidden flex"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-72 max-w-[85vw] bg-[#faf8f5] h-full p-4 flex flex-col justify-between shadow-2xl animate-fade-in select-none"
          >
            <div>
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getAssetPath('/icons/vitudy.png')}
                    alt="ViTudy"
                    width={26}
                    height={26}
                    className="w-6 h-6 rounded-md object-contain"
                  />
                  <span className="text-base font-black tracking-tight text-[#E0562D]">ViTudy</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-1 rounded-lg text-stone-500 hover:bg-stone-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation in Drawer */}
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('home');
                    setIsMobileDrawerOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    activeNav === 'home' ? 'bg-[#f3eee8] text-stone-900 font-bold' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <Home className="w-4 h-4 text-[#E0562D]" />
                  <span>Trang chủ</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('my_desks');
                    setIsMobileDrawerOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    activeNav === 'my_desks' ? 'bg-[#f3eee8] text-stone-900 font-bold' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-stone-600" />
                  <span>Tất cả bàn học ({spaces.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('starred');
                    setIsMobileDrawerOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    activeNav === 'starred' ? 'bg-[#f3eee8] text-stone-900 font-bold' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <Star className="w-4 h-4 text-amber-500" />
                  <span>Đã gắn dấu sao ({starredSpaces.length})</span>
                </button>
              </div>

              {/* Chợ tài liệu button in Drawer */}
              <div className="mt-4 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsMarketOpen(true);
                    setIsMobileDrawerOpen(false);
                  }}
                  className="w-full bg-[#0f172a] hover:bg-slate-800 text-white rounded-xl p-3 flex items-center justify-between text-xs font-bold cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#E0562D]" />
                    <span>Chợ tài liệu</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom info in Drawer */}
            <div className="pt-3 border-t border-stone-200 text-xs">
              <div className="flex items-center justify-between text-stone-600 mb-2">
                <span>Số dư:</span>
                <span className="font-bold text-stone-900">{balance.toLocaleString('vi-VN')} ViToken</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsTopUpOpen(true);
                  setIsMobileDrawerOpen(false);
                }}
                className="w-full py-2 bg-[#E0562D] hover:bg-[#c9451e] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Nạp ViToken</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ================= MAIN CONTENT (Fixed Viewport, No Page Scroll) ================= */}
      <main className="flex-1 h-screen overflow-hidden flex flex-col max-w-6xl mx-auto p-3 sm:p-4 md:p-6 w-full pb-16 md:pb-6">
        {/* Mobile Header Bar (< md) */}
        <div className="flex md:hidden items-center justify-between py-1 mb-2 border-b border-[#ece7e1] flex-shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
              title="Mở danh bạ bàn học"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath('/icons/vitudy.png')}
                alt="ViTudy"
                width={22}
                height={22}
                className="w-5.5 h-5.5 rounded-md object-contain"
              />
              <span className="text-base font-black tracking-tight text-[#E0562D]">ViTudy</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsTopUpOpen(true)}
              className="flex items-center gap-1 bg-[#FFF7ED] border border-[#FFEDD5] px-2 py-0.5 rounded-full text-xs font-mono font-bold text-[#B8431A]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath('/icons/vitoken.svg')}
                alt="V"
                width={13}
                height={13}
                className="w-3 h-3 object-contain"
              />
              <span>{balance}</span>
            </button>
          </div>
        </div>

        {/* Desktop Top Header Bar: Clean Single Header */}
        <header className="hidden md:flex py-1.5 mb-3.5 border-b border-[#ece7e1] items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-xl font-bold text-stone-900 tracking-tight leading-tight truncate">
              Chào {shortName}, sẵn sàng ôn tập nhé
            </h1>
          </div>

          {/* Right Actions: Daily Goal + Streak + Miro Avatar Dropdown */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* 1. Daily Goal Widget */}
            <div 
              onClick={() => {
                onEnterDesk();
              }}
              title="Bắt đầu học ngay."
              className="hidden sm:flex items-center gap-2 bg-white border border-stone-200/90 hover:border-[#E0562D] px-3 py-1.5 rounded-full shadow-2xs transition-all cursor-pointer group active:scale-98 select-none"
            >
              <Target className="w-3.5 h-3.5 text-[#B8431A]" />
              <span className="text-[13px] font-semibold text-stone-700">
                Mục tiêu: <strong className="text-stone-900 font-bold">1/4</strong>
              </span>
              <div className="w-10 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#E0562D] rounded-full" style={{ width: '25%' }} />
              </div>
            </div>

            {/* 2. Streak Badge */}
            <button
              type="button"
              onClick={handleClaimStreak}
              title={isClaimedToday ? "Đã điểm danh nhận ViToken hôm nay" : "Nhấp để điểm danh nhận +2 ViToken"}
              className={`px-3 py-1.5 rounded-full text-[13px] font-semibold shadow-2xs transition-all cursor-pointer flex items-center gap-1.5 active:scale-98 select-none ${
                isClaimedToday 
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                  : 'bg-white border border-stone-200/90 text-stone-800 hover:border-[#E0562D]'
              }`}
            >
              {isClaimedToday ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 stroke-[2.4]" />
              ) : (
                <Flame className="w-4 h-4 text-[#E0562D] fill-[#E0562D]" />
              )}
              <span>Chuỗi {streakDays || 1} ngày · {isClaimedToday ? 'Đã điểm danh' : 'Điểm danh'}</span>
            </button>

            {/* 3. Profile Avatar with Miro-style Dropdown */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  title={`Tài khoản (${userName})`}
                  aria-label="Menu tài khoản"
                  className="w-9 h-9 rounded-full border border-stone-300 hover:border-[#E0562D] bg-white shadow-2xs overflow-hidden flex items-center justify-center transition-all cursor-pointer active:scale-95"
                >
                  {profile?.avatar_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={profile.avatar_url}
                      alt={userName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#FFF7ED] text-[#B8431A] font-bold text-xs flex items-center justify-center select-none">
                      {shortName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                {/* Miro-style Dropdown Menu */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 top-10 z-50 w-60 bg-white rounded-2xl border border-stone-200 shadow-xl p-2 font-sans animate-fade-in text-xs select-none">
                    <div className="flex items-center gap-2.5 p-2 border-b border-stone-100 mb-1">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-[#FFF7ED] text-[#B8431A] flex items-center justify-center font-bold text-xs flex-shrink-0 border border-stone-200">
                        {profile?.avatar_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          shortName.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-stone-900 truncate">
                          {profile?.display_name || userName || 'Học viên'}
                        </div>
                        <div className="text-[11px] text-stone-500 truncate">
                          {user.email}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <Link
                        href="/profile?from=home"
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-50 font-medium transition-colors"
                      >
                        <User className="w-4 h-4 text-stone-500" />
                        <span>Hồ sơ cá nhân</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          setIsAiConfigOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-50 font-medium transition-colors text-left cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-[#E0562D]" />
                        <span>Cài đặt kết nối AI</span>
                      </button>

                      <div className="border-t border-stone-100 my-1" />

                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-semibold transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/auth"
                title="Đăng nhập tài khoản"
                className="px-3 py-1 bg-[#E0562D] hover:bg-[#c9451e] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <LogIn className="w-3.5 h-3.5 stroke-[2.4]" />
                <span>Đăng nhập</span>
              </Link>
            )}
          </div>
        </header>

        {/* Feedback alert */}
        {claimFeedback && (
          <div className="mb-2.5 p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-semibold text-[#B8431A] flex items-center justify-between animate-fade-in shadow-xs flex-shrink-0">
            <span>{claimFeedback}</span>
            <button
              type="button"
              onClick={() => setClaimFeedback(null)}
              aria-label="Đóng thông báo"
              className="text-stone-400 hover:text-stone-600 p-1 rounded cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Top Cockpit Section: [Tiếp tục học (Tâm điểm)] [Động lực] [Tạo bàn trống] */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 mb-4 flex-shrink-0">
          {/* Card 1: Tiếp tục bàn học mới đây nhất (Trọng tâm chính - 5/12) */}
          <div className="md:col-span-5 bg-white border border-stone-200/90 hover:border-[#E0562D]/70 rounded-2xl p-4 shadow-2xs flex flex-col justify-between transition-all">
            {latestSpace ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412] bg-[#FFF7ED] px-2 py-0.5 rounded-md border border-[#FFEDD5]">
                      Tiếp tục học
                    </span>
                    <span className="text-xs text-stone-500">
                      {getRecentTimeString(latestSpace)}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-stone-900 truncate mt-1">
                    {latestSpace.name.replace(/\(Demo\)/i, '').trim()}
                  </h2>
                  <p className="text-[13px] text-stone-600 font-medium mt-0.5 truncate">
                    {getSpaceSummary(latestSpace)}
                  </p>
                  {latestSpace.items && latestSpace.items.length > 0 && (
                    <p className="text-xs text-stone-500 truncate mt-1">
                      Đang mở: {latestSpace.items.slice(0, 2).map((it) => it.title || 'Tài liệu').join(' · ')}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenSpace(latestSpace.id)}
                  className="w-full mt-3 px-4 py-2.5 bg-[#E0562D] hover:bg-[#c9451e] text-white text-[13px] font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>Vào bàn học</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-600 bg-stone-100 px-2 py-0.5 rounded-md">
                      Bàn học gần đây
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-stone-800 mt-1">
                    Chưa có bàn học gần đây
                  </h2>
                  <p className="text-[13px] text-stone-600 mt-1">
                    Bàn học bạn mở sẽ tự động xuất hiện tại đây
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTemplate('blank')}
                  className="w-full mt-3 px-4 py-2.5 bg-[#E0562D] hover:bg-[#c9451e] text-white text-[13px] font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Mở bàn học đầu tiên</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Card 2: Động lực mỗi ngày (4/12) */}
          <div className="md:col-span-4 bg-gradient-to-br from-white via-orange-50/25 to-amber-50/35 border border-stone-200/90 rounded-2xl p-4 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#E0562D]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412]">Động lực mỗi ngày</span>
              </div>
              <p className="text-base md:text-[17px] font-serif font-semibold text-stone-900 leading-snug tracking-tight">
                &ldquo;{randomQuote}&rdquo;
              </p>
            </div>
            <div className="text-xs text-stone-500 mt-3 flex items-center justify-between pt-2.5 border-t border-stone-200/60">
              <span>Bàn học 2.5D ViTudy</span>
              <span className="text-stone-600 font-semibold">Sẵn sàng bứt phá</span>
            </div>
          </div>

          {/* Card 3: Bàn học trống (3/12) */}
          <div
            onClick={() => handleSelectTemplate('blank')}
            className="md:col-span-3 bg-white border border-dashed border-stone-300 hover:border-[#E0562D] hover:bg-orange-50/20 rounded-2xl p-4 shadow-2xs flex flex-col justify-between transition-all cursor-pointer group"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#FFF7ED] border border-[#FFEDD5] flex items-center justify-center text-[#E0562D] group-hover:scale-105 transition-transform">
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="text-[15px] font-bold text-stone-900 group-hover:text-[#9A3412] mt-2.5">
                Bàn học trống
              </h3>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Kéo thả PDF, DOCX hoặc ghi chú tự do
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between text-[13px] font-bold text-[#E0562D] group-hover:underline">
              <span>Tạo bàn mới</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>

        {/* Section 3: Recent Desks (Grid Visual Cards mặc định + List Mode) */}
        <section className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {/* Controls Bar: Tabs [Của tôi | Được chia sẻ] + View Mode [Grid | List] + Show All */}
          <div className="flex items-center justify-between mb-2.5 flex-shrink-0">
            <div className="flex items-center gap-3">
              <h2 className="text-[15px] font-bold text-stone-900">Mở lại gần đây</h2>
              {/* Ownership Tabs */}
              <div className="flex items-center bg-stone-200/80 p-0.5 rounded-lg text-xs font-semibold text-stone-700">
                <button
                  type="button"
                  onClick={() => setOwnershipTab('mine')}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                    ownershipTab === 'mine'
                      ? 'bg-white text-stone-900 font-bold shadow-2xs'
                      : 'hover:text-stone-900'
                  }`}
                >
                  Của tôi
                </button>
                <button
                  type="button"
                  onClick={() => setOwnershipTab('shared')}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                    ownershipTab === 'shared'
                      ? 'bg-white text-stone-900 font-bold shadow-2xs'
                      : 'hover:text-stone-900'
                  }`}
                >
                  Được chia sẻ
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedSpaceIds.length > 0 && (
                <div className="flex items-center gap-1.5 mr-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSpaceIds([])}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-200/70 transition-colors cursor-pointer"
                  >
                    Bỏ chọn
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBatchDeleteModalOpen(true)}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer shadow-2xs"
                  >
                    Xóa đã chọn ({selectedSpaceIds.length})
                  </button>
                </div>
              )}
              {/* View Toggle */}
              <div className="flex items-center bg-stone-200/80 p-0.5 rounded-lg text-xs text-stone-700">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="Chế độ lưới"
                  className={`p-1.5 rounded-md transition-all cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-[#E0562D] shadow-2xs' : 'hover:text-stone-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  title="Chế độ danh sách"
                  className={`p-1.5 rounded-md transition-all cursor-pointer ${
                    viewMode === 'list' ? 'bg-white text-[#E0562D] shadow-2xs' : 'hover:text-stone-900'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

              {filteredSpaces.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllSpaces(!showAllSpaces)}
                  className="text-xs font-bold text-[#9A3412] hover:underline cursor-pointer ml-1"
                >
                  {showAllSpaces ? 'Thu gọn' : 'Xem tất cả'}
                </button>
              )}
            </div>
          </div>

          {/* Vùng hiển thị danh sách bàn học - Cuộn độc lập */}
          {viewMode === 'grid' ? (
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pr-0.5">
              {displayedSpaces.length === 0 ? (
                <div className="bg-white border border-stone-200/90 rounded-2xl p-6">
                  <EmptyState
                    title={
                      activeNav === 'starred'
                        ? 'Chưa có bàn học nào được gắn dấu sao'
                        : searchFilter
                        ? 'Không tìm thấy bàn học phù hợp'
                        : 'Chưa có bàn học nào'
                    }
                    description={
                      activeNav === 'starred'
                        ? 'Nhấp vào biểu tượng ngôi sao ở bàn học để ghim.'
                        : searchFilter
                        ? 'Hãy thử tìm kiếm với từ khóa khác.'
                        : 'Tạo bàn học đầu tiên để bắt đầu học tập và sắp xếp tài liệu.'
                    }
                    action={
                      activeNav === 'starred'
                        ? { label: 'Xem tất cả bàn học', onClick: () => setActiveNav('my_desks') }
                        : searchFilter
                        ? undefined
                        : { label: 'Tạo bàn học trống', onClick: () => handleSelectTemplate('blank') }
                    }
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pb-1">
                  {displayedSpaces.map((space) => {
                    const cleanSpaceName = space.name.replace(/\(Demo\)/i, '').trim();
                    const isDemo = space.name.includes('(Demo)');
                    const isEditing = editingSpaceId === space.id;
                    const booksCount = space.items?.filter(i => i.type === 'book').length || 0;
                    const papersCount = space.items?.filter(i => i.type === 'paper').length || 0;
                    const notesCount = space.items?.filter(i => i.type === 'sticky_note').length || 0;

                    return (
                      <div
                        key={space.id}
                        onClick={() => !isEditing && handleOpenSpace(space.id)}
                        className="bg-white border border-stone-200/90 hover:border-[#E0562D] rounded-2xl p-3.5 shadow-2xs transition-all cursor-pointer group flex flex-col justify-between relative"
                      >
                        {/* Mini-Preview bàn học 2.5D */}
                        <div className="h-20 rounded-xl bg-[#f7f4ef] border border-stone-200/70 px-3 py-2 mb-3 relative flex items-center justify-between overflow-hidden">
                          <div className="flex items-center gap-2">
                            {Array.from({ length: Math.min(2, booksCount) }).map((_, bIdx) => (
                              <div
                                key={`b-${bIdx}`}
                                className="w-11 h-8 rounded-xs border border-[#5c3920] bg-white shadow-2xs flex overflow-hidden"
                              >
                                <div className="w-1/2 h-full border-r border-stone-200 p-1 space-y-1">
                                  <div className="h-0.5 w-3/4 bg-stone-300 rounded" />
                                  <div className="h-0.5 w-full bg-stone-200 rounded" />
                                </div>
                                <div className="w-1/2 h-full p-1 space-y-1">
                                  <div className="h-0.5 w-2/3 bg-stone-300 rounded" />
                                  <div className="h-0.5 w-full bg-stone-200 rounded" />
                                </div>
                              </div>
                            ))}
                            {papersCount > 0 && (
                              <div className="w-6 h-8 rounded-xs border border-stone-300 bg-white shadow-2xs p-1 space-y-1">
                                <div className="h-0.5 w-full bg-stone-300 rounded" />
                                <div className="h-0.5 w-3/4 bg-stone-200 rounded" />
                                <div className="h-0.5 w-full bg-stone-200 rounded" />
                              </div>
                            )}
                            {notesCount > 0 && (
                              <div className="w-6 h-6 rounded-xs border border-amber-300 bg-[#fef08a] shadow-2xs p-1">
                                <div className="h-0.5 w-3/4 bg-amber-600/40 rounded" />
                              </div>
                            )}
                          </div>

                          {/* Top-right actions: Checkbox + Star + Menu */}
                          <div className="flex items-center gap-1 self-start">
                            <input
                              type="checkbox"
                              checked={selectedSpaceIds.includes(space.id)}
                              onChange={() => toggleSelectSpace(space.id)}
                              onClick={(e) => e.stopPropagation()}
                              title="Chọn bàn học để xóa hàng loạt"
                              className={`w-3.5 h-3.5 rounded border-stone-300 text-[#E0562D] focus:ring-[#E0562D] cursor-pointer transition-opacity ${
                                selectedSpaceIds.length > 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleStarSpace?.(space.id);
                              }}
                              title={space.starred ? 'Bỏ gắn dấu sao' : 'Gắn dấu sao'}
                              className="p-1 rounded-md hover:bg-white/80 text-stone-400 hover:text-amber-500 cursor-pointer"
                            >
                              <Star className={`w-3.5 h-3.5 ${space.starred ? 'text-amber-500 fill-amber-400' : ''}`} />
                            </button>
                            <div className="relative" data-row-menu="true">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setMenuOpenSpaceId(menuOpenSpaceId === space.id ? null : space.id);
                                }}
                                title="Tùy chọn bàn học"
                                className="w-6 h-6 rounded-md hover:bg-white/90 text-stone-400 hover:text-stone-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                              >
                                <MoreHorizontal className="w-3.5 h-3.5" />
                              </button>
                              {menuOpenSpaceId === space.id && (
                                <div
                                  className="absolute right-0 top-7 z-30 w-36 bg-white rounded-xl border border-stone-200 shadow-xl p-1 text-xs text-stone-700 animate-fade-in font-sans text-left"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <button
                                    type="button"
                                    onClick={(e) => handleStartRename(space, e)}
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5 text-stone-500" />
                                    <span>Đổi tên</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => handleDuplicate(space.id, e)}
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5 text-stone-500" />
                                    <span>Nhân bản</span>
                                  </button>
                                  <div className="border-t border-stone-100 my-0.5" />
                                  <button
                                    type="button"
                                    onClick={(e) => handleDelete(space.id, e)}
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 text-rose-600 font-semibold transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Xóa</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Thông tin bàn học gom gọn */}
                        <div>
                          {isEditing ? (
                            <input
                              autoFocus
                              type="text"
                              value={editingName}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => setEditingName(e.target.value)}
                              onBlur={() => handleSaveRename(space.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveRename(space.id);
                                if (e.key === 'Escape') setEditingSpaceId(null);
                              }}
                              className="w-full text-sm font-bold text-stone-900 bg-white border border-stone-300 rounded px-2 py-0.5 outline-none focus:border-[#E0562D]"
                            />
                          ) : (
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-stone-900 group-hover:text-[#E0562D] truncate">
                                {cleanSpaceName}
                              </h4>
                              {isDemo && (
                                <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded shrink-0">
                                  Mẫu
                                </span>
                              )}
                            </div>
                          )}

                          <div className="flex items-center justify-between gap-2 text-xs text-stone-600 mt-1.5">
                            <span className="truncate">{getSpaceSummary(space)}</span>
                            <span className="text-stone-500 shrink-0 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {getRecentTimeString(space)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white border border-stone-200/90 rounded-2xl p-3 shadow-2xs">
              {/* Table Header */}
              <div className="grid grid-cols-12 text-xs font-semibold text-stone-600 pb-2 border-b border-stone-200 px-3 flex-shrink-0">
                <div className="col-span-6">Tên bàn học</div>
                <div className="col-span-3 text-left">Tài liệu & ghi chú</div>
                <div className="col-span-3 text-right pr-2">Mở lần cuối</div>
              </div>

              {/* Table Rows - Cuộn độc lập không ảnh hưởng trang */}
              <div className="flex-1 overflow-y-auto divide-y divide-stone-100 pr-1 no-scrollbar">
                {displayedSpaces.length === 0 ? (
                  <div className="py-8">
                    <EmptyState
                      title={
                        activeNav === 'starred'
                          ? 'Chưa có bàn học nào được gắn dấu sao'
                          : searchFilter
                          ? 'Không tìm thấy bàn học phù hợp'
                          : 'Chưa có bàn học nào'
                      }
                      description={
                        activeNav === 'starred'
                          ? 'Nhấp vào biểu tượng ngôi sao ở bàn học để ghim.'
                          : searchFilter
                          ? 'Hãy thử tìm kiếm với từ khóa khác.'
                          : 'Tạo bàn học đầu tiên để bắt đầu học tập và sắp xếp tài liệu.'
                      }
                      action={
                        activeNav === 'starred'
                          ? { label: 'Xem tất cả bàn học', onClick: () => setActiveNav('my_desks') }
                          : searchFilter
                          ? undefined
                          : { label: 'Tạo bàn học trống', onClick: () => handleSelectTemplate('blank') }
                      }
                    />
                  </div>
                ) : (
                  displayedSpaces.map((space, idx) => {
                    const cleanSpaceName = space.name.replace(/\(Demo\)/i, '').trim();
                    const isDemo = space.name.includes('(Demo)');
                    const isEditing = editingSpaceId === space.id;

                    return (
                      <div
                        key={space.id}
                        onClick={() => !isEditing && handleOpenSpace(space.id)}
                        className="grid grid-cols-12 items-center py-2.5 px-3 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer group relative"
                      >
                        {/* Name & Subtitle */}
                        <div className="col-span-6 pr-3 flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={selectedSpaceIds.includes(space.id)}
                            onChange={() => toggleSelectSpace(space.id)}
                            onClick={(e) => e.stopPropagation()}
                            title="Chọn bàn học để xóa hàng loạt"
                            className={`w-3.5 h-3.5 rounded border-stone-300 text-[#E0562D] focus:ring-[#E0562D] cursor-pointer transition-opacity ${
                              selectedSpaceIds.length > 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleStarSpace?.(space.id);
                            }}
                            title={space.starred ? 'Bỏ gắn dấu sao' : 'Gắn dấu sao'}
                            className={`p-1 rounded-lg transition-colors cursor-pointer ${
                              space.starred 
                                ? 'text-amber-500 hover:text-amber-600' 
                                : 'text-stone-300 hover:text-stone-500 opacity-0 group-hover:opacity-100'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${space.starred ? 'fill-amber-400' : ''}`} />
                          </button>

                          {/* Thumbnail nhỏ 40x28px */}
                          <div className="w-10 h-7 rounded-lg bg-[#f1ede6] border border-stone-300/80 flex-shrink-0 flex items-center justify-center overflow-hidden">
                            {idx % 2 === 0 ? (
                              <div className="w-5 h-3.5 rounded-xs border border-[#5c3920] bg-white flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-2xs bg-[#fef08a]" />
                              </div>
                            ) : (
                              <div className="flex gap-0.5">
                                <div className="w-2.5 h-4 rounded-xs bg-white border border-stone-300" />
                                <div className="w-2.5 h-4 rounded-xs bg-white border border-stone-300" />
                              </div>
                            )}
                          </div>

                          {/* Text info & Inline Rename */}
                          <div className="min-w-0 flex-1">
                            {isEditing ? (
                              <input
                                autoFocus
                                type="text"
                                value={editingName}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => setEditingName(e.target.value)}
                                onBlur={() => handleSaveRename(space.id)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleSaveRename(space.id);
                                  if (e.key === 'Escape') setEditingSpaceId(null);
                                }}
                                className="w-full text-sm font-bold text-stone-900 bg-white border border-stone-300 rounded px-1.5 py-0.5 outline-none focus:border-[#E0562D]"
                              />
                            ) : (
                              <>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-sm font-bold text-stone-900 group-hover:text-[#9A3412] transition-colors truncate">
                                    {cleanSpaceName}
                                  </span>
                                  {isDemo && (
                                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded shrink-0">
                                      Mẫu
                                    </span>
                                  )}
                                </div>
                                {space.description && (
                                  <div className="text-xs text-stone-500 truncate">
                                    {space.description}
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="col-span-3 text-[13px] text-stone-600 font-medium truncate">
                          {getSpaceSummary(space)}
                        </div>

                        {/* Last Opened Time & Hover Action Menu */}
                        <div className="col-span-3 text-[13px] text-stone-500 text-right pr-2 flex items-center justify-end gap-2">
                          <span>{getRecentTimeString(space)}</span>
                          
                          <div className="relative" data-row-menu="true">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setMenuOpenSpaceId(menuOpenSpaceId === space.id ? null : space.id);
                              }}
                              title="Tùy chọn bàn học"
                              className="w-6 h-6 rounded-md hover:bg-stone-200 text-stone-400 hover:text-stone-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                            >
                              <MoreHorizontal className="w-3.5 h-3.5" />
                            </button>

                            {menuOpenSpaceId === space.id && (
                              <div 
                                className="absolute right-0 top-7 z-30 w-36 bg-white rounded-xl border border-stone-200 shadow-xl p-1 text-xs text-stone-700 animate-fade-in font-sans text-left"
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={(e) => handleStartRename(space, e)}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5 text-stone-500" />
                                  <span>Đổi tên</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => handleDuplicate(space.id, e)}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
                                >
                                  <Copy className="w-3.5 h-3.5 text-stone-500" />
                                  <span>Nhân bản</span>
                                </button>
                                <div className="border-t border-stone-100 my-0.5" />
                                <button
                                  type="button"
                                  onClick={(e) => handleDelete(space.id, e)}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 text-rose-600 font-semibold transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Xóa</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </section>

        {/* Section 4: Dải Chợ tài liệu KnowInherit (Tầng dưới - Desktop) */}
        <section className="hidden md:block flex-shrink-0 pt-3.5 mt-3 border-t border-[#ece7e1]">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-bold text-stone-900">Khám phá Chợ tài liệu</h2>
              <span className="text-[11px] font-semibold text-[#9A3412] bg-[#FFF7ED] border border-[#FFEDD5] px-2 py-0.5 rounded-md">
                KnowInherit 85/15
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMarketOpen(true)}
              className="text-xs font-bold text-[#E0562D] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Xem tất cả {INITIAL_MARKET_ITEMS.length} tài liệu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {featuredMarketItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIsMarketOpen(true)}
                className="bg-white border border-stone-200/90 hover:border-[#E0562D] rounded-xl p-3 transition-all cursor-pointer group flex flex-col justify-between text-left shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded-md truncate">
                      {item.subjectLabel || 'Học thuật'}
                    </span>
                    <span className="text-[11px] font-bold text-[#9A3412] bg-[#FFF7ED] px-1.5 py-0.5 rounded-md shrink-0">
                      AI {item.aiScore}
                    </span>
                  </div>
                  <h3 className="text-[13px] font-bold text-stone-900 group-hover:text-[#E0562D] line-clamp-2 mt-2 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-2.5 pt-2 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
                  <span className="text-stone-500 truncate">{item.author}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#9A3412] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getAssetPath('/icons/vitoken.svg')}
                      alt="ViToken"
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 object-contain"
                      style={{ width: '14px', height: '14px', maxWidth: '14px', maxHeight: '14px' }}
                    />
                    <span>{item.price} V</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* ================= MOBILE BOTTOM NAVIGATION BAR (4 Tabs: Trang chủ, Bàn học, Chợ, Hồ sơ) ================= */}
      <nav 
        aria-label="Điều hướng di động"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/90 py-1.5 px-4 flex items-center justify-around shadow-lg select-none"
      >
        {/* Tab 1: Trang chủ */}
        <button
          type="button"
          onClick={() => setActiveNav('home')}
          className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
            activeNav === 'home' ? 'text-[#E0562D]' : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Trang chủ</span>
        </button>

        {/* Tab 2: Bàn học */}
        <button
          type="button"
          onClick={() => onEnterDesk(latestSpace?.id)}
          className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[10px] font-bold text-stone-500 hover:text-stone-800 cursor-pointer transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Bàn học</span>
        </button>

        {/* Tab 3: Chợ tài liệu */}
        <button
          type="button"
          onClick={() => setIsMarketOpen(true)}
          className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[10px] font-bold text-stone-500 hover:text-stone-800 cursor-pointer transition-colors"
        >
          <Store className="w-4 h-4" />
          <span>Chợ</span>
        </button>

        {/* Tab 4: Hồ sơ */}
        <button
          type="button"
          onClick={() => router.push('/profile')}
          className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[10px] font-bold text-stone-500 hover:text-stone-800 cursor-pointer transition-colors"
        >
          <User className="w-4 h-4" />
          <span>Hồ sơ</span>
        </button>
      </nav>

      {/* ================= MODALS ================= */}
      <TopUpModal isOpen={isTopUpOpen} onClose={() => setIsTopUpOpen(false)} />
      <MarketModal isOpen={isMarketOpen} onClose={() => setIsMarketOpen(false)} onEnterDesk={onEnterDesk} />
      <AiConfigModal isOpen={isAiConfigOpen} onClose={() => setIsAiConfigOpen(false)} />

      {/* Batch Delete Confirmation Modal */}
      {isBatchDeleteModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9995] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => !isDeletingBatch && setIsBatchDeleteModalOpen(false)}
        >
          <div
            className="bg-white border border-stone-200 rounded-2xl p-6 max-w-sm w-full shadow-2xl text-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-stone-900 mb-2">
              Xác nhận xóa {selectedSpaceIds.length} bàn học?
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed mb-5">
              Hành động này sẽ xóa vĩnh viễn <strong className="text-stone-900">{selectedSpaceIds.length}</strong> bàn học đã chọn cùng toàn bộ tài liệu, ghi chú và nét vẽ bên trong. Không thể khôi phục dữ liệu này.
            </p>
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100">
              <button
                type="button"
                disabled={isDeletingBatch}
                onClick={() => setIsBatchDeleteModalOpen(false)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-100 cursor-pointer disabled:opacity-50"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={isDeletingBatch}
                onClick={handleConfirmBatchDelete}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isDeletingBatch ? 'Đang xóa...' : `Xóa ${selectedSpaceIds.length} bàn học`}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
