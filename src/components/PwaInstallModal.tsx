import React from 'react';
import { X, Download, Smartphone, Monitor, Share, PlusSquare, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PwaInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInstallNative?: () => void;
  canInstallNative?: boolean;
  isPwaInstalled?: boolean;
}

export const PwaInstallModal: React.FC<PwaInstallModalProps> = ({
  isOpen,
  onClose,
  onInstallNative,
  canInstallNative,
  isPwaInstalled,
}) => {
  const { lang } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f1015] border border-[#23252a] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-[#23252a] flex items-center justify-between bg-[#16181d]">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-[#828fff]" />
            <h2 className="text-sm font-bold font-mono-code text-[#f7f8f8] uppercase tracking-wider">
              {lang === 'ko' ? 'kairOS 앱 설치 및 다운로드 가이드' : 'Install kairOS PWA App'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#8a8f98] hover:text-[#f7f8f8] hover:bg-[#23252a] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Status banner */}
          {isPwaInstalled ? (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <div className="text-xs">
                <p className="font-bold">{lang === 'ko' ? '앱이 이미 설치되어 있습니다!' : 'App is Already Installed!'}</p>
                <p className="opacity-80">{lang === 'ko' ? '홈 화면이나 앱 목록에서 kairOS를 실행하세요.' : 'Launch kairOS from your home screen or app drawer.'}</p>
              </div>
            </div>
          ) : canInstallNative ? (
            <button
              onClick={() => {
                onInstallNative?.();
                onClose();
              }}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#5e6ad2] to-[#828fff] hover:brightness-110 text-white font-mono-code font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98 cursor-pointer"
            >
              <Download className="w-5 h-5" />
              {lang === 'ko' ? '원클릭 앱 설치하기' : 'Install App Now (1-Click)'}
            </button>
          ) : null}

          {/* Device specific guides */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-code text-[#8a8f98] uppercase font-bold tracking-wider">
              {lang === 'ko' ? '기기별 설치 / 다운로드 방법' : 'Installation Guide by Device'}
            </h3>

            {/* iOS Safari */}
            <div className="p-3.5 rounded-xl bg-[#16181d] border border-[#23252a] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#f7f8f8]">
                <Smartphone className="w-4 h-4 text-sky-400" />
                <span>iPhone / iPad (iOS Safari)</span>
              </div>
              <ol className="text-xs text-[#8a8f98] space-y-1.5 list-decimal list-inside pl-1">
                <li>
                  {lang === 'ko' ? 'Safari 브라우저 하단의 ' : 'Tap the '}
                  <span className="text-[#f7f8f8] font-semibold flex-inline items-center gap-1">
                    <Share className="w-3.5 h-3.5 inline text-sky-400" /> {lang === 'ko' ? '공유 버튼' : 'Share icon'}
                  </span>
                  {lang === 'ko' ? '을 누릅니다.' : ' at the bottom of Safari.'}
                </li>
                <li>
                  {lang === 'ko' ? '메뉴에서 ' : 'Scroll down and select '}
                  <span className="text-[#f7f8f8] font-semibold">
                    <PlusSquare className="w-3.5 h-3.5 inline text-emerald-400" /> {lang === 'ko' ? "'홈 화면에 추가'" : "'Add to Home Screen'"}
                  </span>
                  {lang === 'ko' ? '를 선택합니다.' : '.'}
                </li>
                <li>{lang === 'ko' ? "우측 상단 '추가'를 누르면 스마트폰 앱으로 설치됩니다." : "Tap 'Add' in the top right to save kairOS as a native app."}</li>
              </ol>
            </div>

            {/* Android Chrome */}
            <div className="p-3.5 rounded-xl bg-[#16181d] border border-[#23252a] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#f7f8f8]">
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span>Android (Chrome / Samsung Internet)</span>
              </div>
              <ol className="text-xs text-[#8a8f98] space-y-1.5 list-decimal list-inside pl-1">
                <li>{lang === 'ko' ? '브라우저 우측 상단 점 3개 (⋮) 메뉴를 누릅니다.' : 'Tap the top-right menu icon (⋮) in Chrome.'}</li>
                <li>
                  {lang === 'ko' ? '메뉴에서 ' : 'Tap '}
                  <span className="text-[#f7f8f8] font-semibold">
                    {lang === 'ko' ? "'앱 설치' 또는 '홈 화면에 추가'" : "'Install app' or 'Add to Home screen'"}
                  </span>
                  {lang === 'ko' ? '를 누릅니다.' : '.'}
                </li>
                <li>{lang === 'ko' ? '설치가 완료되면 홈 화면에서 앱처럼 사용 가능합니다.' : 'Launch kairOS directly from your Android app drawer.'}</li>
              </ol>
            </div>

            {/* Desktop Chrome / Edge */}
            <div className="p-3.5 rounded-xl bg-[#16181d] border border-[#23252a] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#f7f8f8]">
                <Monitor className="w-4 h-4 text-[#828fff]" />
                <span>Desktop (PC / Mac Chrome & Edge)</span>
              </div>
              <p className="text-xs text-[#8a8f98]">
                {lang === 'ko'
                  ? '주소창 우측의 설치 아이콘(⊕)을 누르거나, 브라우저 메뉴 → [kairOS 설치]를 누르시면 독립 실행형 데스크톱 앱으로 다운로드됩니다.'
                  : 'Click the install icon (⊕) on the right side of the URL bar, or use the menu → [Install kairOS] to install as a desktop application.'}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#23252a] bg-[#16181d] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#0f1015] border border-[#23252a] text-xs font-mono-code text-[#f7f8f8] hover:border-[#5e6ad2] transition-colors cursor-pointer"
          >
            {lang === 'ko' ? '닫기' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
