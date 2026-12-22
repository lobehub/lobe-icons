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
      <Path
        d="M3.2 1.88L8.48 7.16V14.2A3.52 3.52 0 0 0 15.52 14.2V13.76L20.8 8.48V14.2A8.8 8.8 0 0 1 3.2 14.2Z"
        fill={color}
      />
      <Path d="M15.52 6.28L20.8 1V6.016L15.52 11.296Z" fill={color} />
    </Svg>
  );
});

Icon.displayName = 'UncensoredLabsMono';

export default Icon;
