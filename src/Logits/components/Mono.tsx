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
      <path d="M4.5 3.45H12.15C9.45 7.8 9.3 14.25 12.9 20.85H5.85C3.3 20.85 2.4 18.9 2.55 15.9V6.9C2.55 4.95 3.15 3.75 4.5 3.45Z" />
      <path d="M14.85 3.45H17.25C20.1 3.45 21.45 5.25 21.45 8.1V17.1C21.45 19.35 19.65 20.85 15.6 20.85C12 14.25 12.15 7.8 14.85 3.45Z" />
    </svg>
  );
});

export default Icon;
