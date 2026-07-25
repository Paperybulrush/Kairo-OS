import React, { useState } from 'react';
import { Utensils, Plus, ChevronDown, ChevronUp, ArrowLeft, Flame, Info, Check, Trash2 } from 'lucide-react';
import { MealItem, Ingredient } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface MealViewProps {
  meals: MealItem[];
  selectedMeal: MealItem | null;
  onSelectMeal: (meal: MealItem | null) => void;
  onAddMealModalOpen: () => void;
  onDeleteMeal: (id: string) => void;
  onBackToDashboard: () => void;
}

export const MealView: React.FC<MealViewProps> = ({
  meals,
  selectedMeal,
  onSelectMeal,
  onAddMealModalOpen,
  onDeleteMeal,
  onBackToDashboard,
}) => {
  const { lang, t } = useLanguage();
  const [expandedIngredientsId, setExpandedIngredientsId] = useState<string | null>(
    selectedMeal ? selectedMeal.id : null
  );

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

  const toggleIngredients = (id: string) => {
    setExpandedIngredientsId(expandedIngredientsId === id ? null : id);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-[#23252a]">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="p-2 rounded-lg bg-[#0f1015] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8] hover:border-[#343842] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#f7f8f8] flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#27a644]" />
              {t.mealPlanner}
            </h1>
            <p className="text-xs text-[#8a8f98]">
              {t.macroDetails}
            </p>
          </div>
        </div>

        <button
          onClick={onAddMealModalOpen}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#27a644] hover:bg-[#27a644]/80 text-white text-xs font-mono-code font-medium shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {t.addCustomMeal}
        </button>
      </div>

      {/* Daily Macro Breakdown Card */}
      <div className="p-5 rounded-2xl bg-[#0f1015] border border-[#23252a] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#16181d] border border-[#23252a]">
          <div className="text-xs font-mono-code text-[#8a8f98] mb-1">{t.totalDailyEnergy}</div>
          <div className="text-2xl font-bold font-mono-code text-[#f7f8f8]">
            {totalCalories.toLocaleString()} <span className="text-xs text-[#8a8f98]">{t.kcal}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#16181d] border border-[#23252a]">
          <div className="text-xs font-mono-code text-[#8a8f98] mb-1">{t.protein.toUpperCase()}</div>
          <div className="text-2xl font-bold font-mono-code text-indigo-400">
            {totalProtein}{t.g}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#16181d] border border-[#23252a]">
          <div className="text-xs font-mono-code text-[#8a8f98] mb-1">{t.carbs.toUpperCase()}</div>
          <div className="text-2xl font-bold font-mono-code text-amber-400">
            {totalCarbs}{t.g}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#16181d] border border-[#23252a]">
          <div className="text-xs font-mono-code text-[#8a8f98] mb-1">{t.fat.toUpperCase()}</div>
          <div className="text-2xl font-bold font-mono-code text-rose-400">
            {totalFat}{t.g}
          </div>
        </div>
      </div>

      {/* Meal List Matching Excalidraw View 4 */}
      <div className="space-y-4">
        {meals.map((meal) => {
          const isIngredientsExpanded = expandedIngredientsId === meal.id;

          return (
            <div
              key={meal.id}
              className="p-5 rounded-2xl bg-[#0f1015] border border-[#23252a] hover:border-[#343842] transition-all space-y-4"
            >
              {/* Meal Header Row */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <img
                    src={meal.image}
                    alt={meal.dishName}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover border border-[#23252a] shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-code font-bold text-[#5e6ad2] bg-[#16181d] px-2 py-0.5 rounded border border-[#23252a]">
                        {meal.title}
                      </span>
                      <span className="text-xs text-[#8a8f98]">{meal.time}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#f7f8f8] mt-1">
                      {meal.dishName}
                    </h3>

                    {/* Macro badges */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs font-mono-code text-[#f7f8f8] bg-[#1f222a] px-2 py-0.5 rounded border border-[#23252a]">
                        🔥 {meal.calories} Kcal
                      </span>
                      <span className="text-xs font-mono-code text-indigo-300">
                        P: {meal.protein}g
                      </span>
                      <span className="text-xs font-mono-code text-amber-300">
                        C: {meal.carbs}g
                      </span>
                      <span className="text-xs font-mono-code text-rose-300">
                        F: {meal.fat}g
                      </span>
                    </div>
                  </div>
                </div>

                {/* Controls: [see ingredients] button as drawn in Excalidraw */}
                <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                  <button
                    onClick={() => toggleIngredients(meal.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16181d] border border-[#23252a] hover:border-[#5e6ad2] text-xs font-mono-code text-[#f7f8f8] transition-colors"
                  >
                    <span>[see ingredients]</span>
                    {isIngredientsExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    onClick={() => onDeleteMeal(meal.id)}
                    className="p-1.5 rounded-lg bg-[#16181d] border border-[#23252a] text-[#8a8f98] hover:text-rose-400 hover:border-rose-400/50 transition-colors"
                    title="Delete Meal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Expandable Ingredients Drawer */}
              {isIngredientsExpanded && (
                <div className="p-4 rounded-xl bg-[#16181d] border border-[#23252a] space-y-3 animate-fadeIn">
                  <div className="text-xs font-mono-code font-bold text-[#8a8f98] uppercase">
                    Ingredients & Recipe Weights
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {meal.ingredients.map((ing, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-[#010102] border border-[#23252a] flex items-center justify-between text-xs font-mono-code"
                      >
                        <span className="text-[#f7f8f8]">{ing.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[#8a8f98]">{ing.amount}</span>
                          <span className="text-[#27a644] font-semibold">
                            {ing.calories} Kcal
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {meal.notes && (
                    <div className="text-xs text-[#8a8f98] pt-2 border-t border-[#23252a]">
                      <span className="text-[#5e6ad2] font-semibold">Chef's Note:</span> {meal.notes}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
