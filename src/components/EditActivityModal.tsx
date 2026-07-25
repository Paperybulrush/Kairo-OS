import React, { useState } from 'react';
import { X, Save, Sparkles } from 'lucide-react';
import { UpcomingActivity } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface EditActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  activity: UpcomingActivity;
  onSave: (updated: UpcomingActivity) => void;
}

export const EditActivityModal: React.FC<EditActivityModalProps> = ({
  isOpen,
  onClose,
  activity,
  onSave,
}) => {
  const { t } = useLanguage();
  const [name, setName] = useState(activity.name);
  const [sprite, setSprite] = useState(activity.sprite);
  const [category, setCategory] = useState(activity.category);
  const [scheduledTime, setScheduledTime] = useState(activity.scheduledTime);
  const [countdownMinutes, setCountdownMinutes] = useState(activity.countdownMinutes);
  const [description, setDescription] = useState(activity.description || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      sprite,
      category,
      scheduledTime,
      countdownMinutes: Number(countdownMinutes),
      description,
    });
    onClose();
  };

  const PRESET_SPRITES = ['⚡🏃‍♂️', '🏋️‍♂️', '🧘‍♀️', '🚴‍♂️', '🏊‍♂️', '🧠💻', '🧗‍♂️', '🥗'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010102]/80 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-[#0f1015] border border-[#23252a] rounded-2xl p-6 shadow-2xl space-y-5 animate-scaleUp">
        <div className="flex items-center justify-between pb-3 border-b border-[#23252a]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#5e6ad2]" />
            <h2 className="text-sm font-bold font-mono-code text-[#f7f8f8] uppercase tracking-wider">
              {t.editUpcoming}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#8a8f98] hover:text-[#f7f8f8] hover:bg-[#16181d]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">{t.activityName}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-sm text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">{t.category}</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-sm text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">{t.countdownMins}</label>
              <input
                type="number"
                value={countdownMinutes}
                onChange={(e) => setCountdownMinutes(Number(e.target.value))}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-sm text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">{t.scheduledTime}</label>
            <input
              type="text"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-sm text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1.5">{t.spriteIcon}</label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {PRESET_SPRITES.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSprite(sp)}
                  className={`p-2 rounded-xl text-lg border transition-all cursor-pointer ${
                    sprite === sp
                      ? 'bg-[#5e6ad2] border-[#828fff]'
                      : 'bg-[#16181d] border-[#23252a] hover:border-[#343842]'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">{t.description}</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-xs text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
            />
          </div>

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
              <Save className="w-4 h-4" /> {t.saveChanges}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
