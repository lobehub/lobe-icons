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
      <path d="M4.476 14.951V9.044C4.476 4.94 3.731 3.448 0 2.671L0.683 0.495C3.542 1.117 4.879 1.117 6.216 1.117C7.304 1.117 8.393 0.992 9.449 0.869C10.506 0.743 11.563 0.62 12.683 0.62C19.118 0.62 24 5.408 24 12C24 18.592 19.118 23.38 12.683 23.38C11.563 23.38 10.506 23.254 9.449 23.131C8.393 23.006 7.304 22.883 6.216 22.883C4.879 22.883 3.542 22.883 0.683 23.505L0 21.329C3.731 20.552 4.476 19.058 4.476 14.956V14.951ZM19.526 11.998C19.526 6.402 17.007 3.074 12.685 3.074C10.012 3.074 8.332 4.537 8.332 9.044V14.951C8.332 19.459 10.012 20.921 12.685 20.921C17.007 20.921 19.526 17.593 19.526 11.998Z" />
    </svg>
  );
});

export default Icon;
