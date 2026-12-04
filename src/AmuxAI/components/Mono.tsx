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
      <path d="M0 19.8C0 19.8 4 3 12 3C20 3 24 19.8 24 19.8Q24 21 22.8 21C18 21 17.6 13.4 12 13.4C6.4 13.4 6 21 1.2 21Q0 21 0 19.8Z" />
    </svg>
  );
});

export default Icon;
