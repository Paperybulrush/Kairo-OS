import React, { useState } from 'react';
import { X, Save, Zap } from 'lucide-react';
import { QuickButton } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface QuickButtonsModalProps {
  isOpen: boolean;
  onClose: () => void;
  buttons: QuickButton[];
  onSave: (updated: QuickButton[]) => void;
}

export const QuickButtonsModal: React.FC<QuickButtonsModalProps> = ({
  isOpen,
  onClose,
  buttons,
  onSave,
}) => {
  const { lang, t } = useLanguage();
  const [editedButtons, setEditedButtons] = useState<QuickButton[]>(buttons);

  if (!isOpen) return null;

  const handleChange = (index: number, field: keyof QuickButton, value: any) => {
    const next = [...editedButtons];
    next[index] = { ...next[index], [field]: value };
    setEditedButtons(next);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(editedButtons);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010102]/80 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-[#0f1015] border border-[#23252a] rounded-2xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto animate-scaleUp">
        <div className="flex items-center justify-between pb-3 border-b border-[#23252a]">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#5e6ad2]" />
            <h2 className="text-sm font-bold font-mono-code text-[#f7f8f8] uppercase tracking-wider">
              {t.customizeQuickButtons}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#8a8f98] hover:text-[#f7f8f8] hover:bg-[#16181d]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          {editedButtons.map((qb, idx) => (
            <div key={qb.id} className="p-3 bg-[#16181d] border border-[#23252a] rounded-xl space-y-2">
              <div className="text-xs font-mono-code text-[#5e6ad2] font-bold">
                {lang === 'ko' ? `버튼 슬롯 #${idx + 1}` : `BUTTON SLOT #${idx + 1}`}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.label}</label>
                  <input
                    type="text"
                    value={qb.label}
                    onChange={(e) => handleChange(idx, 'label', e.target.value)}
                    className="w-full bg-[#0f1015] border border-[#23252a] rounded-lg px-2.5 py-1.5 text-xs text-[#f7f8f8] focus:border-[#5e6ad2]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.iconEmoji}</label>
                  <input
                    type="text"
                    value={qb.icon}
                    onChange={(e) => handleChange(idx, 'icon', e.target.value)}
                    className="w-full bg-[#0f1015] border border-[#23252a] rounded-lg px-2.5 py-1.5 text-xs text-[#f7f8f8] focus:border-[#5e6ad2]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.actionType}</label>
                  <select
                    value={qb.actionType}
                    onChange={(e) => handleChange(idx, 'actionType', e.target.value)}
                    className="w-full bg-[#0f1015] border border-[#23252a] rounded-lg px-2 py-1.5 text-xs text-[#f7f8f8] focus:border-[#5e6ad2]"
                  >
                    <option value="toggle_feature">Instant Toast</option>
                    <option value="open_view">Navigate View</option>
                    <option value="start_timer">Start Timer (Secs)</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-end gap-2 pt-2 border-t border-[#23252a]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#16181d] border border-[#23252a] text-xs font-mono-code text-[#8a8f98] hover:text-[#f7f8f8] cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#5e6ad2] hover:bg-[#828fff] text-xs font-mono-code text-white font-medium shadow-md transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" /> {t.saveButtons}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
