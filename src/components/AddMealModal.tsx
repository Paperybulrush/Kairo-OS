import React, { useState } from 'react';
import { X, Plus, Utensils } from 'lucide-react';
import { MealItem, Ingredient } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface AddMealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMeal: (meal: MealItem) => void;
  existingMealsCount: number;
}

export const AddMealModal: React.FC<AddMealModalProps> = ({
  isOpen,
  onClose,
  onAddMeal,
  existingMealsCount,
}) => {
  const { lang, t } = useLanguage();
  const [dishName, setDishName] = useState('');
  const [calories, setCalories] = useState('850');
  const [protein, setProtein] = useState('50');
  const [carbs, setCarbs] = useState('80');
  const [fat, setFat] = useState('20');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80');
  const [ingredientsText, setIngredientsText] = useState('Chicken breast 200g, Steamed Rice 200g');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dishName.trim()) return;

    const parsedIngredients: Ingredient[] = ingredientsText.split(',').map((item) => {
      const trimmed = item.trim();
      return {
        name: trimmed,
        amount: '1 portion',
        calories: Math.round(Number(calories) / Math.max(1, ingredientsText.split(',').length)),
      };
    });

    const mealLabel = lang === 'ko' ? `식사 ${existingMealsCount + 1}` : `Meal ${existingMealsCount + 1}`;

    const newMeal: MealItem = {
      id: `meal-${Date.now()}`,
      title: mealLabel,
      dishName: dishName.trim(),
      calories: Number(calories) || 500,
      protein: Number(protein) || 30,
      carbs: Number(carbs) || 50,
      fat: Number(fat) || 15,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      ingredients: parsedIngredients,
    };

    onAddMeal(newMeal);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010102]/80 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-[#0f1015] border border-[#23252a] rounded-2xl p-6 shadow-2xl space-y-5 animate-scaleUp">
        <div className="flex items-center justify-between pb-3 border-b border-[#23252a]">
          <div className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-[#27a644]" />
            <h2 className="text-sm font-bold font-mono-code text-[#f7f8f8] uppercase tracking-wider">
              {t.addCustomMeal} ({lang === 'ko' ? `식사 ${existingMealsCount + 1}` : `Meal ${existingMealsCount + 1}`})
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
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">{t.dishName}</label>
            <input
              type="text"
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              placeholder="e.g. Steak Salad or Chicken Rice"
              className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-sm text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.calories}</label>
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-2.5 py-2 text-xs font-mono-code text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.protein} (g)</label>
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-2.5 py-2 text-xs font-mono-code text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.carbs} (g)</label>
              <input
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-2.5 py-2 text-xs font-mono-code text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono-code text-[#8a8f98] mb-1">{t.fat} (g)</label>
              <input
                type="number"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-2.5 py-2 text-xs font-mono-code text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">Image URL</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full bg-[#16181d] border border-[#23252a] rounded-xl px-3.5 py-2 text-xs text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono-code text-[#8a8f98] mb-1">
              {t.ingredients}
            </label>
            <textarea
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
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
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#27a644] hover:bg-[#27a644]/80 text-xs font-mono-code text-white font-medium shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" /> {t.saveMeal}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
