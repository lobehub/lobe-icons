'use client';

import { memo } from 'react';

import type { IconType } from '@/types';

import { TITLE } from '../style';

const Icon: IconType = memo(({ size = '1em', style, ...rest }) => {
  return (
    <svg
      fill="currentColor"
      height={size}
      style={{ flex: 'none', lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <path d="M3.86 3.783a1.783 1.783 0 0 1 3.566 0v4.509C8.867 7.389 10.4 6.884 12 6.884s3.133.505 4.574 1.408V3.783a1.783 1.783 0 0 1 3.566 0v16.434a1.783 1.783 0 0 1-3.566 0v-7.351C14.82 11.098 13.301 10.45 12 10.45s-2.82.648-4.574 2.416v7.351a1.783 1.783 0 0 1-3.566 0Z" />
    </svg>
  );
});

export default Icon;
