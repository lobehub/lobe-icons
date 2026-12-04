import React, { memo } from 'react';
import { Defs, LinearGradient, Path, RadialGradient, Stop, Svg } from 'react-native-svg';

import type { RNIconProps } from '@/features';
import { useFillIds } from '@/hooks/useFillId';

import { TITLE } from '../style';

const Icon = memo<RNIconProps>(({ size = 24, style, ...rest }) => {
  const [a, b] = useFillIds(TITLE, 2);

  return (
    <Svg height={size} style={style} viewBox="0 0 24 24" width={size} {...rest}>
      <Path
        d="M5.438 0h13.124A5.438 5.438 0 0 1 24 5.438v13.124A5.438 5.438 0 0 1 18.562 24H5.438A5.438 5.438 0 0 1 0 18.562V5.438A5.438 5.438 0 0 1 5.438 0Z"
        fill={a.fill}
      />
      <Path
        d="M5.438 0h13.124A5.438 5.438 0 0 1 24 5.438v13.124A5.438 5.438 0 0 1 18.562 24H5.438A5.438 5.438 0 0 1 0 18.562V5.438A5.438 5.438 0 0 1 5.438 0Z"
        fill={b.fill}
      />
      <Path
        d="M7.078 7.031a1.078 1.078 0 0 1 2.156 0v2.727C10.106 9.212 11.032 8.906 12 8.906s1.894.306 2.766.852V7.031a1.078 1.078 0 0 1 2.156 0v9.938a1.078 1.078 0 0 1-2.156 0v-4.445c-1.061-1.07-1.979-1.462-2.766-1.462s-1.705.392-2.766 1.462v4.445a1.078 1.078 0 0 1-2.156 0Z"
        fill="#fff"
      />
      <Defs>
        <LinearGradient
          gradientUnits="userSpaceOnUse"
          id={a.id}
          x1="1.875"
          x2="22.125"
          y1="0.938"
          y2="23.063"
        >
          <Stop offset="0%" stopColor="#D35800" />
          <Stop offset="52%" stopColor="#C45100" />
          <Stop offset="100%" stopColor="#9C3F00" />
        </LinearGradient>
        <RadialGradient cx="18.24" cy="4.32" gradientUnits="userSpaceOnUse" id={b.id} r="22.8">
          <Stop offset="0%" stopColor="#FFD0B3" stopOpacity="0.55" />
          <Stop offset="42%" stopColor="#FFB594" stopOpacity="0.14" />
          <Stop offset="100%" stopColor="#FFB594" stopOpacity="0" />
        </RadialGradient>
      </Defs>
    </Svg>
  );
});

Icon.displayName = 'HopBaseColor';

export default Icon;
