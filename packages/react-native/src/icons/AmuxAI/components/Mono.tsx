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
        d="M0 19.8C0 19.8 4 3 12 3C20 3 24 19.8 24 19.8Q24 21 22.8 21C18 21 17.6 13.4 12 13.4C6.4 13.4 6 21 1.2 21Q0 21 0 19.8Z"
        fill={color}
      />
    </Svg>
  );
});

Icon.displayName = 'AmuxAIMono';

export default Icon;
