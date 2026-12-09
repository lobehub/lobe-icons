import React, { memo } from 'react';
import { Path, Svg } from 'react-native-svg';

import type { RNIconProps } from '@/features';

const Icon = memo<RNIconProps>(({ size = 24, style, color = '#000000', ...rest }) => {
  return (
    <Svg
      color={color}
      fillRule="evenodd"
      height={size}
      style={style}
      viewBox="0 0 24 24"
      width={size}
      {...rest}
    >
      <Path d="M0 0h8v8h-8z" fill={color} />
      <Path d="M16 0h8v8h-8z" fill={color} />
      <Path d="M8 8h8v8h-8z" fill={color} />
      <Path d="M0 16h8v8h-8z" fill={color} />
      <Path d="M16 16h8v8h-8z" fill={color} />
    </Svg>
  );
});

Icon.displayName = 'SubQMono';

export default Icon;
