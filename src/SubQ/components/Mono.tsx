'use client';

import { memo } from 'react';

import type { IconType } from '@/types';

import { TITLE } from '../style';

const Icon: IconType = memo(({ size = '1em', style, ...rest }) => {
  return (
    <svg
      fill="currentColor"
      fillRule="evenodd"
      height={size}
      style={{ flex: 'none', lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <path d="M0 0h8v8h-8z" />
      <path d="M16 0h8v8h-8z" />
      <path d="M8 8h8v8h-8z" />
      <path d="M0 16h8v8h-8z" />
      <path d="M16 16h8v8h-8z" />
    </svg>
  );
});

export default Icon;
