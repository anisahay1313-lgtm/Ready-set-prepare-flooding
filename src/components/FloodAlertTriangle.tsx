/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface FloodAlertTriangleProps {
  level: 1 | 2 | 3;
  className?: string;
}

export const FloodAlertTriangle: React.FC<FloodAlertTriangleProps> = ({
  level,
  className = 'w-5 h-5'
}) => {
  // Official UK Environment Agency & British Red Cross alert color mappings
  // Level 1: Flood alert (Yellow/Amber)
  // Level 2: Flood warning (Amber/Red border with black house)
  // Level 3: Severe flood warning (Red border, red house, danger to life)
  const borderColor = level === 1 ? '#D97706' : level === 2 ? '#DC2626' : '#B91C1C';
  const fillColor = level === 1 ? '#FEF3C7' : level === 2 ? '#FFFFFF' : '#FEE2E2';
  const houseColor = level === 3 ? '#DC2626' : '#18181B';
  const waterColor = '#0284C7';

  return (
    <svg
      viewBox="0 0 48 44"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={
        level === 1
          ? 'Flood alert icon: flooding is possible'
          : level === 2
          ? 'Flood warning icon: flooding is expected'
          : 'Severe flood warning icon: danger to life'
      }
    >
      {/* Outer Warning Triangle */}
      <polygon
        points="24,3 46,41 2,41"
        fill={fillColor}
        stroke={borderColor}
        strokeWidth={level === 3 ? '4.5' : '3.5'}
        strokeLinejoin="round"
      />

      {/* Inner Red Ring for Severe Flood Warning */}
      {level === 3 && (
        <polygon
          points="24,7 43,39 5,39"
          fill="none"
          stroke="#EF4444"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}

      {/* House Silhouette */}
      <path
        d="M24 13L15 22H18V32H30V22H33L24 13Z"
        fill={houseColor}
      />

      {/* Chimney */}
      <rect x="26.5" y="15" width="2.5" height="4.5" fill={houseColor} />

      {/* Upper Water Wave */}
      <path
        d="M13 29C15 28 17 28 19 29C21 30 23 30 25 29C27 28 29 28 31 29C33 30 35 30 36 29"
        stroke={waterColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Lower Water Wave */}
      <path
        d="M11 34C13 33 15 33 17 34C19 35 21 35 23 34C25 33 27 33 29 34C31 35 33 35 35 34C37 33 38 33 39 34"
        stroke={waterColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
};
