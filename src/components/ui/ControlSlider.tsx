import React from 'react';
import { t } from '../../i18n';

export interface SliderProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  temp?: string;
  size?: string;
}

export function ControlSlider({ label, value, onChange, min = 0, max = 200, temp, size }: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  const extraDetails: string[] = [];
  if (temp) {
    extraDetails.push(`${t('tempUnit')}: ${temp}`);
  }
  if (size) {
    if (size.includes('px')) {
      extraDetails.push(`${t('radiusUnit')}: ${size}`);
    } else if (size.includes('m')) {
      extraDetails.push(`${t('sizeUnit')}: ${size}`);
    } else {
      // Use clean label or display directly
      extraDetails.push(size);
    }
  }

  const detailsStr = extraDetails.length > 0 ? ` [${extraDetails.join(' | ')}]` : '';

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5 select-none">
        <label className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">{label}</label>
        <span className="text-[11px] font-mono text-white/80">
          {(value / 100).toFixed(2)}
          {detailsStr && <span className="text-[9px] text-white/40 ml-1.5 font-sans lowercase">{detailsStr}</span>}
        </span>
      </div>
      
      <div className="h-1 bg-white/10 rounded-full relative">
        <div 
          className="absolute left-0 top-0 h-full bg-white rounded-full pointer-events-none transition-all duration-150" 
          style={{ width: `${percentage}%`, boxShadow: value > 100 ? '0 0 8px rgba(255,255,255,0.6)' : 'none' }}
        ></div>
        <input 
          type="range" 
          min={min} 
          max={max} 
          step="1"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
        />
      </div>
    </div>
  );
}
