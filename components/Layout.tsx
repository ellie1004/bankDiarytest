import React from 'react';
import { BookOpen, RefreshCw, Download } from 'lucide-react';
import { QuizCategory } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: string;
  category: QuizCategory | null;
  onNavigate: (screen: any) => void;
  onChangeCategory: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentScreen, category, onNavigate, onChangeCategory }) => {
  const categoryName = category === 'LIFE' ? '생명보험' : category === 'NON_LIFE' ? '손해보험' : '';
  
  // Bank Diary Brand Colors
  // Life: Blue theme (Standard)
  // Non-Life: Indigo theme (Differentiation)
  const themeColor = category === 'NON_LIFE' ? 'bg-indigo-600' : 'bg-blue-600';
  const textColor = category === 'NON_LIFE' ? 'text-indigo-600' : 'text-blue-600';

  const APP_LINK = "https://link.bankdiary.co.kr?link=/invite?expertNo=v1.lOC6KTsLYm0Y8FRtLA31GQ.1Oh377BFBK5svnuF.uNsbHmAaM_Y_uXdFZjVFFwoXIQJE";

  const handleAppDownload = () => {
    window.open(APP_LINK, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Promo Banner */}
      <div 
        onClick={handleAppDownload}
        className="bg-gradient-to-r from-slate-800 to-slate-900 text-white text-center py-3 px-4 text-xs md:text-sm font-medium cursor-pointer hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
      >
        <span className="inline-block bg-yellow-400 text-slate-900 text-[10px] font-bold px-1.5 py-0.5 rounded">AD</span>
        <span className="truncate">당신의 영업력 200% 올려드리는 <span className="text-yellow-300 font-bold">뱅크다이어리 전문가용 앱</span>을 다운 받으세요.</span>
        <Download size={14} className="text-yellow-300 animate-bounce flex-shrink-0" />
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onNavigate('dashboard')}
          >
            {/* Brand Logo Icon */}
            <div className={`w-8 h-8 ${category ? themeColor : 'bg-blue-600'} rounded-lg flex items-center justify-center text-white transition-colors shadow-sm`}>
              <BookOpen size={20} strokeWidth={2.5} />
            </div>
            {/* Brand Name Text - Dark Grey to match the logo image */}
            <div className="flex flex-col justify-center">
              <h1 className="font-black text-lg leading-none text-slate-600 tracking-tight mb-0.5">뱅크다이어리</h1>
              {category ? (
                <p className="text-[11px] text-slate-400 font-medium">{categoryName} 모의고사</p>
              ) : (
                <p className="text-[11px] text-slate-400 font-medium">모집인 등록시험</p>
              )}
            </div>
          </div>
          
          {category && (
            <nav className="flex items-center gap-2 md:gap-6">
              <button 
                onClick={() => onNavigate('dashboard')}
                className={`hidden md:block text-sm font-medium transition-colors ${currentScreen === 'dashboard' ? textColor : 'text-slate-500 hover:text-slate-800'}`}
              >
                홈
              </button>
              <button 
                onClick={() => onNavigate('review')}
                className={`hidden md:block text-sm font-medium transition-colors ${currentScreen === 'review' ? textColor : 'text-slate-500 hover:text-slate-800'}`}
              >
                오답노트
              </button>
              <div className="h-4 w-[1px] bg-slate-300 hidden md:block"></div>
              <button 
                onClick={onChangeCategory}
                className="text-xs flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full transition-colors font-bold"
              >
                <RefreshCw size={12} strokeWidth={2.5} />
                <span className="hidden sm:inline">과목 변경</span>
                <span className="sm:hidden">변경</span>
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 py-8 border-t border-slate-200 mt-auto">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4 text-slate-400">
            <BookOpen size={16} />
            <span className="font-bold text-slate-500">뱅크다이어리</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            본 서비스는 생명보험 및 손해보험 모집인 등록자격시험 대비용 학습 도구입니다.<br/>
            문제가 실제 시험과 상이할 수 있으며, 합격을 보장하지 않습니다.<br/>
            © 2024 Bank Diary. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;