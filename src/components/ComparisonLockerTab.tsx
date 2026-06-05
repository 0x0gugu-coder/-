import { useState } from 'react';
import { SavedDesign } from '../types';
import { PRESET_DESIGNS, SHAPE_LABELS, LENGTH_LABELS, THEME_LABELS } from '../data';
import { Heart, Calendar, Trash2, Contrast, Globe, Copy, Check, Sparkles, X, Share2, ClipboardCheck } from 'lucide-react';

interface ComparisonLockerTabProps {
  savedList: SavedDesign[];
  onDelete: (id: string) => void;
  onFavorite: (id: string) => void;
}

export default function ComparisonLockerTab({ savedList, onDelete, onFavorite }: ComparisonLockerTabProps) {
  const [selectedIdsForComparison, setSelectedIdsForComparison] = useState<string[]>([]);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [shareDesign, setShareDesign] = useState<SavedDesign | null>(null);
  const [salonName, setSalonName] = useState('올리 디자이너 살롱 청담');
  const [shareStyle, setShareStyle] = useState<'luxe' | 'retro' | 'polaroid'>('luxe');
  const [copied, setCopied] = useState(false);

  // Filter list of designs to show
  const hasItems = savedList.length > 0;

  // Toggle checklist for side-by-side comparison
  const handleToggleCompare = (id: string) => {
    setSelectedIdsForComparison(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      } else {
        if (prev.length >= 3) return prev; // limit to 3 max
        return [...prev, id];
      }
    });
  };

  const getComparedItems = () => {
    return savedList.filter(item => selectedIdsForComparison.includes(item.id));
  };

  const handleCopyRecipe = (item: SavedDesign) => {
    const textRecipe = `🛍️ [Nail Designer] 소셜 공유 및 레시피 보관함 🛍️
━━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ 네일 디자인 이름: ${item.name}
💅 쉐입 (Shape): ${SHAPE_LABELS[item.shape]?.kr || item.shape}
📏 길이 (Length): ${LENGTH_LABELS[item.length]}
🎨 테마 (Theme): ${THEME_LABELS[item.theme]}
💭 영감 프롬프트: "${item.userPrompt}"
📬 디바이스 매칭 메모: ${item.notes || '없음'}
📅 생성일자: ${item.createdAt}
🏫 지정 희망 살롱: ${salonName}
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Nail Designer AI platform - 대학교 IT 캡스톤 프로젝트`;

    navigator.clipboard.writeText(textRecipe).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div id="comparison-locker-tab" className="flex flex-col gap-8">
      
      {/* Upper Information Header */}
      <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">COMPARISON BOARD</span>
          <h3 className="font-sans text-xl font-medium text-[#2F2F2D] mt-1">소셜 보관함 및 동시 비교실</h3>
          <p className="text-xs text-[#7A7A75] mt-1 max-w-xl">
            생성한 아름다운 젤팁 목록을 로컬 스토리지에 자동 보관합니다. 최대 3개 항목을 동시 대조하여 본인 손에 맞는 최적의 디자인 스펙 차트를 확인하세요.
          </p>
        </div>

        <div className="flex gap-2">
          {selectedIdsForComparison.length > 0 && (
            <button
              onClick={() => setIsCompareMode(!isCompareMode)}
              className="px-4 py-2.5 bg-[#2F2F2D] text-white hover:bg-black rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Contrast className="w-4 h-4 text-[#F2A7C3]" />
              {isCompareMode ? '일반 리스트 보기' : `${selectedIdsForComparison.length}종 상세 비교 분석`}
            </button>
          )}

          {selectedIdsForComparison.length > 0 && !isCompareMode && (
            <button
              onClick={() => setSelectedIdsForComparison([])}
              className="px-3.5 py-2.5 border border-[#ECEBE5] text-stone-600 hover:bg-gray-50 rounded-lg text-xs transition-colors"
            >
              선택 해제
            </button>
          )}
        </div>
      </div>

      {/* COMPARATIVE GRID DRAWER: Displays side-by-side specs when clicked */}
      {isCompareMode && selectedIdsForComparison.length > 0 && (
        <div className="bg-[#FAF9F5] border border-dashed border-[#D9D9CC] rounded-3xl p-6 md:p-8 shadow-inner animate-fade-in">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#ECEBE5]">
            <h4 className="font-sans text-lg font-bold text-[#2F2F2D] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#F2A7C3]" />
              고해상도 다차원 매칭 테이블
            </h4>
            <button 
              onClick={() => setIsCompareMode(false)}
              className="text-xs font-semibold text-[#F2A7C3] hover:underline"
            >
              대조표 닫기
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getComparedItems().map((item) => (
              <div key={item.id} className="bg-white border border-[#E9E9DE] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                
                {/* Visual Header */}
                <div className="relative aspect-video bg-gray-100 overflow-hidden">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent flex items-end p-4">
                    <h5 className="text-sm font-bold text-white tracking-wide truncate">{item.name}</h5>
                  </div>
                </div>

                {/* Technical specs matching list */}
                <div className="p-5 flex flex-col gap-4 text-xs">
                  <div className="grid grid-cols-3 pb-3 border-b border-stone-100">
                    <span className="text-stone-400 font-mono">SHAPE</span>
                    <span className="col-span-2 font-bold text-[#2F2F2D]">{SHAPE_LABELS[item.shape]?.kr}</span>
                  </div>

                  <div className="grid grid-cols-3 pb-3 border-b border-stone-100">
                    <span className="text-stone-400 font-mono">LENGTH</span>
                    <span className="col-span-2 font-bold text-[#2F2F2D]">{LENGTH_LABELS[item.length]}</span>
                  </div>

                  <div className="grid grid-cols-3 pb-3 border-b border-stone-100">
                    <span className="text-stone-400 font-mono">THEME</span>
                    <span className="col-span-2 font-bold text-[#2F2F2D]">{THEME_LABELS[item.theme]}</span>
                  </div>

                  <div className="grid grid-cols-3 pb-3 border-b border-stone-100 font-sans">
                    <span className="text-stone-400">프롬프트</span>
                    <span className="col-span-2 text-stone-600 line-clamp-3 leading-relaxed" title={item.userPrompt}>
                      "{item.userPrompt}"
                    </span>
                  </div>

                  {item.notes && (
                    <div className="bg-[#FAF9F6] p-3 rounded-lg border border-[#ECEBE5]">
                      <span className="text-[10px] uppercase tracking-wider text-[#F2A7C3] font-bold block mb-1">DESIGNMEMO</span>
                      <p className="text-[11px] text-[#555552] leading-relaxed italic">{item.notes}</p>
                    </div>
                  )}
                </div>

                {/* Lower Action buttons */}
                <div className="px-5 py-4 bg-[#FDFDFC] border-t border-stone-100 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400 font-mono flex items-center gap-1">
                    <Calendar className="w-3" />
                    {item.createdAt}
                  </span>

                  <button
                    onClick={() => setShareDesign(item)}
                    className="px-3 py-1.5 bg-[#FAF1ECEF] bg-[#FFF2F5] text-[#F2A7C3] hover:bg-[#F2A7C3] hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    레시피공유
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* STANDARD BOARD LIST */}
      {!isCompareMode && (
        <>
          {!hasItems ? (
            <div className="bg-white border border-[#E9E9DE] rounded-3xl py-16 text-center text-[#7A7A75]">
              <div className="w-16 h-16 bg-[#FDF2F5] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#ECEBE6]">
                <Heart className="w-8 h-8 text-[#F2A7C3] opacity-45" />
              </div>
              <h4 className="font-sans text-lg font-bold text-[#3D3D3A]">저장된 디자인이 비어 있습니다</h4>
              <p className="text-xs text-[#9E9E96] mt-2 max-w-sm mx-auto leading-relaxed">
                1번 탭에서 본인만의 AI 프롬프트를 입력하고 네일팁 이미지를 생성하신 후, <span className="font-bold text-[#F2A7C3]">[이 네일아트 로컬 보관함 저장]</span>을 누르시면 여기에 차곡차곡 스택으로 쌓이게 됩니다.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {savedList.map((item) => {
                const isSelectedForCompare = selectedIdsForComparison.includes(item.id);
                return (
                  <div 
                    key={item.id} 
                    className={`bg-white border rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#D9D9CC] transition-all relative ${
                      isSelectedForCompare ? 'ring-2 ring-[#F2A7C3] border-transparent' : 'border-[#E9E9DE]'
                    }`}
                  >
                    {/* Visual Card Image */}
                    <div className="aspect-square relative overflow-hidden bg-stone-100">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]" referrerPolicy="no-referrer" />
                      
                      {/* Top Action elements overlay */}
                      <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
                        {/* Selector check box for comparison */}
                        <label className="flex items-center gap-1.5 px-2.5 py-1.5 bg-black/55 backdrop-blur-md rounded-lg text-white text-[10px] font-bold cursor-pointer hover:bg-black/75 transition-colors">
                          <input 
                            type="checkbox" 
                            checked={isSelectedForCompare}
                            onChange={() => handleToggleCompare(item.id)}
                            className="rounded text-[#F2A7C3] focus:ring-[#F2A7C3] border-gray-300 w-3.5 h-3.5"
                          />
                          비교 추가 {isSelectedForCompare && '★'}
                        </label>

                        {/* Favorite Heart Button */}
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => onFavorite(item.id)}
                            className="p-1.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-[#F2A7C3] shadow-sm transition-colors"
                          >
                            <Heart className={`w-4 h-4 ${item.isFavorite ? 'fill-[#F2A7C3]' : ''}`} />
                          </button>
                          
                          <button
                            onClick={() => onDelete(item.id)}
                            className="p-1.5 rounded-full bg-white/80 hover:bg-red-50 hover:text-red-600 backdrop-blur-md text-stone-500 shadow-sm transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Lower description gradient overlay */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 pt-10 flex flex-col justify-end text-white">
                        <span className="text-[9px] font-mono font-bold tracking-widest text-[#F2A7C3] uppercase">
                          {THEME_LABELS[item.theme]}
                        </span>
                        <h4 className="font-sans text-base font-bold truncate mt-1">{item.name}</h4>
                        <p className="text-[10px] text-white/70 line-clamp-1 mt-1">"{item.userPrompt}"</p>
                      </div>
                    </div>

                    {/* Specific Technical specs in footer card */}
                    <div className="p-4 bg-[#FDFDFC] border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                      <div className="flex items-center gap-2">
                        <span className="bg-stone-100 text-[#3D3D3A] font-mono px-1.5 py-0.5 rounded text-[10px] font-semibold">
                          {item.shape.toUpperCase()}
                        </span>
                        <span className="bg-stone-100 text-[#3D3D3A] font-mono px-1.5 py-0.5 rounded text-[10px] font-semibold">
                          {item.length.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setShareDesign(item)}
                          className="px-2.5 py-1 rounded bg-[#FFF2F5] text-[#F2A7C3] hover:bg-[#F2A7C3] hover:text-white transition-colors text-[10px] font-bold"
                        >
                          레시피 북
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* SHARING RECIPE DETAIL MODAL: SIMULATION PLATES */}
      {shareDesign && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-100 animate-zoom-in relative">
            
            {/* Modal Header bar */}
            <div className="p-5 bg-[#FAF9F5] border-b border-[#EBEBE2] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#F2A7C3]" />
                <h4 className="font-sans text-base font-bold text-[#2F2F2D]">디자이너 살롱 네일 레시피 발급</h4>
              </div>
              <button 
                onClick={() => { setShareDesign(null); setCopied(false); }}
                className="p-1 hover:bg-stone-200 rounded-full transition-colors text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-5 overflow-y-auto max-h-[75vh]">
              
              {/* Selector Style Themes */}
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold block mb-2">CHOOSE EXPORT STYLE</span>
                <div className="grid grid-cols-3 gap-2">
                  {['luxe', 'retro', 'polaroid'].map((style) => (
                    <button
                      key={style}
                      onClick={() => setShareStyle(style as any)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border capitalize transition-all ${
                        shareStyle === style
                          ? 'bg-[#F2A7C3] text-white border-transparent'
                          : 'bg-stone-50 border-[#E9E9DE] text-stone-600 hover:bg-white'
                      }`}
                    >
                      {style === 'luxe' ? '클래식 명품 (Luxe)' : style === 'retro' ? '사이버 레트로 (Y2K)' : '클린 폴라로이드'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Salon name editor */}
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold block mb-1">DESIGNATED SALON (연동 희망 살롱)</label>
                <input 
                  type="text" 
                  value={salonName}
                  onChange={(e) => setSalonName(e.target.value)}
                  placeholder="예: 올리 네일스튜디오 본점, 네일 아뜰리에 등"
                  className="w-full px-3 py-2 border border-[#ECEBE5] bg-white rounded-xl text-xs text-[#2F2F2D] focus:outline-[#F2A7C3]"
                />
              </div>

              {/* Certificate Canvas Mock styling */}
              <div className={`p-6 rounded-2xl border transition-all duration-500 ${
                shareStyle === 'luxe' 
                  ? 'bg-stone-950 text-[#E6CAA8] border-[#E6CAA8]/30 font-serif' 
                  : shareStyle === 'retro'
                  ? 'bg-gradient-to-br from-[#120C1F] via-[#2F1F45] to-[#140F30] text-[#00F3FF] border-[#00F3FF]/40 font-mono'
                  : 'bg-[#FAFAF8] text-stone-800 border-stone-200 shadow-sm'
              }`}>
                <div className="text-center border-b border-white/10 pb-4 mb-4">
                  <span className={`text-[10px] uppercase tracking-widest ${shareStyle === 'luxe' ? 'text-[#E6CAA8]' : shareStyle === 'retro' ? 'text-[#FF007A]' : 'text-[#F2A7C3]'}`}>
                    💅 SALON RECIPE SPECIFICATION
                  </span>
                  <h3 className="text-lg font-bold mt-1">{shareDesign.name}</h3>
                  <p className="text-[10px] opacity-60 font-sans mt-0.5">{salonName}</p>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-white/10 shadow-md">
                    <img src={shareDesign.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="text-[11px] flex flex-col gap-1.5 font-sans">
                    <div>
                      <span className="opacity-60 inline-block w-16">SHAPE :</span>
                      <span className="font-bold">{SHAPE_LABELS[shareDesign.shape]?.kr}</span>
                    </div>
                    <div>
                      <span className="opacity-60 inline-block w-16">LENGTH :</span>
                      <span className="font-semibold">{LENGTH_LABELS[shareDesign.length]}</span>
                    </div>
                    <div>
                      <span className="opacity-60 inline-block w-16">THEME :</span>
                      <span className="font-semibold">{THEME_LABELS[shareDesign.theme]}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 text-[10px] leading-relaxed opacity-80">
                  <p className="italic font-sans">"{shareDesign.userPrompt}"</p>
                  <p className="mt-2 text-right opacity-50 font-mono">CODE: AI-ND-{shareDesign.id.slice(0, 5).toUpperCase()}</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopyRecipe(shareDesign)}
                  className="flex-1 py-3 bg-[#2F2F2D] text-white hover:bg-black rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
                >
                  {copied ? (
                    <>
                      <ClipboardCheck className="w-4 h-4 text-emerald-300 animate-bounce" />
                      레시피 복사 완료 !
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#F2A7C3]" />
                      살롱용 스마트 텍스트 클립복사
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
