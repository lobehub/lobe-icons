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
      <path d="M9.887 5.283 4.453 8l3.853 1.927-4.123 2.061a.604.604 0 0 0 0 1.08l3.448 1.724-3.448 1.725a.604.604 0 0 0 0 1.08l5.704 2.852v-1.35l-4.084-2.042 3.178-1.59.906.453v-2.255l-.906.452-3.178-1.589 3.853-1.926.23.115Zm4.226 0v5.434l.23-.115 3.854 1.926-3.178 1.59-.906-.453v2.255l.906-.453 3.178 1.59-4.084 2.042v1.35l5.704-2.852a.604.604 0 0 0 0-1.08l-3.448-1.725 3.448-1.724a.604.604 0 0 0 0-1.08l-4.123-2.061L19.547 8Zm-2.717-2.708v20.821a.604.604 0 0 0 1.208 0V2.576a1.358 1.358 0 1 0-1.208 0" />
    </svg>
  );
});

export default Icon;
