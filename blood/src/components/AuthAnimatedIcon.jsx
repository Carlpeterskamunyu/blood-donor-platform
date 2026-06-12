import React from 'react';
import { ANIMATED_AUTH_GIF } from '../constants/brandAssets';

export default function AuthAnimatedIcon({ size = 88 }) {
  return (
    <img
      src={ANIMATED_AUTH_GIF}
      alt="LifeFlow blood donation"
      width={size}
      height={size}
      className="lf-auth-animated-icon"
      draggable={false}
    />
  );
}
