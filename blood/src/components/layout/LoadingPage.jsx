import React from 'react';
import { Spin } from 'antd';

export default function LoadingPage() {
  return (
    <div className="lf-page lf-loading-page">
      <Spin size="large" />
      <p>Loading LifeFlow...</p>
    </div>
  );
}
