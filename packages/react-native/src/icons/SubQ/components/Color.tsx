import React, { memo } from 'react';
import { Path, Svg } from 'react-native-svg';

import type { RNIconProps } from '@/features';

const Icon = memo<RNIconProps>(({ size = 24, style, ...rest }) => {
  return (
    <Svg height={size} style={style} viewBox="0 0 24 24" width={size} {...rest}>
      <Path d="M0 0h8v8h-8z" fill="#FEE235" />
      <Path d="M16 0h8v8h-8z" fill="#2F499E" />
      <Path d="M8 8h8v8h-8z" fill="#888" />
      <Path d="M0 16h8v8h-8z" fill="#EA5324" />
      <Path d="M16 16h8v8h-8z" fill="#3F7D3C" />
    </Svg>
  );
});

Icon.displayName = 'SubQColor';

export default Icon;
