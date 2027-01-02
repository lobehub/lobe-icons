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
      <path d="M12 22.408C4.653 22.408 0 19.714 0 14.571 0 10.653 0.367 6.98 0.98 4.041 1.347 1.592 2.694 1.224 4.163 2.204L7.347 4.408C8.816 5.388 10.286 5.633 12 5.633 13.714 5.633 15.184 5.388 16.653 4.408L19.837 2.204C21.306 1.224 22.653 1.592 23.02 4.041 23.633 6.98 24 10.653 24 14.571 24 19.714 19.347 22.408 12 22.408ZM2.694 15.551A4.041 4.041 0 0 1 10.776 15.551 1.224 1.224 0 0 1 8.327 15.551 1.592 1.592 0 0 0 5.143 15.551 1.224 1.224 0 0 1 2.694 15.551ZM13.224 15.551A4.041 4.041 0 0 1 21.306 15.551 1.224 1.224 0 0 1 18.857 15.551 1.592 1.592 0 0 0 15.673 15.551 1.224 1.224 0 0 1 13.224 15.551Z" />
    </svg>
  );
});

export default Icon;
