'use client';

import { memo } from 'react';

import { useFillIds } from '@/hooks/useFillId';
import type { IconType } from '@/types';

import { TITLE } from '../style';

const Icon: IconType = memo(({ size = '1em', style, ...rest }) => {
  const [a, b] = useFillIds(TITLE, 2);

  return (
    <svg
      height={size}
      style={{ flex: 'none', lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <path
        d="M5.438 0h13.124A5.438 5.438 0 0 1 24 5.438v13.124A5.438 5.438 0 0 1 18.562 24H5.438A5.438 5.438 0 0 1 0 18.562V5.438A5.438 5.438 0 0 1 5.438 0Z"
        fill={a.fill}
      />
      <path
        d="M5.438 0h13.124A5.438 5.438 0 0 1 24 5.438v13.124A5.438 5.438 0 0 1 18.562 24H5.438A5.438 5.438 0 0 1 0 18.562V5.438A5.438 5.438 0 0 1 5.438 0Z"
        fill={b.fill}
      />
      <path
        d="M7.078 7.031a1.078 1.078 0 0 1 2.156 0v2.727C10.106 9.212 11.032 8.906 12 8.906s1.894.306 2.766.852V7.031a1.078 1.078 0 0 1 2.156 0v9.938a1.078 1.078 0 0 1-2.156 0v-4.445c-1.061-1.07-1.979-1.462-2.766-1.462s-1.705.392-2.766 1.462v4.445a1.078 1.078 0 0 1-2.156 0Z"
        fill="#fff"
      />
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={a.id}
          x1="1.875"
          x2="22.125"
          y1="0.938"
          y2="23.063"
        >
          <stop offset="0%" stopColor="#D35800" />
          <stop offset="52%" stopColor="#C45100" />
          <stop offset="100%" stopColor="#9C3F00" />
        </linearGradient>
        <radialGradient cx="18.24" cy="4.32" gradientUnits="userSpaceOnUse" id={b.id} r="22.8">
          <stop offset="0%" stopColor="#FFD0B3" stopOpacity="0.55" />
          <stop offset="42%" stopColor="#FFB594" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFB594" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
});

export default Icon;
