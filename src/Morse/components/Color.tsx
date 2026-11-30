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
      <path d="M11.2 0c0 5-5 10-10 10 5 0 10 5 10 10z" fill={a.fill} />
      <path d="M12.8 4c0 5 5 10 10 10-5 0-10 5-10 10z" fill={b.fill} />
      <defs>
        <radialGradient cx="8.7" cy="10" gradientUnits="userSpaceOnUse" id={a.id} r="11">
          <stop stopColor="#6891DB" />
          <stop offset=".55" stopColor="#2D4B83" />
          <stop offset="1" stopColor="#142546" />
        </radialGradient>
        <radialGradient cx="15.3" cy="14" gradientUnits="userSpaceOnUse" id={b.id} r="11">
          <stop stopColor="#C5D8F9" />
          <stop offset=".55" stopColor="#80A5E7" />
          <stop offset="1" stopColor="#527BC3" />
        </radialGradient>
      </defs>
    </svg>
  );
});

export default Icon;
