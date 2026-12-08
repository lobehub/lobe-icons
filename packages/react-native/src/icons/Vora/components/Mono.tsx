import React, { memo } from 'react';
import { Path, Svg } from 'react-native-svg';

import type { RNIconProps } from '@/features';

const Icon = memo<RNIconProps>(({ size = 24, style, color = '#000000', ...rest }) => {
  return (
    <Svg
      color={color}
      fillRule="nonzero"
      height={size}
      style={style}
      viewBox="0 0 24 24"
      width={size}
      {...rest}
    >
      <Path d="M1.375 2H7.625L14.5 22H8.875L1.375 2Z" fill={color} />
      <Path d="M22.625 2H16.375L9.5 22H14.8125L22.625 2Z" fill={color} />
    </Svg>
  );
});

Icon.displayName = 'VoraMono';

export default Icon;
