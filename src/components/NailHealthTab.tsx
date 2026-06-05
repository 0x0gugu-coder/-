import React, { useState, useRef } from 'react';
import { MOCK_HEALTH_REPORTS } from '../data';
import { Upload, HelpCircle, Activity, Sparkles, CheckCircle2, AlertTriangle, ShieldCheck, Download, Plus, ArrowRight } from 'lucide-react';

export default function NailHealthTab() {
  const [selectedProfile, setSelectedProfile] = useState<'healthy' | 'dry' | 'stressed'>('dry');
  const [customFile, setCustomFile] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const report = MOCK_HEALTH_REPORTS[selectedProfile];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setCustomFile(event.target?.result as string);
      triggerAnalysis();
    };
    reader.readAsDataURL(file);
  };

  const triggerAnalysis = () => {
    setIsAnalyzing(true);
    setAnalyzed(false);
    setProgress(0);

    // Dynamic multi-stage clinical scan simulation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setAnalyzed(true);
          return 100;
        }
        return prev + 4;
      });
    }, 80);
  };

  // Helper for Status Pills
  const getStatusPill = (status: 'good' | 'warning' | 'alert') => {
    switch (status) {
      case 'good':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E8F8F0] text-[#1E7D53] border border-[#C5EFDB]">
            <ShieldCheck className="w-3.5 h-3.5" />
            이상 없음 (양호)
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFFBEA] text-[#B27B13] border border-[#FFEAB6]">
            <AlertTriangle className="w-3.5 h-3.5" />
            주의 요망 (건조)
          </span>
        );
      case 'alert':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF2F2] text-[#D13B3B] border border-[#FFD1D1]">
            <AlertTriangle className="w-3.5 h-3.5" />
            심각 수축 (관리시급)
          </span>
        );
    }
  };

  return (
    <div id="nail-health-tab" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Plate: Upload & Scanning Machine */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Sample Profile Selector for Student-friendly Presentation */}
        <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">PRESENTATION MOCK CONTROL</span>
          <h3 className="font-sans text-lg font-medium text-[#2F2F2D] mt-1 mb-2">프레젠테이션용 상태 샘플</h3>
          <p className="text-xs text-[#7A7A75] mb-4 leading-relaxed">
            대학 기획 발표 시 다양한 항목의 시뮬레이션을 원활하게 시연할 수 있도록 3가지 등급의 기구축 상태 프로필을 사전에 제공합니다.
          </p>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => { setSelectedProfile('healthy'); setAnalyzed(false); setCustomFile(null); }}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                selectedProfile === 'healthy' && !customFile
                  ? 'bg-emerald-50/50 border-[#1E7D53] ring-1 ring-emerald-100'
                  : 'bg-[#FAFAF8] border-[#E9E9DE] hover:bg-gray-50'
              }`}
            >
              <div>
                <span className="text-xs font-bold text-[#2F2F2D]">A형 샘플: 대조군 건강 손톱</span>
                <p className="text-[10px] text-[#7A7A75] mt-0.5">색상, 형태, 조직결 모두 이상 없음 상태의 매끄러운 바디</p>
              </div>
              <CheckCircle2 className={`w-4 h-4 text-[#1E7D53] ${selectedProfile === 'healthy' && !customFile ? 'opacity-100' : 'opacity-20'}`} />
            </button>

            <button
              onClick={() => { setSelectedProfile('dry'); setAnalyzed(false); setCustomFile(null); }}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                selectedProfile === 'dry' && !customFile
                  ? 'bg-amber-50/50 border-amber-500 ring-1 ring-amber-100'
                  : 'bg-[#FAFAF8] border-[#E9E9DE] hover:bg-gray-50'
              }`}
            >
              <div>
                <span className="text-xs font-bold text-[#2F2F2D]">B형 샘플: 건조 갈라짐 손톱</span>
                <p className="text-[10px] text-[#7A7A75] mt-0.5">세로 가로 실금 돌출 및 손톱 끝 수평 층상 분열 현상</p>
              </div>
              <CheckCircle2 className={`w-4 h-4 text-amber-500 ${selectedProfile === 'dry' && !customFile ? 'opacity-100' : 'opacity-20'}`} />
            </button>

            <button
              onClick={() => { setSelectedProfile('stressed'); setAnalyzed(false); setCustomFile(null); }}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                selectedProfile === 'stressed' && !customFile
                  ? 'bg-rose-50/50 border-rose-400 ring-1 ring-rose-100'
                  : 'bg-[#FAFAF8] border-[#E9E9DE] hover:bg-gray-50'
              }`}
            >
              <div>
                <span className="text-xs font-bold text-[#2F2F2D]">C형 샘플: 피로 스트레스 손톱</span>
                <p className="text-[10px] text-[#7A7A75] mt-0.5">부분 황백화 현상 및 영양 결핍에 의한 횡 보수 가로 패임홈</p>
              </div>
              <CheckCircle2 className={`w-4 h-4 text-rose-500 ${selectedProfile === 'stressed' && !customFile ? 'opacity-100' : 'opacity-20'}`} />
            </button>
          </div>
        </div>

        {/* Diagnostic Scan Module */}
        <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs relative">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">DIAGNOSTIC BENCH</span>
          <h3 className="font-sans text-lg font-medium text-[#2F2F2D] mt-1 mb-2">실제 손톱 정밀 측정장비</h3>
          <p className="text-xs text-[#7A7A75] mb-4 leading-relaxed">
            스마트폰 카메라로 일상 조명 하에 촬영한 네일 베드 사진을 올리면, 3가지 항목 분석 스펙트럼이 구동됩니다.
          </p>

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="image/*" 
            className="hidden" 
          />

          {!customFile && (
            <div className="flex justify-center mb-4">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-4 px-6 border-2 border-dashed border-[#E9E9DE] hover:border-[#F2A7C3] rounded-xl flex flex-col items-center gap-2 bg-[#FAFAF8] hover:bg-[#FDFDFC] transition-all cursor-pointer group"
              >
                <Upload className="w-6 h-6 text-[#7A7A75] group-hover:text-[#F2A7C3] transition-colors" />
                <span className="text-xs font-semibold text-[#555552] group-hover:text-[#2F2F2D]">자신의 손톱 사진 분석하기</span>
                <p className="text-[10px] text-[#A0A09A]">촬영한 사진 업로드 시 자동 분석 스캔이 연속으로 개시됩니다.</p>
              </button>
            </div>
          )}

          {/* Picture Scan Platform */}
          {(customFile || selectedProfile) && (
            <div className="relative rounded-2xl overflow-hidden border border-[#EBEBE2] bg-stone-900 group">
              <div className="aspect-video w-full flex items-center justify-center relative">
                {customFile ? (
                  <img src={customFile} alt="User fingernail upload" className="max-h-full max-w-full object-contain" />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center text-white/80 select-none">
                    <Activity className="w-10 h-10 text-[#F2A7C3] animate-pulse mb-2" />
                    <span className="text-xs font-bold block uppercase tracking-wider">
                      {selectedProfile === 'healthy' ? '대조군 고해상도 표준 템플릿' : selectedProfile === 'dry' ? '조갑 건조증 수분 수식 템플릿' : '조갑 홈 가로선 스트레스 모델'}
                    </span>
                    <p className="text-[10px] text-white/50 mt-1">
                      [측정분석 개시]를 클릭하면 광학 마크 세그멘테이션 진단이 수행됩니다.
                    </p>
                  </div>
                )}

                {/* Scrypt wireframe over image */}
                {isAnalyzing && (
                  <>
                    {/* Laser Scanner bar */}
                    <div 
                      className="absolute left-0 right-0 h-1 bg-[#F2A7C3] shadow-[0_0_20px_#F2A7C3] z-10"
                      style={{ top: `${progress}%`, transition: 'top 0.08s linear' }}
                    />
                    
                    {/* Glowing coordinate trackers */}
                    <div className="absolute top-1/4 left-1/4 w-3 h-3 border-t-2 border-l-2 border-[#F2A7C3] animate-ping" />
                    <div className="absolute bottom-1/4 right-1/4 w-3 h-3 border-b-2 border-r-2 border-[#F2A7C3] animate-ping" />
                  </>
                )}
              </div>

              {/* Progress and core triggers */}
              <div className="p-4 bg-white border-t border-[#ECEBE6]">
                {isAnalyzing ? (
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono text-[#555552] mb-1.5">
                      <span>다스펙트럼 조직 구조 매핑 중...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-[#EBEBE2] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#F2A7C3] h-full transition-all duration-100" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-[#555552] font-medium font-mono">
                      {analyzed ? '🎉 분석 정밀 진단서 로드 완료' : '진단 준비 완료'}
                    </span>
                    <div className="flex gap-2">
                      {customFile && (
                        <button
                          onClick={() => { setCustomFile(null); setAnalyzed(false); }}
                          className="px-3 py-1.5 border border-red-200 text-red-500 hover:bg-red-50 rounded-lg text-xs font-semibold transition-colors"
                        >
                          초기화
                        </button>
                      )}
                      
                      <button
                        onClick={triggerAnalysis}
                        disabled={isAnalyzing}
                        className="px-4 py-1.5 bg-[#2F2F2D] text-white hover:bg-black disabled:bg-gray-400 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 active:scale-95"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#F2A7C3]" />
                        측정 분석 개시
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Right Plate: Clean Report Card showing the Diagnoses Results */}
      <div className="lg:col-span-7 flex flex-col gap-6">

        {/* Diagnosis Results Card */}
        <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-2 border-b border-[#ECEBE5]">
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#F2A7C3] font-semibold">DETAILED HEALTH INSIGHTS</span>
              <h3 className="font-sans text-xl font-medium text-[#2F2F2D] mt-1">
                자가 손톱 조직 정밀 감정서
              </h3>
            </div>
            
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <span className="text-xs font-mono text-[#8E8E89] bg-[#FAF9F5] px-2.5 py-1 rounded border border-[#ECEBE6]">
                진단 소요: 4.2sec
              </span>
            </div>
          </div>

          {!analyzed && !isAnalyzing ? (
            <div className="py-12 text-center text-[#7A7A75]">
              <div className="w-16 h-16 bg-[#FDF9F9] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#ECEBE6]">
                <Activity className="w-8 h-8 text-[#FAF1ECEF] text-[#F2A7C3] animate-pulse" />
              </div>
              <h4 className="font-sans text-base font-bold text-[#3D3D3A]">측정 분석이 필요합니다</h4>
              <p className="text-xs text-[#90908B] mt-1.5 max-w-sm mx-auto leading-relaxed">
                좌측에서 상태 샘플을 지정하시거나 고객님의 고유 네일리 사진을 로드한 후, <span className="font-bold text-[#F2A7C3]">[측정 분석 개시]</span>를 눌러 3항목 감정을 시작하세요.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-6 animate-fade-in">
              
              {/* Item 1: 색상 감정 */}
              <div className="p-4 rounded-xl border border-[#F0EFEA] bg-[#FAFAF8] hover:bg-white transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-pink-100 flex items-center justify-center text-xs font-bold text-[#F2A7C3]">1</span>
                    <h4 className="text-sm font-bold text-[#2F2F2D]">색상 측광: 변색 및 산소화 여부</h4>
                  </div>
                  <div className="mt-1 sm:mt-0">{getStatusPill(report.colorStatus.status)}</div>
                </div>
                <p className="text-xs font-bold text-[#F2A7C3] tracking-wide mt-1 h4">{report.colorStatus.title}</p>
                <p className="text-xs text-[#555552] leading-relaxed mt-1">{report.colorStatus.description}</p>
                <div className="mt-2 bg-white px-3 py-1.5 rounded border border-[#ECECE6] text-[10px] text-stone-500 font-mono">
                  🔑 판독 근거: {report.colorStatus.details}
                </div>
              </div>

              {/* Item 2: 형태 감정 */}
              <div className="p-4 rounded-xl border border-[#F0EFEA] bg-[#FAFAF8] hover:bg-white transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-500">2</span>
                    <h4 className="text-sm font-bold text-[#2F2F2D]">기하학 형태: 굴곡 및 두께 패임 여부</h4>
                  </div>
                  <div className="mt-1 sm:mt-0">{getStatusPill(report.shapeStatus.status)}</div>
                </div>
                <p className="text-xs font-bold text-indigo-500 tracking-wide mt-1">{report.shapeStatus.title}</p>
                <p className="text-xs text-[#555552] leading-relaxed mt-1">{report.shapeStatus.description}</p>
                <div className="mt-2 bg-white px-3 py-1.5 rounded border border-[#ECECE6] text-[10px] text-stone-500 font-mono">
                  🔑 판독 근거: {report.shapeStatus.details}
                </div>
              </div>

              {/* Item 3: 결 상태 감정 */}
              <div className="p-4 rounded-xl border border-[#F0EFEA] bg-[#FAFAF8] hover:bg-white transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-orange-100 flex items-center justify-center text-xs font-bold text-orange-500">3</span>
                    <h4 className="text-sm font-bold text-[#2F2F2D]">조직 표면결: 수직선 갈라짐 징조</h4>
                  </div>
                  <div className="mt-1 sm:mt-0">{getStatusPill(report.textureStatus.status)}</div>
                </div>
                <p className="text-xs font-bold text-orange-600 tracking-wide mt-1">{report.textureStatus.title}</p>
                <p className="text-xs text-[#555552] leading-relaxed mt-1">{report.textureStatus.description}</p>
                <div className="mt-2 bg-white px-3 py-1.5 rounded border border-[#ECECE6] text-[10px] text-stone-500 font-mono">
                  🔑 판독 근거: {report.textureStatus.details}
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Tailored Care Guidelines */}
        {analyzed && (
          <div className="bg-white border border-[#E9E9DE] rounded-2xl p-6 shadow-xs animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#F2A7C3]" />
              <h3 className="font-sans text-lg font-medium text-[#2F2F2D]">
                클리니컬 홈 웰니스 어드바이스 가이드
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {report.careTips.map((tip, index) => (
                <div key={index} className="p-4 rounded-xl border border-[#E9E9DE] bg-[#FAF9F5] flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-extrabold uppercase text-[#F2A7C3] tracking-widest block bg-white px-2 py-0.5 rounded border border-[#E9E9DE] w-fit mb-2">
                      RECOMENDED CARE {index + 1}
                    </span>
                    <h4 className="text-xs font-bold text-[#2F2F2D] flex items-center gap-1">
                      {tip.productName}
                    </h4>
                    <p className="text-[11px] text-[#6F6F6B] leading-relaxed mt-2">
                      {tip.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#ECEBE6]">
                    <div className="flex justify-between text-[10px] text-stone-500">
                      <span>권장 주기:</span>
                      <span className="font-bold text-[#2F2F2D]">{tip.frequency}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-stone-500 mt-1">
                      <span>도포 방법:</span>
                      <span className="font-semibold text-right max-w-[140px] truncate" title={tip.usage}>{tip.usage}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-center text-[#90908B] mt-5">
              ⚠️ 본 프로그램은 대학교 종합 IT 캡스톤 디자인 기획 프로토타입이며, 의학적 소견은 공인 자격을 보유한 피부과 연계 정밀의료 기기 확인을 병행할 것을 제안합니다.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
