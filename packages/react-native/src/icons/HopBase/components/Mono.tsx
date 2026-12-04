import React, { memo } from 'react';
import { Path, Svg } from 'react-native-svg';

import type { RNIconProps } from '@/features';

const Icon = memo<RNIconProps>(({ size = 24, style, color = '#000000', ...rest }) => {
  return (
    <Svg color={color} height={size} style={style} viewBox="0 0 24 24" width={size} {...rest}>
      <Path
        d="M3.86 3.783a1.783 1.783 0 0 1 3.566 0v4.509C8.867 7.389 10.4 6.884 12 6.884s3.133.505 4.574 1.408V3.783a1.783 1.783 0 0 1 3.566 0v16.434a1.783 1.783 0 0 1-3.566 0v-7.351C14.82 11.098 13.301 10.45 12 10.45s-2.82.648-4.574 2.416v7.351a1.783 1.783 0 0 1-3.566 0Z"
        fill={color}
      />
    </Svg>
  );
});

Icon.displayName = 'HopBaseMono';

export default Icon;
