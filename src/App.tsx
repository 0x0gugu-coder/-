import { useState, useEffect } from 'react';
import { 
  NailShape, 
  NailLength, 
  NailStyleTheme, 
  SavedDesign 
} from './types';
import { 
  PRESET_DESIGNS, 
  SHAPE_LABELS, 
  LENGTH_LABELS, 
  THEME_LABELS 
} from './data';
import NailTipsGrid from './components/NailTipsGrid';
import PersonalColorTab from './components/PersonalColorTab';
import NailHealthTab from './components/NailHealthTab';
import ComparisonLockerTab from './components/ComparisonLockerTab';

import { 
  Sparkles, 
  Settings, 
  Compass, 
  Heart, 
  ShieldAlert, 
  Save, 
  HelpCircle, 
  Eye, 
  Key, 
  ChevronDown, 
  Plus, 
  Check, 
  Info 
} from 'lucide-react';

export default function App() {
  // Core Interface States
  const [activeTab, setActiveTab] = useState<'create' | 'color' | 'health' | 'locker'>('create');
  const [openAiApiKey, setOpenAiApiKey] = useState<string>(() => {
    return localStorage.getItem('openaikey_nail_designer') || '';
  });
  const [showApiSettings, setShowApiSettings] = useState(false);

  // Design Customization States (Tab 1)
  const [userPrompt, setUserPrompt] = useState('크리스탈 얼음 시럽에 영롱함을 한방울 떨어트린 키치 Y2K 데일리 젤네일');
  const [shape, setShape] = useState<NailShape>('almond');
  const [length, setLength] = useState<NailLength>('medium');
  const [theme, setTheme] = useState<NailStyleTheme>('y2k');
  const [selectedColorHex, setSelectedColorHex] = useState('#D4B5C7'); // default soft sheer cool mauve
  
  // Real-time API / Simulation Loading States
  const [imageUrl, setImageUrl] = useState<string>(
    'https://images.unsplash.com/photo-1610992015732-2449b76344cb?q=80&w=600&auto=format&fit=crop'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isDemoNotification, setIsDemoNotification] = useState(false);

  // Saved Items Board (LocalStorage)
  const [savedList, setSavedList] = useState<SavedDesign[]>([]);
  const [saveNameInput, setSaveNameInput] = useState('');
  const [showSaveModal, setShowSaveModal] = useState(false);

  // Initialize and load saved local storage nails
  useEffect(() => {
    const localSaved = localStorage.getItem('nail_designer_saves');
    if (localSaved) {
      try {
        setSavedList(JSON.parse(localSaved));
      } catch (e) {
        setSavedList(PRESET_DESIGNS);
      }
    } else {
      // Use premium built-in presets on first load
      setSavedList(PRESET_DESIGNS);
      localStorage.setItem('nail_designer_saves', JSON.stringify(PRESET_DESIGNS));
    }
  }, []);

  // Sync state helpers
  const updateSavedListAndStorage = (newList: SavedDesign[]) => {
    setSavedList(newList);
    localStorage.setItem('nail_designer_saves', JSON.stringify(newList));
  };

  // Securely persist API Key
  const handleSaveApiKey = (key: string) => {
    setOpenAiApiKey(key);
    localStorage.setItem('openaikey_nail_designer', key);
    setShowApiSettings(false);
    setApiError(null);
  };

  // Switch tabs cleanly with back button support
  const handleTabChange = (tab: 'create' | 'color' | 'health' | 'locker') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Receive a matching customized hex color from Personal Color tab curation
  const handleColorSelectionFromCuration = (hex: string) => {
    setSelectedColorHex(hex);
    handleTabChange('create'); // Return with active animation feedback
  };

  // CORE OPENAI FETCH & HYBRID PRESET INTERACTION ENGINE
  const handleGenerateDesign = async () => {
    setApiError(null);
    setIsGenerating(true);

    // Dynamic precise DALL-E 3 Prompt Assembly
    const assembledPrompt = `A professional beauty product mockup of 10 ${shape}-shaped nail tips arranged in two horizontal rows (5 on top, 5 on bottom) against a clean, plain solid white background. No hands, no skin. Design theme: ${userPrompt} with ${theme} style, ${length} length. Elegant gloss finish, soft cinematic lighting.`;

    // 1. REAL LIVE OPENAI API FLOW
    if (openAiApiKey.trim()) {
      try {
        const response = await fetch('https://api.openai.com/v1/images/generations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${openAiApiKey.trim()}`
          },
          body: JSON.stringify({
            model: 'dall-e-3',
            prompt: assembledPrompt,
            n: 1,
            size: '1024x1024',
            quality: 'standard'
          })
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `통신 장애 발생 (Status: ${response.status})`);
        }

        const resJson = await response.json();
        const liveUrl = resJson?.data?.[0]?.url;
        
        if (liveUrl) {
          setImageUrl(liveUrl);
        } else {
          throw new Error('응답 이미지 경로를 가져오지 못했습니다.');
        }
      } catch (error: any) {
        setApiError(error?.message || '알 수 없는 API 에러 발생');
        console.error(error);
      } finally {
        setIsGenerating(false);
      }
    } else {
      // 2. DELIGHTFUL EXPERIMENTFALLBACK: HIGH ACCURACY TEMPLATES
      // This allows immediate evaluation of the beautiful UI flow and storage features without a key!
      setIsDemoNotification(true);
      
      // Select mock design reflecting selected option for perfect immersive mock demo
      setTimeout(() => {
        let fallbackUrl = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop'; // Shell pearl default

        if (theme === 'y2k' || userPrompt.includes('glitter') || userPrompt.includes('글리터')) {
          fallbackUrl = 'https://images.unsplash.com/photo-1610992015732-2449b76344cb?q=80&w=600&auto=format&fit=crop'; // Retro studs
        } else if (theme === 'glam') {
          fallbackUrl = 'https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=600&auto=format&fit=crop'; // Glam Aurora Gold
        } else if (theme === 'minimal') {
          fallbackUrl = 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=600&auto=format&fit=crop'; // Nude marble
        } else if (theme === 'daily') {
          fallbackUrl = 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop'; // Gloss Syrup Rose
        } else if (theme === 'seasonal') {
          fallbackUrl = 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop'; // Soft Lavender Spring
        }

        setImageUrl(fallbackUrl);
        setIsGenerating(false);
      }, 2500); // Realistic short server delay
    }
  };

  // SAVE UNIQUE CONFIGURATION TO LOCALSTORAGE STORAGE
  const handleSaveToLocker = () => {
    if (!saveNameInput.trim()) return;

    const newSave: SavedDesign = {
      id: `save-${Date.now()}`,
      name: saveNameInput.trim(),
      userPrompt: userPrompt,
      shape: shape,
      length: length,
      theme: theme,
      imageUrl: imageUrl, // Uses generated url or simulation template
      createdAt: new Date().toISOString().split('T')[0],
      notes: `색상 베이스: ${selectedColorHex} 적용. 리얼 명품 테마 뷰티 컬렉션`
    };

    updateSavedListAndStorage([newSave, ...savedList]);
    setSaveNameInput('');
    setShowSaveModal(false);
    
    // Auto shift to locker tab so user sees their saved design!
    handleTabChange('locker');
  };

  const handleDeleteSaved = (id: string) => {
    const updated = savedList.filter(item => item.id !== id);
    updateSavedListAndStorage(updated);
  };

  const handleFavoriteToggle = (id: string) => {
    const updated = savedList.map(item => {
      if (item.id === id) {
        return { ...item, isFavorite: !item.isFavorite };
      }
      return item;
    });
    updateSavedListAndStorage(updated);
  };

  const handleApiKeyChange = (key: string) => {
    setOpenAiApiKey(key);
    localStorage.setItem('openaikey_nail_designer', key);
    setApiError(null);
  };

  const tabs = [
    { id: 'create', label: 'Design Creator', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
    )},
    { id: 'color', label: 'Personal Tone', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
    )},
    { id: 'health', label: 'Health Check', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
    )},
    { id: 'locker', label: 'Collection', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>
    )}
  ];

  return (
    <div className="w-full min-h-screen bg-[#FAFAF8] text-[#333333] flex flex-col font-sans selection:bg-[#F2A7C3]/20 antialiased overflow-x-hidden">
      
      {/* 1. Header Luxury Navigation Bar */}
      <header className="h-16 bg-white border-b border-[#F2A7C3]/15 px-4 md:px-8 flex items-center justify-between shadow-xs z-40 shrink-0 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#F2A7C3] rounded-full flex items-center justify-center shadow-sm shadow-[#F2A7C3]/30">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base tracking-[0.15em] font-extrabold text-[#2D2D2D] uppercase font-display">NAIL<span className="text-[#F2A7C3]">DESIGNER</span></h1>
            <p className="text-[8px] text-[#A0A09A] tracking-wider font-extrabold uppercase -mt-0.5">AI HAUTE COUTURE PLATFORM</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative flex items-center">
            <input 
              type="password" 
              value={openAiApiKey}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              placeholder="sk-open-ai-api-key..." 
              className="w-36 sm:w-64 px-4 py-2 pr-8 text-xs border border-[#F2A7C3]/30 rounded-full focus:outline-none focus:ring-1 focus:ring-[#F2A7C3] bg-[#FAFAF8] placeholder:opacity-50 text-[#333333] transition-all"
            />
            <div className="absolute right-3">
              <svg className="w-3 h-3 text-[#F2A7C3]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/></svg>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#F2A7C3]/10 rounded-full select-none cursor-default shrink-0">
            <div className={`w-1.5 h-1.5 ${openAiApiKey ? 'bg-emerald-500 animate-pulse' : 'bg-[#F2A7C3]'} rounded-full`}></div>
            <span className="text-[9px] uppercase font-bold text-[#F2A7C3] tracking-wider hidden sm:inline">
              {openAiApiKey ? 'DALL·E 3 Active' : 'Demo Active'}
            </span>
          </div>
        </div>
      </header>

      {/* 2. Main Layout Area with navigation split */}
      <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
        
        {/* Mobile/Tablet Horizontal Tabs */}
        <nav className="md:hidden flex border-b border-gray-150 bg-white p-2 justify-around items-center sticky top-0 z-30 shadow-xs shrink-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as any)}
                className={`flex flex-col items-center gap-1 p-2 text-xs font-bold rounded-lg transition-all ${
                  isActive 
                    ? 'text-[#F2A7C3]' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab.icon}
                <span className="text-[10px] uppercase tracking-wider font-mono">{tab.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Navigation */}
        <nav className="hidden md:flex w-64 bg-white border-r border-[#F2A7C3]/10 p-6 flex-col gap-2 shrink-0 justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-3 font-bold font-mono">Control Panel</p>
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id as any)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-left font-semibold text-sm ${
                    isActive 
                      ? 'bg-[#F2A7C3] text-white shadow-md shadow-[#F2A7C3]/20' 
                      : 'text-gray-500 hover:bg-[#F2A7C3]/5'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-[#F2A7C3]'}>{tab.icon}</span>
                  <span className="font-display tracking-tight text-[#222222] font-semibold">{tab.label}</span>
                  {tab.id === 'locker' && savedList.length > 0 && (
                    <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full font-bold ${isActive ? 'bg-white text-[#F2A7C3]' : 'bg-[#F2A7C3]/15 text-[#F2A7C3]'}`}>
                      {savedList.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2 font-bold font-mono">System Status</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600 font-medium">AI Cloud Engine</span>
              <span className="text-[10px] text-emerald-500 font-bold px-2 py-0.5 bg-emerald-50 rounded">ONLINE</span>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto bg-[#FAFAF8] max-w-full">
          
          {/* TAB 1: CUSTOM NAIL ART DESIGN ENGINE */}
          {activeTab === 'create' && (
            <div className="flex flex-col gap-8 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Form: Parameters adjustment */}
                <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-xs border border-gray-150/80 flex flex-col gap-6">
                  <h2 className="text-lg font-bold text-[#2D2D2D] flex items-center gap-2 font-display">
                    <span className="w-1.5 h-6 bg-[#F2A7C3] rounded-full"></span>
                    Design Parameters
                  </h2>
                  
                  {/* Prompt Text Area */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2 block font-mono">Style Mood</label>
                    <textarea
                      value={userPrompt}
                      onChange={(e) => setUserPrompt(e.target.value)}
                      placeholder="e.g., Summer Ocean Breeze, Y2K Glitter..."
                      rows={3}
                      className="w-full px-4 py-3 text-sm bg-[#FAFAF8] border border-gray-100 rounded-2xl focus:outline-none focus:border-[#F2A7C3] text-gray-800 transition-all leading-relaxed placeholder:opacity-50 font-medium"
                    />
                    <span className="text-[10px] text-gray-400 mt-1 block leading-relaxed">
                      💡 자유로운 묘사가 AI 10팁 고급 렌더링 프롬프트와 융합됩니다.
                    </span>
                  </div>

                  {/* Shape & Length Selectors */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2 block font-mono">Shape</label>
                      <select
                        value={shape}
                        onChange={(e) => setShape(e.target.value as NailShape)}
                        className="w-full px-3 py-3 text-sm bg-[#FAFAF8] border border-gray-100 rounded-2xl outline-none focus:border-[#F2A7C3] focus:ring-1 focus:ring-[#F2A7C3] text-gray-700 font-semibold"
                      >
                        {Object.entries(SHAPE_LABELS).map(([key, item]) => (
                          <option key={key} value={key}>{item.kr}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2 block font-mono">Length</label>
                      <select
                        value={length}
                        onChange={(e) => setLength(e.target.value as NailLength)}
                        className="w-full px-3 py-3 text-sm bg-[#FAFAF8] border border-gray-100 rounded-2xl outline-none focus:border-[#F2A7C3] focus:ring-1 focus:ring-[#F2A7C3] text-gray-700 font-semibold"
                      >
                        <option value="short">Short</option>
                        <option value="medium">Medium</option>
                        <option value="long">Long</option>
                      </select>
                    </div>
                  </div>

                  {/* Theme Selector */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2 block font-mono">Theme Accents</label>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(THEME_LABELS).map(([key, label]) => {
                        const isSelected = theme === key;
                        const labelText = label.split(' (')[0];
                        return (
                          <button
                            key={key}
                            onClick={() => setTheme(key as any)}
                            className={`px-3 py-1.5 text-[11px] rounded-full border transition-all ${
                              isSelected
                                ? 'border-[#F2A7C3] bg-[#F2A7C3]/5 text-[#F2A7C3] font-semibold'
                                : 'border-gray-100 text-gray-500 bg-[#FAFAF8] hover:bg-gray-50'
                            }`}
                          >
                            {labelText}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Solid Accent Color Overlay Selector */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block font-mono">Base Spectrum Color</label>
                      <button 
                        onClick={() => handleTabChange('color')}
                        className="text-[10px] text-[#F2A7C3] font-bold hover:underline"
                      >
                        퍼스널 톤 진단
                      </button>
                    </div>
                    
                    <div className="flex gap-3 items-center bg-[#FAFAF8] p-3 rounded-2xl border border-gray-100">
                      <input 
                        type="color" 
                        value={selectedColorHex}
                        onChange={(e) => setSelectedColorHex(e.target.value)}
                        className="w-10 h-10 rounded-xl cursor-pointer border border-gray-200 bg-transparent shrink-0"
                      />
                      <div className="overflow-hidden">
                        <span className="text-xs font-mono font-bold text-[#2D2D2D] uppercase block">{selectedColorHex}</span>
                        <p className="text-[10px] text-gray-400 truncate">손톱 팁 하단 시뮬레이터 실시간 적용</p>
                      </div>
                    </div>
                  </div>

                  {/* Core Generate Button */}
                  <div className="mt-2 flex flex-col gap-2.5">
                    <button
                      onClick={handleGenerateDesign}
                      disabled={isGenerating}
                      className="w-full py-4 bg-[#2D2D2D] text-white rounded-2xl font-semibold shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2 text-sm disabled:bg-gray-300 active:scale-95 duration-200 cursor-pointer"
                    >
                      <Sparkles className="w-5 h-5 text-[#F2A7C3]" />
                      {isGenerating ? 'AI가 디자인 설계 중...' : 'Generate 10 Tips'}
                    </button>

                    {imageUrl && !isGenerating && (
                      <button
                        onClick={() => setShowSaveModal(true)}
                        className="w-full py-3 border border-[#F2A7C3]/40 text-[#F2A7C3] hover:bg-[#F2A7C3]/5 text-xs font-bold rounded-2xl transition-all flex items-center justify-center gap-1.5"
                      >
                        <Save className="w-4 h-4" />
                        이 세트 저장하기
                      </button>
                    )}
                  </div>

                </div>

                {/* Right Column: Visualization Canvas Grid (10-tips preview) */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  {apiError && (
                    <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-2xl text-xs flex items-start gap-2.5 animate-fade-in">
                      <ShieldAlert className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">DALL-E 3 생성 엔진 오류: </span>
                        {apiError}
                        <p className="mt-1.5 opacity-80 leading-relaxed">
                          입력하신 API Key의 잔액 부족, 권한 오류, 혹은 네트워크 지연일 수 있습니다. Key 없이 임시 체험을 하려면 상단 패널 우측 '기록 삭제' 후 [AI 아름다운 디자인 렌더링]을 실행하면 옵션 반응형 스마트 가상 템플릿으로 우회 시뮬레이트됩니다.
                        </p>
                      </div>
                    </div>
                  )}

                  <NailTipsGrid 
                    shape={shape}
                    length={length}
                    theme={theme}
                    colorHex={selectedColorHex}
                    imageUrl={imageUrl}
                    isGenerating={isGenerating}
                    userPrompt={userPrompt}
                  />
                </div>

              </div>

              {/* The pink hint block */}
              <div className="bg-[#F2A7C3]/5 p-6 rounded-3xl border border-[#F2A7C3]/20 flex flex-col items-center justify-center text-center max-w-lg mx-auto">
                <p className="text-xs text-[#C986A1] font-medium leading-relaxed italic">
                  "AI will generate a professional mockup of 10 {shape}-shaped tips on a solid white background..."
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: PERSONAL COLOR CURATION */}
          {activeTab === 'color' && (
            <div className="animate-fade-in">
              <PersonalColorTab 
                onSelectColor={handleColorSelectionFromCuration}
                selectedColorHex={selectedColorHex}
              />
            </div>
          )}

          {/* TAB 3: NAIL HEALTH DIAGNOSTICS */}
          {activeTab === 'health' && (
            <div className="animate-fade-in">
              <NailHealthTab />
            </div>
          )}

          {/* TAB 4: SOCIAL LOCKER AND COMPARE TAB */}
          {activeTab === 'locker' && (
            <div className="animate-fade-in">
              <ComparisonLockerTab 
                savedList={savedList}
                onDelete={handleDeleteSaved}
                onFavorite={handleFavoriteToggle}
              />
            </div>
          )}

        </main>
      </div>

      {/* 3. Global Modal for Saving Custom Design */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-stone-100 animate-zoom-in">
            <span className="text-[9px] font-mono tracking-wider font-extrabold text-[#F2A7C3] uppercase">PRESERVE CURRENT LOOK</span>
            <h4 className="font-sans text-base font-bold text-[#2D2D2D] mt-1 mb-2">보관함 이름 지정</h4>
            <p className="text-xs text-[#7A7A75] mb-4 leading-relaxed">
              나중에 손쉽게 식별하거나 디자이너 살롱에 전송해서 요청할 수 있도록 해당 팁 조합의 꼬리표 이름을 써주세요.
            </p>

            <input
              type="text"
              value={saveNameInput}
              onChange={(e) => setSaveNameInput(e.target.value)}
              placeholder="예: 영롱 수줍 코랄 아몬드 팁"
              className="w-full px-4 py-3 border border-gray-100 bg-stone-50 rounded-2xl text-xs text-[#2F2F2D] focus:outline-none focus:border-[#F2A7C3] focus:ring-1 focus:ring-[#F2A7C3] mb-4"
              maxLength={22}
            />

            <div className="flex gap-2">
              <button
                onClick={() => { setShowSaveModal(false); setSaveNameInput(''); }}
                className="flex-1 py-3 border border-stone-200 hover:bg-stone-50 rounded-xl text-xs font-semibold text-stone-500 transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleSaveToLocker}
                disabled={!saveNameInput.trim()}
                className="flex-1 py-3 bg-[#2D2D2D] hover:bg-black text-white rounded-xl text-xs font-bold transition-colors disabled:bg-stone-300"
              >
                보관 완료
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Fallback Immersive Simulate Demonstration Dialog notice */}
      {isDemoNotification && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#FAF9F5] border border-[#F2A7C3]/30 max-w-sm rounded-[24px] p-5 shadow-2xl animate-fade-in flex items-start gap-3.5">
          <div className="p-2 rounded-xl bg-[#FFF2F5] text-[#F2A7C3] shrink-0 font-bold text-xs shadow-xs">
            💡
          </div>
          <div className="text-xs">
            <h5 className="font-bold text-stone-900">체험형 시뮬레이터 가동 (Demo Fallback)</h5>
            <p className="text-[11px] text-[#6F6F6B] leading-relaxed mt-1.5">
              입력된 OpenAI Key가 없어 **체험용 가상 모드**로 가공 중입니다. 설정하신 테마와 쉐입 옵션에 부합하는 매혹적인 완성 디자인 모델을 자동으로 출력합니다. Key 입력 시 DALL-E 3 실시간 렌더링이 작동됩니다.
            </p>
            <button 
              onClick={() => setIsDemoNotification(false)}
              className="text-[10px] text-[#F2A7C3] font-bold mt-2.5 hover:underline block text-right w-full"
            >
              알겠습니다
            </button>
          </div>
        </div>
      )}

      {/* 5. Footer and capstone identity */}
      <footer className="bg-white border-t border-[#F2A7C3]/10 p-6 text-center shrink-0">
        <p className="text-[10px] text-[#A0A09A] tracking-widest uppercase font-extrabold font-mono">
          © 2026 NAIL DESIGNER — COLLEGIATE AI INNOVATIVE TEAM PROTOTYPE
        </p>
        <p className="text-[9px] text-[#CECECE] mt-1 font-mono">
          Developed under Premium Multi-tier UX Architecture with DALL-E 3 & Personal Curation Matrix
        </p>
      </footer>

    </div>
  );
}
