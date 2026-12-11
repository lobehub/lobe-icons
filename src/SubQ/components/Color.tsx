'use client';

import { memo } from 'react';

import type { IconType } from '@/types';

import { TITLE } from '../style';

const Icon: IconType = memo(({ size = '1em', style, ...rest }) => {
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
      <path d="M0 0h8v8h-8z" fill="#FEE235" />
      <path d="M16 0h8v8h-8z" fill="#2F499E" />
      <path d="M8 8h8v8h-8z" fill="#888" />
      <path d="M0 16h8v8h-8z" fill="#EA5324" />
      <path d="M16 16h8v8h-8z" fill="#3F7D3C" />
    </svg>
  );
});

export default Icon;
