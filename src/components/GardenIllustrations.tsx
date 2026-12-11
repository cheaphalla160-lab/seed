import React from 'react';
import { FallingItemType } from '../types/game';

interface SpriteProps {
  className?: string;
  size?: number;
}

export const SunflowerSeedSprite: React.FC<SpriteProps> = ({ className = '', size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Teardrop sunflower seed shell */}
    <path
      d="M32 6C22 18 15 30 15 41C15 51.5 22.6 58 32 58C41.4 58 49 51.5 49 41C49 30 42 18 32 6Z"
      fill="#4A3525"
      stroke="#2D1E12"
      strokeWidth="2.5"
    />
    {/* Pale seed stripes */}
    <path
      d="M32 10C26 20 22 30 22 41C22 49 26 54 32 55"
      stroke="#EADBC8"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M32 10C38 20 42 30 42 41C42 49 38 54 32 55"
      stroke="#EADBC8"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path d="M32 9V55" stroke="#D4B896" strokeWidth="2.2" strokeLinecap="round" />
    {/* Cute friendly eyes */}
    <circle cx="27" cy="39" r="2.2" fill="#FFFDF9" />
    <circle cx="37" cy="39" r="2.2" fill="#FFFDF9" />
    <circle cx="27.5" cy="38.5" r="0.9" fill="#1E140C" />
    <circle cx="37.5" cy="38.5" r="0.9" fill="#1E140C" />
    <path d="M29 44C30.5 45.8 33.5 45.8 35 44" stroke="#FFFDF9" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const SoilSprite: React.FC<SpriteProps> = ({ className = '', size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Cozy rich soil mound */}
    <path
      d="M8 46C8 35 16 24 32 24C48 24 56 35 56 46C56 50.4 52.4 54 48 54H16C11.6 54 8 50.4 8 46Z"
      fill="#7C4A2D"
      stroke="#4A2B18"
      strokeWidth="2.5"
    />
    <path
      d="M12 46C14 37 21 30 32 30C43 30 50 37 52 46"
      fill="#8D5838"
    />
    {/* Pebbles & texture */}
    <circle cx="21" cy="43" r="2.6" fill="#5B341E" />
    <circle cx="43" cy="45" r="3" fill="#5B341E" />
    <circle cx="32" cy="48" r="2" fill="#A46B46" />
    <circle cx="26" cy="37" r="1.8" fill="#5B341E" />
    {/* Tiny clover leaf on top */}
    <path d="M32 24V15" stroke="#228B22" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="27" cy="14" rx="5" ry="3.2" transform="rotate(-22 27 14)" fill="#4ADE80" stroke="#166534" strokeWidth="1.8" />
    <ellipse cx="37" cy="14" rx="5" ry="3.2" transform="rotate(22 37 14)" fill="#4ADE80" stroke="#166534" strokeWidth="1.8" />
  </svg>
);

export const SunshineSprite: React.FC<SpriteProps> = ({ className = '', size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Warm outer glow */}
    <circle cx="32" cy="32" r="24" fill="#FEF08A" fillOpacity="0.45" />
    {/* Rays */}
    <g stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round">
      <line x1="32" y1="6" x2="32" y2="12" />
      <line x1="32" y1="52" x2="32" y2="58" />
      <line x1="6" y1="32" x2="12" y2="32" />
      <line x1="52" y1="32" x2="58" y2="32" />
      <line x1="13.6" y1="13.6" x2="18" y2="18" />
      <line x1="46" y1="46" x2="50.4" y2="50.4" />
      <line x1="50.4" y1="13.6" x2="46" y2="18" />
      <line x1="18" y1="46" x2="13.6" y2="50.4" />
    </g>
    {/* Sun face */}
    <circle cx="32" cy="32" r="15" fill="#FACC15" stroke="#D97706" strokeWidth="2.5" />
    <circle cx="27" cy="30" r="1.9" fill="#78350F" />
    <circle cx="37" cy="30" r="1.9" fill="#78350F" />
    <circle cx="24" cy="33" r="2" fill="#FB923C" fillOpacity="0.6" />
    <circle cx="40" cy="33" r="2" fill="#FB923C" fillOpacity="0.6" />
    <path d="M28.5 35C30 37 34 37 35.5 35" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const WaterDropSprite: React.FC<SpriteProps> = ({ className = '', size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 7C32 7 15 26 15 39C15 48.4 22.6 56 32 56C41.4 56 49 48.4 49 39C49 26 32 7 32 7Z"
      fill="#38BDF8"
      stroke="#0284C7"
      strokeWidth="2.5"
    />
    {/* Glossy highlight */}
    <path
      d="M23 35C22.5 39.5 24 44.5 27.5 47.5"
      stroke="#E0F2FE"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Cute eyes */}
    <circle cx="27.5" cy="38" r="2" fill="#0C4A6E" />
    <circle cx="36.5" cy="38" r="2" fill="#0C4A6E" />
    <path d="M29.5 43C31 44.5 33 44.5 34.5 43" stroke="#0C4A6E" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const ItemSprite: React.FC<{ type: FallingItemType; size?: number; className?: string }> = ({
  type,
  size = 48,
  className = '',
}) => {
  switch (type) {
    case 'sunflower_seed':
      return <SunflowerSeedSprite size={size} className={className} />;
    case 'soil':
      return <SoilSprite size={size} className={className} />;
    case 'sunshine':
      return <SunshineSprite size={size} className={className} />;
    case 'water':
      return <WaterDropSprite size={size} className={className} />;
  }
};

export const BasketSprite: React.FC<{ width?: number; height?: number }> = ({
  width = 112,
  height = 68,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 120 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Rim */}
    <rect x="6" y="14" width="108" height="14" rx="7" fill="#D99B52" stroke="#854D1E" strokeWidth="2.8" />
    {/* Woven basket body */}
    <path
      d="M14 28H106L96 62C94.5 66 90.8 68 86.5 68H33.5C29.2 68 25.5 66 24 62L14 28Z"
      fill="#C6843E"
      stroke="#854D1E"
      strokeWidth="2.8"
    />
    {/* Weave lines */}
    <path d="M20 40H100" stroke="#9A5E24" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M23 52H97" stroke="#9A5E24" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M36 28L40 67" stroke="#9A5E24" strokeWidth="2.2" />
    <path d="M60 28V67" stroke="#9A5E24" strokeWidth="2.2" />
    <path d="M84 28L80 67" stroke="#9A5E24" strokeWidth="2.2" />
    {/* Little sunflower emblem on basket */}
    <circle cx="60" cy="46" r="7.5" fill="#FACC15" stroke="#854D1E" strokeWidth="1.8" />
    <circle cx="60" cy="46" r="3.5" fill="#78350F" />
  </svg>
);

export type PlantVisualStage =
  | 'empty_pot'
  | 'soil_added'
  | 'seed_planted'
  | 'watered'
  | 'sunlit'
  | 'sprout_1'
  | 'sprout_2'
  | 'sprout_3'
  | 'sprout_4'
  | 'sprout_5'
  | 'grow_into'
  | 'bloom';

interface GardenPlanterSceneProps {
  stage: PlantVisualStage;
  onPlantTap?: () => void;
  interactiveHint?: string;
}

export const GardenPlanterScene: React.FC<GardenPlanterSceneProps> = ({
  stage,
  onPlantTap,
  interactiveHint,
}) => {
  const hasSoil = stage !== 'empty_pot';
  const hasSeed =
    stage === 'seed_planted' ||
    stage === 'watered' ||
    stage === 'sunlit';
  const isWatered = stage === 'watered' || stage === 'sunlit';
  const isSunlit = stage === 'sunlit' || stage === 'grow_into' || stage === 'bloom';

  const sproutLevel =
    stage === 'sprout_1'
      ? 1
      : stage === 'sprout_2'
      ? 2
      : stage === 'sprout_3'
      ? 3
      : stage === 'sprout_4'
      ? 4
      : stage === 'sprout_5'
      ? 5
      : 0;

  return (
    <div className="relative flex flex-col items-center justify-end w-full h-full select-none">
      {/* Sunbeams when sunlit or blooming */}
      {isSunlit && (
        <div className="absolute top-2 right-6 pointer-events-none flex items-center justify-center">
          <div className="animate-sun-spin">
            <SunshineSprite size={84} />
          </div>
        </div>
      )}

      {/* Animated water drops when watered */}
      {isWatered && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 pointer-events-none flex gap-5">
          <div className="animate-rain-drop" style={{ animationDelay: '0ms' }}>
            <WaterDropSprite size={28} />
          </div>
          <div className="animate-rain-drop" style={{ animationDelay: '280ms' }}>
            <WaterDropSprite size={24} />
          </div>
          <div className="animate-rain-drop" style={{ animationDelay: '520ms' }}>
            <WaterDropSprite size={28} />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onPlantTap}
        disabled={!onPlantTap}
        aria-label={interactiveHint || 'Sunflower planter'}
        className={`relative group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 rounded-3xl transition-transform duration-150 ${
          onPlantTap ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]' : 'cursor-default'
        }`}
      >
        <svg
          width="340"
          height="330"
          viewBox="0 0 340 330"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[290px] sm:w-[340px] h-auto drop-shadow-sm"
        >
          {/* Soft ground shadow */}
          <ellipse cx="170" cy="312" rx="108" ry="12" fill="#1F3A28" fillOpacity="0.14" />

          {/* Plant Growth Stages above soil */}
          {/* 1. Sprout Stages 1..5 */}
          {sproutLevel > 0 && (
            <g className="animate-gentle-sway" style={{ transformOrigin: '170px 218px' }}>
              {(() => {
                const stemHeight = 26 + sproutLevel * 18; // 44 to 116px
                const topY = 218 - stemHeight;
                const leafScale = 0.65 + sproutLevel * 0.14;
                return (
                  <g>
                    {/* Stem */}
                    <path
                      d={`M170 220 Q${168 - sproutLevel} ${220 - stemHeight * 0.5} 170 ${topY}`}
                      stroke="#16A34A"
                      strokeWidth={5 + sproutLevel * 0.7}
                      strokeLinecap="round"
                    />
                    {/* Left Leaf */}
                    <g transform={`translate(170, ${topY + 12}) scale(${leafScale})`}>
                      <path
                        d="M0 0 C-18 -18 -36 -14 -38 2 C-34 14 -14 14 0 0 Z"
                        fill="#4ADE80"
                        stroke="#15803D"
                        strokeWidth="2.5"
                      />
                      <path d="M-4 0 L-26 -2" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" />
                    </g>
                    {/* Right Leaf */}
                    <g transform={`translate(170, ${topY + 6}) scale(${leafScale})`}>
                      <path
                        d="M0 0 C18 -20 38 -15 39 2 C34 14 14 14 0 0 Z"
                        fill="#22C55E"
                        stroke="#15803D"
                        strokeWidth="2.5"
                      />
                      <path d="M4 0 L27 -2" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" />
                    </g>
                    {/* Extra pair of lower leaves at sprout 3+ */}
                    {sproutLevel >= 3 && (
                      <>
                        <path
                          d={`M170 ${topY + 42} C152 ${topY + 34} 138 ${topY + 38} 138 ${topY + 50} C144 ${topY + 56} 158 ${topY + 54} 170 ${topY + 42} Z`}
                          fill="#4ADE80"
                          stroke="#15803D"
                          strokeWidth="2.2"
                        />
                        <path
                          d={`M170 ${topY + 48} C188 ${topY + 40} 202 ${topY + 44} 202 ${topY + 56} C196 ${topY + 62} 182 ${topY + 60} 170 ${topY + 48} Z`}
                          fill="#22C55E"
                          stroke="#15803D"
                          strokeWidth="2.2"
                        />
                      </>
                    )}
                    {/* Little baby bud at sprout 5 */}
                    {sproutLevel === 5 && (
                      <circle cx="170" cy={topY - 4} r="9" fill="#FDE047" stroke="#15803D" strokeWidth="2.5" />
                    )}
                  </g>
                );
              })()}
            </g>
          )}

          {/* 2. Grow Into Stage (tall stalk + plump golden-green bud ready to bloom) */}
          {stage === 'grow_into' && (
            <g className="animate-gentle-sway" style={{ transformOrigin: '170px 218px' }}>
              <path
                d="M170 220 Q164 145 170 78"
                stroke="#15803D"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Broad leaves */}
              <path
                d="M168 174 C135 152 108 162 106 184 C118 198 148 194 168 174 Z"
                fill="#4ADE80"
                stroke="#166534"
                strokeWidth="2.5"
              />
              <path
                d="M172 152 C205 130 232 140 234 162 C222 176 192 172 172 152 Z"
                fill="#22C55E"
                stroke="#166534"
                strokeWidth="2.5"
              />
              <path
                d="M168 122 C140 104 118 112 116 132 C126 144 150 140 168 122 Z"
                fill="#4ADE80"
                stroke="#166534"
                strokeWidth="2.5"
              />
              {/* Plump glowing bud ready to bloom */}
              <circle cx="170" cy="68" r="26" fill="#FACC15" fillOpacity="0.28" />
              <path
                d="M170 42 C152 50 148 76 170 84 C192 76 188 50 170 42 Z"
                fill="#FDE047"
                stroke="#CA8A04"
                strokeWidth="2.8"
              />
              {/* Green sepals */}
              <path d="M150 72 C156 86 164 88 170 84" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
              <path d="M190 72 C184 86 176 88 170 84" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}

          {/* 3. Full Bloom Sunflower! */}
          {stage === 'bloom' && (
            <g className="animate-gentle-sway" style={{ transformOrigin: '170px 218px' }}>
              {/* Strong stem */}
              <path
                d="M170 220 Q165 150 170 92"
                stroke="#15803D"
                strokeWidth="11"
                strokeLinecap="round"
              />
              {/* Leaves */}
              <path
                d="M168 180 C130 156 100 168 98 190 C112 206 146 200 168 180 Z"
                fill="#4ADE80"
                stroke="#166534"
                strokeWidth="2.8"
              />
              <path
                d="M172 152 C210 128 240 140 242 162 C228 178 194 172 172 152 Z"
                fill="#22C55E"
                stroke="#166534"
                strokeWidth="2.8"
              />
              {/* Flower Head */}
              <g className="animate-petal-pop" style={{ transformOrigin: '170px 76px' }}>
                <circle cx="170" cy="76" r="64" fill="#FEF08A" fillOpacity="0.4" />
                {Array.from({ length: 14 }).map((_, idx) => {
                  const angle = (idx * 360) / 14;
                  return (
                    <ellipse
                      key={idx}
                      cx="170"
                      cy="32"
                      rx="11"
                      ry="23"
                      fill={idx % 2 === 0 ? '#FACC15' : '#FBBF24'}
                      stroke="#D97706"
                      strokeWidth="2.2"
                      transform={`rotate(${angle} 170 76)`}
                    />
                  );
                })}
                {/* Inner brown center with happy face */}
                <circle cx="170" cy="76" r="28" fill="#854D0E" stroke="#573106" strokeWidth="3" />
                <circle cx="170" cy="76" r="23" fill="#A16207" />
                <circle cx="161" cy="72" r="3" fill="#FFFBEB" />
                <circle cx="179" cy="72" r="3" fill="#FFFBEB" />
                <circle cx="162" cy="71" r="1.3" fill="#291705" />
                <circle cx="180" cy="71" r="1.3" fill="#291705" />
                <circle cx="155" cy="78" r="3.2" fill="#FB7185" fillOpacity="0.65" />
                <circle cx="185" cy="78" r="3.2" fill="#FB7185" fillOpacity="0.65" />
                <path
                  d="M162 82 C166 88 174 88 178 82"
                  stroke="#FFFBEB"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </g>
            </g>
          )}

          {/* Soil Mound inside Planter */}
          {hasSoil && (
            <g>
              <path
                d="M78 220 C84 196 122 184 170 184 C218 184 256 196 262 220 Z"
                fill={isWatered ? '#5C341B' : '#7C4A2D'}
                stroke="#4A2B18"
                strokeWidth="2.5"
              />
              <circle cx="125" cy="208" r="3" fill="#4A2B18" />
              <circle cx="212" cy="206" r="3.5" fill="#4A2B18" />
              <circle cx="182" cy="212" r="2.2" fill="#9A5F3D" />
            </g>
          )}

          {/* Seed tucked into soil during Step 2 */}
          {hasSeed && (
            <g transform="translate(142, 174)">
              <SunflowerSeedSprite size={56} />
            </g>
          )}

          {/* Cute Terracotta Garden Pot */}
          <rect
            x="64"
            y="214"
            width="212"
            height="24"
            rx="10"
            fill="#E07A5F"
            stroke="#9A3F29"
            strokeWidth="3"
          />
          <path
            d="M78 238 H262 L244 304 C242 309 237 312 232 312 H108 C103 312 98 309 96 304 L78 238 Z"
            fill="#D4694D"
            stroke="#9A3F29"
            strokeWidth="3"
          />
          {/* Pot Rim Highlight & Decorative Band */}
          <path d="M90 256 H250" stroke="#F4A261" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.6" />
          <circle cx="170" cy="278" r="10" fill="#F4A261" fillOpacity="0.4" />
        </svg>
      </button>
    </div>
  );
};
