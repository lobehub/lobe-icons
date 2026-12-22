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
      <path d="M3.2 1.88L8.48 7.16V14.2A3.52 3.52 0 0 0 15.52 14.2V13.76L20.8 8.48V14.2A8.8 8.8 0 0 1 3.2 14.2Z" />
      <path d="M15.52 6.28L20.8 1V6.016L15.52 11.296Z" />
    </svg>
  );
});

export default Icon;
