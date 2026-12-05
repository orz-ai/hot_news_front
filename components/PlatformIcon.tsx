"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { PlatformType } from '@/types';

interface PlatformIconProps {
  code: PlatformType;
  icon?: string;
  name: string;
  color?: string;
  size?: number;
  className?: string;
}

export default function PlatformIcon({
  code,
  icon,
  name,
  color = '#3b76ea',
  size = 24,
  className = '',
}: PlatformIconProps) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || '?';
  const imageInset = code === '36kr' ? Math.max(2, Math.round(size * 0.12)) : 0;

  useEffect(() => {
    setFailed(false);
  }, [icon]);

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderColor: `${color}20`,
        backgroundColor: icon && !failed ? 'transparent' : `${color}14`,
        color,
      }}
      title={name}
      aria-label={name}
    >
      {icon && !failed ? (
        <Image
          src={icon}
          alt=""
          width={size}
          height={size}
          className="h-full w-full object-contain"
          style={imageInset ? { padding: imageInset } : undefined}
          onError={() => setFailed(true)}
          unoptimized
        />
      ) : (
        <span className="font-bold leading-none" style={{ fontSize: Math.max(10, Math.round(size * 0.4)) }}>
          {initial}
        </span>
      )}
    </span>
  );
}
