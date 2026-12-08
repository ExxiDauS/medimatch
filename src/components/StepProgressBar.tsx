import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  title: string;
  description?: string;
}

interface StepProgressBarProps {
  steps: Step[];
  currentStep: number; // 1-indexed
}

export const StepProgressBar: React.FC<StepProgressBarProps> = ({ steps, currentStep }) => {
  return (
    <div className="w-full py-4">
      <div className="flex items-center justify-between relative max-w-2xl mx-auto">
        {/* Connector Line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-200 -z-10" />
        <div
          className="absolute top-5 left-0 h-0.5 bg-teal-600 -z-10 transition-all duration-300"
          style={{
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
          }}
        />

        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <div key={idx} className="flex flex-col items-center group">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all border-2 ${
                  isCompleted
                    ? 'bg-teal-600 text-white border-teal-600'
                    : isCurrent
                    ? 'bg-white text-teal-700 border-teal-600 shadow-sm ring-4 ring-teal-50'
                    : 'bg-white text-slate-400 border-slate-300'
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : stepNum}
              </div>
              <div className="mt-2 text-center">
                <span
                  className={`block text-xs font-semibold ${
                    isCurrent ? 'text-teal-900 font-bold' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </span>
                {step.description && (
                  <span className="hidden sm:block text-[11px] text-slate-500 max-w-[100px] truncate">
                    {step.description}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
