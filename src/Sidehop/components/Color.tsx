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
      <path
        d="M6 0h12a6 6 0 016 6v12a6 6 0 01-6 6H6a6 6 0 01-6-6V6a6 6 0 016-6zM8.914 4.286h6.171v3.086h-6.171zM5.829 7.371h3.086v3.086h-3.086zM8.914 10.457h6.171v3.086h-6.171zM15.086 13.543h3.086v3.086h-3.086zM5.829 16.629h9.257v3.086h-9.257zM15.086 4.286h3.086v3.086h-3.086z"
        fill="currentColor"
        fillRule="evenodd"
      />
      <path d="M15.086 4.286h3.086v3.086h-3.086z" fill="#19E76E" />
    </svg>
  );
});

export default Icon;
