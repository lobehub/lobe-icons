'use client';

import { memo } from 'react';

import type { IconType } from '@/types';

import { TITLE } from '../style';

const Icon: IconType = memo(({ size = '1em', style, ...rest }) => {
  return (
    <svg
      fill="none"
      height={size}
      style={{ flex: 'none', lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <path d="M1.375 2H7.625L14.5 22H8.875L1.375 2Z" fill="currentColor" />
      <path d="M22.625 2H16.375L9.5 22H14.8125L22.625 2Z" fill="#2EE59D" />
    </svg>
  );
});

export default Icon;
