'use client';

import React from 'react';

interface IAPLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  monochrome?: boolean;
  isCircleWhite?: boolean;
}

export const IAPLogo: React.FC<IAPLogoProps> = ({
  className = '',
  size = 40,
  showText = true,
  isCircleWhite = true
}) => {
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Circular White Badge Container */}
      <div 
        className="rounded-full bg-white flex items-center justify-center p-1 shadow-apple-pill border border-[#BEB5A9]/70 shrink-0 overflow-hidden ring-2 ring-white"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/iap-logo-circle.png"
          alt="Logo PT IHSAN ABDUL PATAH"
          className="w-full h-full object-contain rounded-full"
        />
      </div>

      {showText && (
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-heading font-black text-base sm:text-lg tracking-tight text-[#291C0E] whitespace-nowrap leading-tight">
              PT. IAP
            </span>
          </div>
          <span className="hidden sm:block text-[10px] md:text-xs font-semibold text-[#6E473B] -mt-0.5 whitespace-nowrap">
            PT IHSAN ABDUL PATAH
          </span>
        </div>
      )}
    </div>
  );
};
