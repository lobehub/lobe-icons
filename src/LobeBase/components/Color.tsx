'use client';

import { memo } from 'react';

import { useFillId } from '@/hooks/useFillId';
import type { IconType } from '@/types';

import { TITLE } from '../style';

const Icon: IconType = memo(({ size = '1em', style, ...rest }) => {
  const { id, fill } = useFillId(TITLE);

  return (
    <svg
      fill="none"
      height={size}
      style={{ flex: 'none', lineHeight: 1, ...style }}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{TITLE}</title>
      <g clipPath={fill}>
        <path d="M24 8.6V5.2A3.2 3.2 0 0 0 20.8 2v6.6z" fill="#7cde4a" />
        <path d="M3.2 8.6H0v4h3.2z" fill="#f0454a" />
        <path d="M24 8.6h-3.2v4H24z" fill="#4aa7f0" />
        <path d="M.001 16.6V19a3.2 3.2 0 0 0 3.2 3.2v-5.6z" fill="#7cde4a" />
        <path d="M20.8 16.6H24v-4h-3.2z" fill="#f0454a" />
        <path d="M.001 16.6h3.2v-4h-3.2z" fill="#4aa7f0" />
        <path
          d="M24 16.6V19a3.2 3.2 0 0 1-3.2 3.2h-.405q.405-.902.405-2.12 0-1.561-.497-2.445a2.9 2.9 0 0 0-.956-1.035zm-8.873.74q1.311 0 1.854.635.565.633.565 2.106 0 1.041-.543 1.517-.52.475-1.876.475h-2.373v-1.992q0-1.088.204-1.676.203-.589.723-.815.52-.25 1.446-.25M9.544 12.6q-.044.362-.044.71v3.29H3.2v-4zm5.583-1.396q.927 0 1.379.498.309.31.417.898h-4.108q.117-.608.46-.92.541-.476 1.852-.476"
          fill="#8b4dce"
        />
        <path
          d="M14.4 8.6h6.4v4h-.71q-.174-1.83-1.279-2.822Q17.5 8.6 15.127 8.6q-1.36 0-2.327.263V8.6H0V5.2A3.2 3.2 0 0 1 3.2 2h11.2z"
          fill="#8b4dce"
        />
        <path
          d="M9.501 22.2h-6.3v-5.6h6.3zm11.3-9.6v4h-1.453a4 4 0 0 0-.626-.346 2.46 2.46 0 0 0 1.04-1.2 4.15 4.15 0 0 0 .361-1.744q0-.37-.032-.71zm-3.877 0q.058.315.058.71 0 .975-.407 1.381-.384.385-1.446.385-.904 0-1.582.204-.656.204-.95.566.069-.362.09-.68.045-.316.046-.724.023-.43.023-1.132 0-.395.06-.71zm3.877-4h-5.9l-.002.002q-1.628.028-2.663.45-1.108.454-1.718 1.178a4 4 0 0 0-.813 1.518q-.11.435-.16.852H3.201v-4h11.2V2h6.4z"
          fill="#e86aab"
        />
      </g>
      <defs>
        <clipPath id={id}>
          <path d="M0 0h24v24H0z" fill="#fff" />
        </clipPath>
      </defs>
    </svg>
  );
});

export default Icon;
