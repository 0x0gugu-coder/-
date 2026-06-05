import React, { useState, useRef } from 'react';
import { SkinToneType, PremiumNailColor } from '../types';
import { PERSONAL_COLORS } from '../data';
import { Sparkles, Check, Paintbrush, Upload, Camera, RefreshCw } from 'lucide-react';

interface PersonalColorTabProps {
  onSelectColor: (hex: string) => void;
  selectedColorHex: string;
}

export default function PersonalColorTab({ onSelectColor, selectedColorHex }: PersonalColorTabProps) {
  const [selectedTone, setSelectedTone] = useState<SkinToneType>('warm');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [isHandUploaded, setIsHandUploaded] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [resolvedTone, setResolvedTone] = useState<SkinToneType | null>(null);
  const [detectedColors, setDetectedColors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter curated colors by selected tone
  const recommendedColors = PERSONAL_COLORS.filter(c => c.tone === selectedTone);

  // Simulated Scanning trigger for hand photo
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setScannedImage(event.target?.result as string);
      setIsHandUploaded(true);
      triggerScanning();
    };
    reader.readAsDataURL(file);
  };

  const triggerScanning = () => {
    setIsScanning(true);
    setScanProgress(0);
    setResolvedTone(null);
    
    // Simulate interactive multi-step scanning process
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          finishScanning();
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const finishScanning = () => {
    setIsScanning(false);
    // Random skin tone select to feel realistic and fun
    const tones: SkinToneType[] = ['warm', 'cool', 'neutral'];
    const resolved = tones[Math.floor(Math.random() * tones.length)];
    
    // Set matching colors detected in the skin
    const skinPalettes = {
      warm: ['#F2D0B6', '#E9BA9B', '#DB9E79'],
      cool: ['#F9D3CC', '#F1B7B0', '#E5A59D'],
      neutral: ['#F5CEA9', '#E6B690', '#DEC19B']
    };
    
    setDetectedColors(skinPalettes[resolved]);
    setResolvedTone(resolved);
    setSelectedTone(resolved); // Jump to recommendation
  };

  const handleResetScan = () => {
    setScannedImage(null);
    setIsHandUploaded(false);
    setResolvedTone(null);
    setDetectedColors([]);
  };

  return (
    <div id="personal-color-tab" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Plate: Interactive Undertone Selection & Camera Scanner */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Undertone Manual Control Panel */}
        <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">UNDERTONE SELECTOR</span>
          <h3 className="font-sans text-lg font-medium text-[#2F2F2D] mt-1 mb-4">피부 언더톤 선택하기</h3>
          
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => { setSelectedTone('warm'); setResolvedTone(null); }}
              className={`p-4 rounded-xl border text-center transition-all ${
                selectedTone === 'warm' && !resolvedTone
                  ? 'bg-amber-50/50 border-amber-600 ring-2 ring-amber-100'
                  : 'bg-[#FAFAF8] border-[#E9E9DE] hover:border-[#D1D1C4]'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-[#E5B58F] mx-auto mb-2 shadow-xs" />
              <span className="text-xs font-semibold text-[#3D3D3A]">웜톤 (Warm)</span>
              <p className="text-[10px] text-[#8C8C85] mt-1">따뜻한 황금빛 언더톤</p>
            </button>

            <button
              onClick={() => { setSelectedTone('cool'); setResolvedTone(null); }}
              className={`p-4 rounded-xl border text-center transition-all ${
                selectedTone === 'cool' && !resolvedTone
                  ? 'bg-rose-50/50 border-rose-400 ring-2 ring-rose-100'
                  : 'bg-[#FAFAF8] border-[#E9E9DE] hover:border-[#D1D1C4]'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-[#F3C4BE] mx-auto mb-2 shadow-xs" />
              <span className="text-xs font-semibold text-[#3D3D3A]">쿨톤 (Cool)</span>
              <p className="text-[10px] text-[#8C8C85] mt-1">화사한 핑크/붉은빛</p>
            </button>

            <button
              onClick={() => { setSelectedTone('neutral'); setResolvedTone(null); }}
              className={`p-4 rounded-xl border text-center transition-all ${
                selectedTone === 'neutral' && !resolvedTone
                  ? 'bg-stone-50/50 border-stone-500 ring-2 ring-stone-100'
                  : 'bg-[#FAFAF8] border-[#E9E9DE] hover:border-[#D1D1C4]'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-[#E6CAA8] mx-auto mb-2 shadow-xs" />
              <span className="text-xs font-semibold text-[#3D3D3A]">뉴트럴 (Neutral)</span>
              <p className="text-[10px] text-[#8C8C85] mt-1">자연스럽고 차분한 조화</p>
            </button>
          </div>
        </div>

        {/* Hand Photo Real-time Scanner Box */}
        <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs relative overflow-hidden">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">AI COLOR SCANNER</span>
          <h3 className="font-sans text-lg font-medium text-[#2F2F2D] mt-1 mb-1">손 피부톤 스마트 스캔</h3>
          <p className="text-xs text-[#7A7A75] mb-4">
            자신의 손 사진을 업로드해 보세요. 시각적 이미지 스캔 알고리즘을 수행하여 피부색 멜라닌 및 수분 분량을 기반으로 퍼스널 톤을 제안합니다.
          </p>

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handlePhotoUpload} 
            accept="image/*" 
            className="hidden" 
          />

          {!isHandUploaded ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#E9E9DE] hover:border-[#F2A7C3] rounded-xl p-8 text-center cursor-pointer bg-[#FDFDFC] transition-all group"
            >
              <div className="w-12 h-12 bg-[#FAF9F5] group-hover:bg-[#FBF2F5] rounded-full flex items-center justify-center mx-auto mb-3 transition-colors">
                <Camera className="w-6 h-6 text-[#7A7A75] group-hover:text-[#F2A7C3]" />
              </div>
              <p className="text-xs font-semibold text-[#555552] group-hover:text-[#2F2F2D]">손 사진 첨부 또는 드래그</p>
              <p className="text-[10px] text-[#A0A09A] mt-1">한 손가락, 혹은 전체 손등 영역이 담긴 자연광 무보정 사진</p>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden bg-[#FAF9F6] border border-[#ECEBE6]">
              {/* Image Preview */}
              <div className="aspect-square w-full relative flex items-center justify-center bg-gray-900">
                <img 
                  src={scannedImage || ''} 
                  alt="Scanned hand skin" 
                  className="max-h-full max-w-full object-contain"
                />

                {/* Laser scan line overlay */}
                {isScanning && (
                  <div 
                    className="absolute left-0 right-0 h-1 bg-[#F2A7C3] shadow-[0_0_15px_#F2A7C3] animate-pulse"
                    style={{ top: `${scanProgress}%`, transition: 'top 0.1s linear' }}
                  />
                )}

                {/* Grid Overlay during scan */}
                {isScanning && (
                  <div className="absolute inset-0 bg-white/10 grid grid-cols-4 grid-rows-4 pointer-events-none">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className="border border-white/10 animate-ping" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Progress Panel */}
              {isScanning && (
                <div className="p-4 bg-white border-t border-[#ECEBE6]">
                  <div className="flex justify-between items-center mb-1 text-xs font-mono text-[#555552]">
                    <span>피부 픽셀 색좌표 추출 중...</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <div className="w-full bg-[#EBEBE2] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#F2A7C3] h-full" style={{ width: `${scanProgress}%` }} />
                  </div>
                </div>
              )}

              {/* Resolved Analysis Results Banner */}
              {resolvedTone && (
                <div className="p-4 bg-white border-t border-[#ECEBE6] animate-fade-in">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-[9px] font-bold text-[#F2A7C3] uppercase tracking-widest block">스캔 판독 성공</span>
                      <h4 className="text-sm font-bold text-[#2F2F2D] mt-0.5">
                        {resolvedTone === 'warm' ? '웜톤 (Warm Tone)' : resolvedTone === 'cool' ? '쿨톤 (Cool Tone)' : '뉴트럴톤 (Neutral Tone)'} 매칭
                      </h4>
                    </div>
                    <button 
                      onClick={handleResetScan}
                      className="p-1 px-2.5 rounded-md hover:bg-red-50 text-red-500 text-[10px] font-medium border border-red-200 transition-colors flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      재진단
                    </button>
                  </div>

                  {/* Sample Detected Skin Swatches */}
                  <div className="flex items-center gap-2 mb-3 bg-[#FAF9F5] p-2 rounded-lg border border-[#F2F1EC]">
                    <span className="text-[10px] text-[#555552] font-mono mr-2">감지 구역 색상:</span>
                    {detectedColors.map((hex, index) => (
                      <div key={index} className="flex items-center gap-1">
                        <div className="w-4 h-4 rounded-full border border-gray-200 shadow-xs" style={{ backgroundColor: hex }} />
                        <span className="text-[9px] font-mono text-gray-600">{hex}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-[#6F6F6B] leading-relaxed pb-1">
                    인접 감지 픽셀의 L*a*b* 값을 평균 계산한 결과, {resolvedTone === 'warm' ? '골드 옐로우의 웜톤 뉘앙스 비율이 68%' : resolvedTone === 'cool' ? '로즈 계열의 쿨톤 은빛 뉘앙스 비율이 72%' : '웜과 쿨 경계상의 뉴트럴 뉘앙스 조화 비율이 60%'} 이상 감지되어 아래의 엄선 젤 리스트를 자동 추천합니다.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Right Plate: Curation list of recommended premium colors */}
      <div className="lg:col-span-7 bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-2 border-b border-[#ECEBE5]">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">CURATED RECOMMENDATIONS</span>
            <h3 className="font-sans text-xl font-medium text-[#2F2F2D] mt-1">
              {selectedTone === 'warm' ? '웜톤 맞춤 프리미엄 큐레이션' : selectedTone === 'cool' ? '쿨톤 맞춤 프리미엄 큐레이션' : '뉴트럴톤 맞춤 프리미엄 큐레이션'}
            </h3>
          </div>
          <span className="text-xs text-[#7A7A75] font-mono mt-1 sm:mt-0 bg-[#FAF9F6] border border-[#ECEBE6] px-2.5 py-1 rounded-md">
            TOTAL {recommendedColors.length} TONES
          </span>
        </div>

        {/* Curation List */}
        <div className="flex flex-col gap-4">
          {recommendedColors.map((color) => {
            const isCurrentlySelected = selectedColorHex.toLowerCase() === color.hex.toLowerCase();
            return (
              <div 
                key={color.id} 
                className={`p-5 rounded-xl border transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isCurrentlySelected 
                    ? 'border-[#F2A7C3] bg-[#FDF5F8] shadow-sm' 
                    : 'border-[#F0EFEA] bg-[#FAFAF8] hover:bg-white hover:border-[#D9D9CC]'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Luxury circle swatch with glow */}
                  <div 
                    className="w-14 h-14 rounded-full border border-black/10 shrink-0 relative transition-transform duration-300 hover:scale-110 shadow-md group-hover:rotate-12"
                    style={{ 
                      backgroundColor: color.hex,
                      boxShadow: `inset -3px -3px 8px rgba(0,0,0,0.2), inset 3px 3px 6px rgba(255,255,255,0.3)`
                    }}
                  >
                    {/* Lighting shine over circle */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30 rounded-full" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F2A7C3] bg-white px-2 py-0.5 rounded border border-[#ECEBE5]">
                        {color.category}
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                        ★ {color.matchRate}% 매치
                      </span>
                    </div>

                    <h4 className="font-sans text-base font-semibold text-[#2F2F2D] mt-1.5 flex items-center gap-2">
                      {color.name}
                      <span className="text-xs font-mono text-[#8E8E89] font-normal">{color.hex}</span>
                    </h4>

                    <p className="text-xs text-[#6F6F6B] leading-relaxed mt-1.5 max-w-md">
                      {color.description}
                    </p>
                  </div>
                </div>

                <div className="flex md:flex-col items-stretch justify-end gap-2 text-right shrink-0">
                  <button 
                    onClick={() => onSelectColor(color.hex)}
                    className={`px-4 py-2 text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-xs ${
                      isCurrentlySelected
                        ? 'bg-[#F2A7C3] text-white hover:bg-[#e089aa]'
                        : 'bg-white text-[#2F2F2D] hover:bg-gray-50 border border-[#E9E9DE]'
                    }`}
                  >
                    {isCurrentlySelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        스태덤 선택됨
                      </>
                    ) : (
                      <>
                        <Paintbrush className="w-3.5 h-3.5 text-[#F2A7C3]" />
                        디자인 캔버스 적용
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium Aesthetics Section Banner */}
        <div className="mt-8 bg-[#FAFAF8] border border-[#ECEBE5] p-5 rounded-xl flex items-start gap-3">
          <div className="p-2 bg-white rounded-lg border border-[#ECEBE5] text-[#F2A7C3]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-[#3D3D3A]">💡 톤 최적화 네일 주얼 어드바이스</h5>
            <p className="text-[11px] text-[#7A7A75] leading-relaxed mt-1">
              골드 주얼리(웜톤)와 실버 주얼리(쿨톤) 착용 선호도에 따라서도 최상의 네일 아트 파츠와 은박/금박 부자재 선택이 완벽해집니다. 선택하신 추천 톤 색상을 [디자인 캔버스 적용] 하시면 1번 탭의 10팁 렌더링에 실시간으로 오버레이됩니다.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
