import { NailShape, NailLength, NailStyleTheme } from '../types';
import { Sparkles, Eye, Download, Info } from 'lucide-react';
import { SHAPE_LABELS } from '../data';

interface NailTipsGridProps {
  shape: NailShape;
  length: NailLength;
  theme: NailStyleTheme;
  colorHex: string;
  imageUrl: string;
  isGenerating: boolean;
  userPrompt: string;
}

export default function NailTipsGrid({
  shape,
  length,
  theme,
  colorHex,
  imageUrl,
  isGenerating,
  userPrompt
}: NailTipsGridProps) {
  
  // Custom height/scale based on nail length
  const lengthHeights = {
    short: 'h-16 md:h-20',
    medium: 'h-24 md:h-28',
    long: 'h-32 md:h-36'
  };

  // Border radius / clip paths simulating actual professional nail contours
  const getShapeClasses = (s: NailShape) => {
    switch (s) {
      case 'round':
        return 'rounded-t-[45%] rounded-b-[15%]';
      case 'square':
        return 'rounded-t-[6px] rounded-b-[6px]';
      case 'oval':
        return 'rounded-t-[50%] rounded-b-[25%]';
      case 'almond':
        return 'rounded-t-[80%_100%] rounded-b-[20%]';
      case 'stiletto':
        return 'rounded-t-[100%_150%] rounded-b-[15%]';
      case 'ballerina':
        return 'rounded-t-[15px_8px] rounded-b-[8px]';
      default:
        return 'rounded-t-[50%] rounded-b-[20%]';
    }
  };

  const getShapeName = (s: NailShape) => {
    return SHAPE_LABELS[s]?.kr || s;
  };

  // Generate 10 array slots representing top and bottom rows
  const topTips = [1, 2, 3, 4, 5];
  const bottomTips = [6, 7, 8, 9, 10];

  return (
    <div id="nail-tips-grid-container" className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">PREVIEW CANVAS</span>
          <h3 className="font-sans text-xl font-medium text-[#2F2F2D] mt-1">10-Tip Signature Display</h3>
          <p className="text-xs text-[#7A7A75] mt-1">
            선택한 {getShapeName(shape)} 쉐입과 {length === 'short' ? '숏' : length === 'medium' ? '미디엄' : '롱'} 물리 모델을 결합한 시뮬레이션입니다.
          </p>
        </div>

        {/* Selected specifications tags */}
        <div className="flex flex-wrap gap-2 mt-3 md:mt-0">
          <span className="px-3 py-1 bg-white text-[11px] text-[#555552] rounded-full border border-[#E9E9DE] font-medium uppercase font-mono shadow-sm">
            {shape}
          </span>
          <span className="px-3 py-1 bg-white text-[11px] text-[#555552] rounded-full border border-[#E9E9DE] font-medium uppercase font-mono shadow-sm">
            {length}
          </span>
          <span className="px-3 py-1 bg-white text-[11px] text-[#555552] rounded-full border border-[#E9E9DE] font-medium uppercase font-mono shadow-sm">
            {theme}
          </span>
        </div>
      </div>

      {/* Main Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Premium 3D-Like Pure Color and Texture Simulation */}
        <div className="lg:col-span-5 bg-white border border-[#F0EFEA] rounded-2xl p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#F2A7C3]" />
              <h4 className="text-xs font-semibold tracking-wider text-[#3D3D3A] uppercase">Physical Simulator</h4>
            </div>
            <p className="text-xs text-[#6F6F6B] leading-relaxed mb-6">
              선택한 톤 컬러인 <span className="font-semibold text-gray-800">{colorHex}</span> 색상을 기반으로 연출된 살롱 고광택 볼륨 젤 탑 디자인입니다.
            </p>
          </div>

          <div className="flex flex-col gap-6 justify-center py-6">
            {/* Top row of 5 tips */}
            <div className="flex justify-around items-end h-36 border-b border-dashed border-[#ECEBE6] pb-6">
              {topTips.map((idx) => (
                <div key={idx} className="flex flex-col items-center gap-1 group">
                  <span className="text-[9px] font-mono text-[#A8A8A1] opacity-70">T0{idx}</span>
                  <div 
                    className={`w-10 sm:w-12 md:w-14 transition-all duration-500 ease-out shadow-lg hover:scale-110 cursor-pointer overflow-hidden relative ${getShapeClasses(shape)} ${lengthHeights[length]}`}
                    style={{ 
                      backgroundColor: colorHex,
                      boxShadow: `inset -4px -6px 12px rgba(0,0,0,0.25), inset 4px 6px 10px rgba(255,255,255,0.35), 0 10px 15px -3px rgba(0,0,0,0.1)` 
                    }}
                  >
                    {/* Gloss Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-black/20 pointer-events-none" />
                    {/* Nail Highlight glare line */}
                    <div className="absolute top-1 left-2 w-1.5 h-[80%] bg-white/35 rounded-full pointer-events-none filter blur-[0.5px]" />
                    
                    {/* Subtle motif if a generated image or pattern is loaded */}
                    {imageUrl && (
                      <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom row of 5 tips */}
            <div className="flex justify-around items-end h-36">
              {bottomTips.map((idx) => (
                <div key={idx} className="flex flex-col items-center gap-1 group">
                  <span className="text-[9px] font-mono text-[#A8A8A1] opacity-70">T{idx}</span>
                  <div 
                    className={`w-10 sm:w-12 md:w-14 transition-all duration-500 ease-out shadow-lg hover:scale-110 cursor-pointer overflow-hidden relative ${getShapeClasses(shape)} ${lengthHeights[length]}`}
                    style={{ 
                      backgroundColor: colorHex,
                      boxShadow: `inset -4px -6px 12px rgba(0,0,0,0.25), inset 4px 6px 10px rgba(255,255,255,0.35), 0 10px 15px -3px rgba(0,0,0,0.1)` 
                    }}
                  >
                    {/* Gloss Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-black/20 pointer-events-none" />
                    {/* Glare Line */}
                    <div className="absolute top-1 left-2 w-1.5 h-[80%] bg-white/35 rounded-full pointer-events-none filter blur-[0.5px]" />
                    
                    {imageUrl && (
                      <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] text-center text-[#9E9E96] mt-4 flex items-center justify-center gap-1">
            <Info className="w-3 h-3" />
            각 손톱 팁을 마우스 오버하여 정교한 입체 광택 볼륨감을 확인하세요.
          </div>
        </div>

        {/* Right Column: AI Generated DALL-E Artistic Canvas */}
        <div className="lg:col-span-7 bg-white border border-[#F0EFEA] rounded-2xl p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F2A7C3]" />
                <h4 className="text-xs font-semibold tracking-wider text-[#3D3D3A] uppercase">AI ARTISTIC CANVAS</h4>
              </div>

              {imageUrl && !isGenerating && (
                <a 
                  href={imageUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-xs text-[#F2A7C3] hover:text-[#e089aa] transition-colors flex items-center gap-1 font-medium"
                >
                  <Eye className="w-3.5 h-3.5" />
                  원본보기
                </a>
              )}
            </div>

            {/* Prompt description banner */}
            <div className="bg-[#FAF9F6] border border-[#ECEBE5] rounded-xl p-3 mb-6">
              <p className="text-[11px] text-[#7A7A75] font-mono leading-relaxed">
                <span className="font-bold text-[#F2A7C3]">PROMPT SENT : </span>
                A professional beauty product mockup of 10 {shape}-shaped nail tips arranged in two horizontal rows (5 on top, 5 on bottom) against a clean, plain solid white background. No hands, no skin. Design: {userPrompt || 'Default Theme'} with {theme} vibes.
              </p>
            </div>
          </div>

          {/* Image Display Plate */}
          <div className="relative aspect-video w-full rounded-xl bg-[#FCFAF7] border border-[#ECECE6] overflow-hidden flex items-center justify-center">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center gap-4 text-[#7A7A75]">
                {/* Custom Elegant Spinner */}
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 rounded-full border-2 border-[#F2A7C3]/20" />
                  <div className="absolute inset-0 rounded-full border-2 border-t-[#F2A7C3] animate-spin" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-[#4A4A45] animate-pulse">DALL-E 3 고화질 10팁 렌더링 중...</p>
                  <p className="text-[10px] text-[#A0A09A] mt-1">평균 3~7초 가량 소요되며, 완벽한 화이트 정렬 구도가 빌드됩니다.</p>
                </div>
              </div>
            ) : imageUrl ? (
              <img 
                src={imageUrl} 
                alt="AI Generated Nail Design" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="text-center p-8 flex flex-col items-center">
                <div className="w-12 h-12 bg-[#FBF2F5] rounded-full flex items-center justify-center mb-3">
                  <Sparkles className="w-6 h-6 text-[#F2A7C3]" />
                </div>
                <p className="text-xs font-medium text-[#4A4A45]">아직 생성된 AI 디자인 캔버스가 없습니다</p>
                <p className="text-[10px] text-[#9E9E96] mt-1 max-w-sm">
                  좌측 세부 옵션과 테마를 설정하신 후 [AI 아름다운 디자인 렌더링] 버튼을 누르면 이 자리에 DALL-E 3 명품 화장품 룩북 분위기의 고해상도 이미지가 출력됩니다.
                </p>
              </div>
            )}
          </div>

          {/* Quick Disclaimer */}
          <p className="text-[10px] text-[#A0A09A] mt-4 leading-relaxed bg-[#FDFDFC] p-3 rounded-lg border border-[#F2F1EC]">
            💡 **DALL-E 3 가이드라인 편향 고정 프롬프트 적용 완료:** 뒷배경 손가락 피부 자국을 완벽하게 소거하고 전천후 10개의 독립 젤팁을 사각 크레이트에 올려 배치하는 전문 살롱 뷰티 프레이밍을 사후 지시어로 자동 세팅하고 있습니다.
          </p>
        </div>

      </div>
    </div>
  );
}
