/**
 * orderconfirmation.tsx — FreshCart "Order Successful" Screen
 *
 * Dependency (install before use):
 *   npx expo install react-native-svg
 *   -- or --
 *   npm install react-native-svg
 *
 * Bootstrap Icons rendered as inline SVG paths via react-native-svg.
 * No emojis, no Unicode glyphs — pure BI vector icons.
 *
 * Responsive breakpoints via useWindowDimensions:
 *   mobile     < 480 px
 *   tablet-sm  480 – 767 px
 *   tablet     768 – 1023 px
 *   laptop     1024 – 1279 px
 *   desktop    ≥ 1280 px
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  useWindowDimensions,
  StatusBar,
  SafeAreaView,
  Platform,
  Linking,
} from 'react-native';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';

// ─────────────────────────────────────────────────────────────────────────────
// BOOTSTRAP ICON SVG COMPONENTS
// All paths sourced from Bootstrap Icons v1.11
// ─────────────────────────────────────────────────────────────────────────────

interface IconProps {
  size?: number;
  color?: string;
}

// bi-check-circle-fill
export const BiCheckCircleFill = ({ size = 24, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
  </Svg>
);

// bi-arrow-left
export const BiArrowLeft = ({ size = 20, color = '#222' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path
      fillRule="evenodd"
      d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"
    />
  </Svg>
);

// bi-cart3
export const BiCart3 = ({ size = 22, color = '#222' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l.84 4.479 9.144-.459L13.89 4H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
  </Svg>
);

// bi-bag-fill (logo)
export const BiBag = ({ size = 18, color = '#fff' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z" />
  </Svg>
);

// bi-truck (fast delivery)
export const BiTruck = ({ size = 28, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5v-7zm1.294 7.456A1.999 1.999 0 0 1 4.732 11h5.536a2.01 2.01 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456zM12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12v4zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
  </Svg>
);

// bi-shield-check (100% quality)
export const BiShieldCheck = ({ size = 28, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.775 11.775 0 0 1-2.517 2.453 7.159 7.159 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 0 1-1.048-.625 11.777 11.777 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 62.456 62.456 0 0 1 5.072.56z" />
    <Path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0z" />
  </Svg>
);

// bi-credit-card (secure payment)
export const BiCreditCard = ({ size = 28, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1H2zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7zm-6 2h2a.5.5 0 0 1 0 1H9a.5.5 0 0 1 0-1zm-4 0h1a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1z" />
  </Svg>
);

// bi-headset (help center)
export const BiHeadset = ({ size = 28, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.366a1 1 0 0 1-.866.5h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 .866.5H11.5A1.5 1.5 0 0 0 13 12h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6a5 5 0 0 0-5-5z" />
  </Svg>
);

// bi-house-door-fill (home nav)
export const BiHouse = ({ size = 22, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5z" />
  </Svg>
);

// bi-grid-fill (categories nav)
export const BiGrid = ({ size = 22, color = '#777' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zm8 0A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm-8 8A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm8 0A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5v-3z" />
  </Svg>
);

// bi-bag-check-fill (orders nav)
export const BiBagCheck = ({ size = 22, color = '#777' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path
      fillRule="evenodd"
      d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5v-.5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0zm-.646 5.354a.5.5 0 0 0-.708-.708L7.5 10.793 6.354 9.646a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0l3-3z"
    />
  </Svg>
);

// bi-person-fill (profile nav)
export const BiPerson = ({ size = 22, color = '#777' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
  </Svg>
);

// bi-google-play (download)
export const BiGooglePlay = ({ size = 20, color = '#fff' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M14.222 9.374c1.037-.61 1.037-2.137 0-2.748L11.528 5.04 8.32 8l3.207 2.96 2.694-1.586zm-3.595 2.116L7.583 8.68 1.03 14.73c.201 1.029 1.36 1.61 2.303 1.055l7.294-4.295zM1 13.396V2.604L6.846 8 1 13.396zM1.03 1.27l6.553 6.05 3.044-2.81L2.333.215C1.39-.341.229.24 1.03 1.27z" />
  </Svg>
);

// bi-apple (app store)
export const BiApple = ({ size = 20, color = '#fff' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282z" />
  </Svg>
);

// bi-star-fill (for footer rating)
export const BiStarFill = ({ size = 14, color = '#F5A623' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
  </Svg>
);

// bi-tag (offers top nav)
export const BiTag = ({ size = 18, color = '#555' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0z" />
    <Path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1zm0 5.586 7 7L13.586 9l-7-7H2v4.586z" />
  </Svg>
);

// bi-receipt (orders top nav)
export const BiReceipt = ({ size = 18, color = '#555' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M1.92.506a.5.5 0 0 1 .434.14L3 1.293l.646-.647a.5.5 0 0 1 .708 0L5 1.293l.646-.647a.5.5 0 0 1 .708 0L7 1.293l.646-.647a.5.5 0 0 1 .708 0L9 1.293l.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .801.13l.5 1A.5.5 0 0 1 15 2v12a.5.5 0 0 1-.053.224l-.5 1a.5.5 0 0 1-.8.13L13 14.707l-.646.647a.5.5 0 0 1-.708 0L11 14.707l-.646.647a.5.5 0 0 1-.708 0L9 14.707l-.646.647a.5.5 0 0 1-.708 0L7 14.707l-.646.647a.5.5 0 0 1-.708 0L5 14.707l-.646.647a.5.5 0 0 1-.708 0L3 14.707l-.646.647a.5.5 0 0 1-.801-.13l-.5-1A.5.5 0 0 1 1 14V2a.5.5 0 0 1 .053-.224l.5-1a.5.5 0 0 1 .367-.27zm.217 1.338L2 2.118v11.764l.137.274.51-.51a.5.5 0 0 1 .707 0l.646.647.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.509.509.137-.274V2.118l-.137-.274-.51.51a.5.5 0 0 1-.707 0L12 1.707l-.646.647a.5.5 0 0 1-.708 0L10 1.707l-.646.647a.5.5 0 0 1-.708 0L8 1.707l-.646.647a.5.5 0 0 1-.708 0L6 1.707l-.646.647a.5.5 0 0 1-.708 0L4 1.707l-.646.647a.5.5 0 0 1-.708 0l-.509-.51z" />
    <Path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5zm8-6a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5z" />
  </Svg>
);

// bi-box-arrow-up-right (external link)
export const BiExternalLink = ({ size = 14, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path
      fillRule="evenodd"
      d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"
    />
    <Path
      fillRule="evenodd"
      d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"
    />
  </Svg>
);

// bi-sparkle (decorative success stars)
export const BiStars = ({ size = 20, color = '#F5A623' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828l.645-1.937zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.734 1.734 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.734 1.734 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.734 1.734 0 0 0 3.407 2.31l.387-1.162zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.156 1.156 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.156 1.156 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732L10.863.1z" />
  </Svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS & BREAKPOINTS
// ─────────────────────────────────────────────────────────────────────────────

const GREEN = '#2E7D32';
const GREEN_DARK = '#1B5E20';
const GREEN_LIGHT = '#E8F5E9';
const BORDER = '#E2EAE2';
const SURFACE = '#F6FAF6';
const TEXT_DARK = '#111';
const TEXT_MID = '#444';
const TEXT_MUTED = '#777';

type Breakpoint = 'mobile' | 'tablet-sm' | 'tablet' | 'laptop' | 'desktop';

const getBP = (w: number): Breakpoint => {
  if (w < 480) return 'mobile';
  if (w < 768) return 'tablet-sm';
  if (w < 1024) return 'tablet';
  if (w < 1280) return 'laptop';
  return 'desktop';
};

// ─────────────────────────────────────────────────────────────────────────────
// TOP NAV BAR (tablet / laptop / desktop — no sidebar)
// ─────────────────────────────────────────────────────────────────────────────

const TopBar = ({ cartCount = 3, onNavigate }: { cartCount?: number; onNavigate?: (page: any) => void }) => (
  <View style={s.topBar}>
    {/* Brand */}
    <TouchableOpacity style={s.brand} activeOpacity={0.75} onPress={() => onNavigate?.('home')}>
      <View style={s.logoBox}>
        <BiBag size={17} color="#fff" />
      </View>
      <Text style={s.brandText}>FreshCart</Text>
    </TouchableOpacity>

    {/* Nav items */}
    <View style={s.topNav}>
      {([
        { label: 'Offers', Icon: BiTag, active: false, page: 'offers' },
        { label: 'Orders', Icon: BiReceipt, active: true, page: 'orders' },
        { label: 'Profile', Icon: BiPerson, active: false, page: 'account' },
      ] as const).map(({ label, Icon, active, page }) => (
        <TouchableOpacity key={label} style={s.topNavItem} activeOpacity={0.8} onPress={() => onNavigate?.(page)}>
          <Icon size={17} color={active ? GREEN : '#555'} />
          <Text style={[s.topNavLabel, active && { color: GREEN, fontWeight: '700' }]}>
            {label}
          </Text>
          {active && <View style={s.topNavUnderline} />}
        </TouchableOpacity>
      ))}

      {/* Cart with badge */}
      <TouchableOpacity style={s.topNavItem} activeOpacity={0.8} onPress={() => onNavigate?.('cart')}>
        <View style={s.iconWrap}>
          <BiCart3 size={17} color="#555" />
          <View style={s.badge}>
            <Text style={s.badgeText}>{cartCount}</Text>
          </View>
        </View>
        <Text style={s.topNavLabel}>Cart</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE NAV HEADER ROW (back arrow + logo + cart)
// ─────────────────────────────────────────────────────────────────────────────

const MobileHeader = ({ onNavigate }: { onNavigate?: (page: any) => void }) => (
  <View style={s.mobileHeader}>
    <TouchableOpacity style={{ padding: 4 }} activeOpacity={0.75} onPress={() => onNavigate?.('orders')}>
      <BiArrowLeft size={20} color={TEXT_DARK} />
    </TouchableOpacity>
    <TouchableOpacity style={s.brand} activeOpacity={0.75} onPress={() => onNavigate?.('home')}>
      <View style={s.logoBox}>
        <BiBag size={15} color="#fff" />
      </View>
      <Text style={s.brandText}>FreshCart</Text>
    </TouchableOpacity>
    <TouchableOpacity style={{ padding: 4 }} activeOpacity={0.8} onPress={() => onNavigate?.('cart')}>
      <View style={s.iconWrap}>
        <BiCart3 size={22} color={TEXT_DARK} />
        <View style={s.badge}>
          <Text style={s.badgeText}>3</Text>
        </View>
      </View>
    </TouchableOpacity>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE STRIP
// ─────────────────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    Icon: BiTruck,
    title: 'Fast Delivery',
    sub: 'Get your order in 10-30 mins',
    subMobile: '10-30 mins',
  },
  {
    Icon: BiShieldCheck,
    title: '100% Quality',
    sub: 'Fresh & handpicked products',
    subMobile: 'Fresh produce',
  },
  {
    Icon: BiCreditCard,
    title: 'Secure Payment',
    sub: 'Multiple payment options',
    subMobile: 'Safe & Secure',
  },
  {
    Icon: BiHeadset,
    title: 'Help Center',
    sub: '24x7 Customer support',
    subMobile: '24x7 Support',
  },
] as const;

const FeatureStrip = ({ bp }: { bp: Breakpoint }) => {
  const isMobile = bp === 'mobile' || bp === 'tablet-sm';
  const iconSize = isMobile ? 24 : 30;

  return (
    <View style={[s.featureStrip, isMobile && s.featureStripMobile]}>
      {FEATURES.map(({ Icon, title, sub, subMobile }) => (
        <View key={title} style={[s.featureItem, isMobile && s.featureItemMobile]}>
          <View style={s.featureIconBox}>
            <Icon size={iconSize} color={GREEN} />
          </View>
          <View style={{ flex: isMobile ? 0 : 1 }}>
            <Text style={[s.featureTitle, isMobile && s.featureTitleMobile]}>
              {title}
            </Text>
            {!isMobile && (
              <Text style={s.featureSub}>{sub}</Text>
            )}
            {isMobile && (
              <Text style={s.featureSubMobile}>{subMobile}</Text>
            )}
          </View>
        </View>
      ))}
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER (desktop / laptop / tablet)
// ─────────────────────────────────────────────────────────────────────────────

const Footer = ({ bp, onNavigate }: { bp: Breakpoint; onNavigate?: (page: any) => void }) => {
  const isTablet = bp === 'tablet';
  const cols = isTablet ? 2 : 4;

  return (
    <View style={s.footer}>
      <View style={[s.footerGrid, { flexWrap: 'wrap' }]}>
        {/* FreshCart col */}
        <View style={[s.footerCol, { width: isTablet ? '50%' : '25%' }]}>
          <Text style={s.footerColTitle}>FreshCart</Text>
          {['About Us', 'Careers', 'Blog', 'Contact Us'].map(item => (
            <TouchableOpacity key={item} activeOpacity={0.7} onPress={() => item === 'Contact Us' ? onNavigate?.('help') : onNavigate?.('home')}>
              <Text style={s.footerLink}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Categories col */}
        <View style={[s.footerCol, { width: isTablet ? '50%' : '25%' }]}>
          <Text style={s.footerColTitle}>Categories</Text>
          {['Fruits', 'Vegetables', 'Dairy', 'Snacks'].map(item => (
            <TouchableOpacity key={item} activeOpacity={0.7} onPress={() => onNavigate?.('categories')}>
              <Text style={s.footerLink}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Customer Care col */}
        <View style={[s.footerCol, { width: isTablet ? '50%' : '25%' }]}>
          <Text style={s.footerColTitle}>Customer Care</Text>
          {['Help Center', 'FAQs', 'Terms & Conditions', 'Privacy Policy'].map(item => (
            <TouchableOpacity key={item} activeOpacity={0.7} onPress={() => item === 'Help Center' ? onNavigate?.('help') : item === 'FAQs' ? onNavigate?.('faqs') : undefined}>
              <Text style={s.footerLink}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Download col */}
        <View style={[s.footerCol, { width: isTablet ? '50%' : '25%' }]}>
          <Text style={s.footerColTitle}>Download App</Text>
          {/* Google Play */}
          <TouchableOpacity
            style={s.storeBtn}
            activeOpacity={0.85}
            onPress={() => Linking.openURL('https://play.google.com')}
          >
            <BiGooglePlay size={20} color="#fff" />
            <View>
              <Text style={s.storeBtnSub}>GET IT ON</Text>
              <Text style={s.storeBtnMain}>Google Play</Text>
            </View>
          </TouchableOpacity>
          {/* App Store */}
          <TouchableOpacity
            style={[s.storeBtn, { marginTop: 8 }]}
            activeOpacity={0.85}
            onPress={() => Linking.openURL('https://apps.apple.com')}
          >
            <BiApple size={20} color="#fff" />
            <View>
              <Text style={s.storeBtnSub}>Download on the</Text>
              <Text style={s.storeBtnMain}>App Store</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={s.footerDivider} />
      <Text style={s.footerCopy}>© 2024 FreshCart. All rights reserved.</Text>
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// BOTTOM NAV BAR (mobile + tablet-sm)
// ─────────────────────────────────────────────────────────────────────────────

const BottomNav = ({ onNavigate }: { onNavigate?: (page: any) => void }) => {
  const NAV = [
    { label: 'Home', Icon: BiHouse, active: false, page: 'home' },
    { label: 'Categories', Icon: BiGrid, active: false, page: 'categories' },
    { label: 'Cart', Icon: BiCart3, active: false, badge: 3, page: 'cart' },
    { label: 'Orders', Icon: BiBagCheck, active: true, page: 'orders' },
    { label: 'Profile', Icon: BiPerson, active: false, page: 'account' },
  ] as const;

  return (
    <View style={s.bottomNav}>
      {NAV.map(({ label, Icon, active, page, ...rest }) => (
        <TouchableOpacity key={label} style={s.navItem} activeOpacity={0.75} onPress={() => onNavigate?.(page)}>
          {active && <View style={s.navActiveLine} />}
          <View style={s.iconWrap}>
            <Icon size={22} color={active ? GREEN : TEXT_MUTED} />
            {'badge' in rest && rest.badge ? (
              <View style={s.badge}>
                <Text style={s.badgeText}>{rest.badge}</Text>
              </View>
            ) : null}
          </View>
          <Text style={[s.navLabel, active && { color: GREEN, fontWeight: '700' }]}>
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function OrderConfirmationScreen({ onNavigate }: { onNavigate?: (page: any) => void }) {
  const { width } = useWindowDimensions();
  const bp = getBP(width);

  const isMobileOrSm = bp === 'mobile' || bp === 'tablet-sm';
  const isTabletUp = !isMobileOrSm;
  const isDesktopOrLap = bp === 'laptop' || bp === 'desktop';

  /* Layout sizing */
  const contentMaxW =
    bp === 'desktop' ? 1000 :
      bp === 'laptop' ? 860 :
        bp === 'tablet' ? 680 : '100%';

  const padH = isDesktopOrLap ? 40 : bp === 'tablet' ? 28 : 16;

  /* Hero image sizes */
  const heroH =
    bp === 'desktop' ? 380 :
      bp === 'laptop' ? 340 :
        bp === 'tablet' ? 300 :
          bp === 'tablet-sm' ? 240 : 220;

  /* Check icon + title sizes */
  const checkSize = isDesktopOrLap ? 80 : bp === 'tablet' ? 70 : 60;
  const titleSize = isDesktopOrLap ? 28 : bp === 'tablet' ? 25 : 22;
  const sparkSize = isDesktopOrLap ? 20 : 16;

  return (
    <SafeAreaView style={s.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Top nav bar — tablet and above */}
      {isTabletUp && <TopBar onNavigate={onNavigate} />}

      {/* Mobile header row */}
      {isMobileOrSm && <MobileHeader onNavigate={onNavigate} />}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: isMobileOrSm ? 100 : 40 }}
      >
        {/* ── Hero section ── */}
        <View style={s.heroSection}>
          {/* Farmland background image */}
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=85',
            }}
            style={[s.heroBg, { height: heroH }]}
            resizeMode="cover"
          />
          {/* Gradient overlay */}
          <View style={[s.heroOverlay, { height: heroH }]} />

          {/* Responsive contents wrapper */}
          <View style={[s.heroContent, { paddingHorizontal: padH }]}>
            <View
              style={[
                s.layoutContainer,
                isDesktopOrLap && { flexDirection: 'row', gap: 24, alignItems: 'stretch' },
                { maxWidth: typeof contentMaxW === 'number' ? contentMaxW : undefined }
              ]}
            >
              {/* Success Info Card */}
              <View
                style={[
                  s.heroCard,
                  isDesktopOrLap ? { flex: 1.1 } : { width: '100%', marginBottom: 20 },
                  {
                    paddingVertical: isDesktopOrLap ? 36 : bp === 'tablet' ? 32 : 24,
                    paddingHorizontal: isDesktopOrLap ? 40 : bp === 'tablet' ? 30 : 20,
                  },
                ]}
              >
                {/* Sparkle + Check icon */}
                <View style={s.checkRow}>
                  <BiStars size={sparkSize} color="#F5A623" />
                  <View style={[s.checkCircle, { width: checkSize, height: checkSize, borderRadius: checkSize / 2 }]}>
                    <BiCheckCircleFill size={checkSize * 0.65} color="#fff" />
                  </View>
                  <BiStars size={sparkSize} color="#F5A623" />
                </View>

                <Text style={[s.successTitle, { fontSize: titleSize }]}>
                  Order Successful!
                </Text>
                <Text style={[s.successSub, { fontSize: isDesktopOrLap ? 15 : 14 }]}>
                  Thank you for your order!{'\n'}
                  Your fresh products have been scheduled for delivery.
                </Text>
                <Text style={[s.orderNum, { fontSize: isDesktopOrLap ? 16 : 15 }]}>
                  Order No: <Text style={{ color: TEXT_DARK }}>#FC-872951</Text>
                </Text>

                {/* View Order button */}
                <TouchableOpacity
                  style={[
                    s.btnPrimary,
                    {
                      width: '100%',
                      paddingVertical: isDesktopOrLap ? 14 : 12,
                      marginTop: 24,
                    },
                  ]}
                  activeOpacity={0.85}
                  onPress={() => onNavigate?.('orders')}
                >
                  <BiReceipt size={16} color="#fff" />
                  <Text style={[s.btnPrimaryText, { fontSize: isDesktopOrLap ? 16 : 15 }]}>
                    View My Orders
                  </Text>
                </TouchableOpacity>

                {/* Back to Home */}
                <TouchableOpacity
                  style={s.backHomeBtn}
                  activeOpacity={0.75}
                  onPress={() => onNavigate?.('home')}
                >
                  <Text style={[s.backHomeText, { fontSize: isDesktopOrLap ? 15 : 14 }]}>
                    Back to Home
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Order Status Stepper Card */}
              <View
                style={[
                  s.trackingCard,
                  isDesktopOrLap ? { flex: 0.9 } : { width: '100%' },
                  {
                    paddingVertical: isDesktopOrLap ? 32 : bp === 'tablet' ? 28 : 20,
                    paddingHorizontal: isDesktopOrLap ? 36 : bp === 'tablet' ? 28 : 20,
                  },
                ]}
              >
                <Text style={s.trackingCardTitle}>Order Tracking Status</Text>
                <Text style={s.etaText}>Estimated Delivery: <Text style={{ fontWeight: '800', color: GREEN }}>4:45 PM - 5:00 PM</Text></Text>

                <View style={s.stepperContainer}>
                  {/* Step 1 */}
                  <View style={s.verticalStep}>
                    <View style={s.stepLeftCol}>
                      <View style={[s.stepCircle, s.stepDone]}>
                        <Text style={s.stepCheckText}>✓</Text>
                      </View>
                      <View style={[s.verticalLine, s.lineDone]} />
                    </View>
                    <View style={s.stepRightCol}>
                      <Text style={s.stepLabelActive}>Order Placed</Text>
                      <Text style={s.stepTime}>04:05 PM · Placed successfully</Text>
                    </View>
                  </View>

                  {/* Step 2 */}
                  <View style={s.verticalStep}>
                    <View style={s.stepLeftCol}>
                      <View style={[s.stepCircle, s.stepDone]}>
                        <Text style={s.stepCheckText}>✓</Text>
                      </View>
                      <View style={[s.verticalLine, s.lineDone]} />
                    </View>
                    <View style={s.stepRightCol}>
                      <Text style={s.stepLabelActive}>Order Confirmed</Text>
                      <Text style={s.stepTime}>04:12 PM · FreshCart is packing items</Text>
                    </View>
                  </View>

                  {/* Step 3 */}
                  <View style={s.verticalStep}>
                    <View style={s.stepLeftCol}>
                      <View style={[s.stepCircle, s.stepActive]}>
                        <View style={s.stepInnerCircle} />
                      </View>
                      <View style={s.verticalLine} />
                    </View>
                    <View style={s.stepRightCol}>
                      <Text style={s.stepLabelActive}>Out for Delivery</Text>
                      <Text style={s.stepTime}>04:30 PM · Delivery partner has picked up your fresh basket</Text>
                    </View>
                  </View>

                  {/* Step 4 */}
                  <View style={s.verticalStep}>
                    <View style={s.stepLeftCol}>
                      <View style={s.stepCircle}>
                        <Text style={s.stepPendingNumber}>4</Text>
                      </View>
                    </View>
                    <View style={s.stepRightCol}>
                      <Text style={s.stepLabel}>Delivered</Text>
                      <Text style={s.stepTime}>Expected by 5:00 PM</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ── Salad Basket Illustration (statically placed, no overlap bug) ── */}
        <View style={s.basketContainer}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
            }}
            style={[
              s.basketImg,
              {
                width: isDesktopOrLap ? 340 : bp === 'tablet' ? 280 : 220,
                height: isDesktopOrLap ? 220 : bp === 'tablet' ? 180 : 140,
              },
            ]}
            resizeMode="contain"
          />
        </View>

        {/* ── Feature strip ── */}
        <View style={{ paddingHorizontal: padH, marginBottom: 12 }}>
          <View style={isDesktopOrLap ? { alignSelf: 'center', width: contentMaxW } : undefined}>
            <FeatureStrip bp={bp} />
          </View>
        </View>

        {/* ── Footer ── */}
        {isTabletUp && (
          <View style={{ paddingHorizontal: padH }}>
            <View style={isDesktopOrLap ? { alignSelf: 'center', width: contentMaxW } : undefined}>
              <Footer bp={bp} onNavigate={onNavigate} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom nav — mobile & tablet-sm */}
      {isMobileOrSm && <BottomNav onNavigate={onNavigate} />}
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // ── Top Bar ──────────────────────────────────────────────────────────────
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: 18,
    fontWeight: '800',
    color: GREEN,
    letterSpacing: 0.2,
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },
  topNavItem: {
    alignItems: 'center',
    gap: 3,
    position: 'relative',
    paddingVertical: 2,
  },
  topNavLabel: {
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
  },
  topNavUnderline: {
    position: 'absolute',
    bottom: -14,
    left: 0,
    right: 0,
    height: 2.5,
    backgroundColor: GREEN,
    borderRadius: 2,
  },

  // ── Mobile Header ─────────────────────────────────────────────────────────
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  // ── Icon helpers ──────────────────────────────────────────────────────────
  iconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -8,
    backgroundColor: '#E65100',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },

  // ── Hero ─────────────────────────────────────────────────────────────────
  heroSection: {
    position: 'relative',
    overflow: 'visible',
  },
  heroBg: {
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  heroContent: {
    position: 'relative',
    alignItems: 'center',
    paddingTop: 20,
  },
  heroCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    borderWidth: 1,
    borderColor: 'rgba(46,125,50,0.10)',
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  checkCircle: {
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: GREEN,
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  successTitle: {
    fontWeight: '800',
    color: GREEN_DARK,
    textAlign: 'center',
    letterSpacing: 0.2,
    marginBottom: 8,
  },
  successSub: {
    color: TEXT_MID,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 12,
  },
  orderNum: {
    fontWeight: '700',
    color: TEXT_MID,
    textAlign: 'center',
  },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: GREEN,
    borderRadius: 30,
    elevation: 3,
    shadowColor: GREEN,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  btnPrimaryText: {
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  backHomeBtn: {
    marginTop: 14,
    paddingVertical: 6,
  },
  backHomeText: {
    color: GREEN,
    fontWeight: '600',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },

  // ── Responsive Layout & Stepper Styles ───────────────────────────────────
  layoutContainer: {
    width: '100%',
    alignItems: 'stretch',
  },
  trackingCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    borderWidth: 1,
    borderColor: 'rgba(46,125,50,0.10)',
  },
  trackingCardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: GREEN_DARK,
    marginBottom: 6,
  },
  etaText: {
    fontSize: 14,
    color: TEXT_MID,
    marginBottom: 20,
  },
  stepperContainer: {
    width: '100%',
  },
  verticalStep: {
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 65,
  },
  stepLeftCol: {
    alignItems: 'center',
    width: 24,
    marginRight: 12,
  },
  stepRightCol: {
    flex: 1,
    paddingTop: 2,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDone: {
    borderColor: GREEN,
    backgroundColor: GREEN,
  },
  stepActive: {
    borderColor: GREEN,
    backgroundColor: '#fff',
  },
  stepInnerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: GREEN,
  },
  stepCheckText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
  },
  stepPendingNumber: {
    color: '#999',
    fontSize: 11,
    fontWeight: '700',
  },
  verticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#eee',
    marginVertical: 4,
  },
  lineDone: {
    backgroundColor: GREEN,
  },
  stepLabelActive: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_MUTED,
  },
  stepTime: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  basketContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    width: '100%',
  },
  basketImg: {
    borderRadius: 12,
  },

  // ── Feature Strip ─────────────────────────────────────────────────────────
  featureStrip: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 18,
    paddingHorizontal: 12,
    gap: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  featureStripMobile: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    gap: 4,
  },
  featureItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingHorizontal: 6,
  },
  featureItemMobile: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 2,
  },
  featureIconBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: TEXT_DARK,
    marginBottom: 2,
  },
  featureTitleMobile: {
    fontSize: 11,
    textAlign: 'center',
    fontWeight: '700',
  },
  featureSub: {
    fontSize: 12,
    color: TEXT_MUTED,
    lineHeight: 16,
  },
  featureSubMobile: {
    fontSize: 10,
    color: TEXT_MUTED,
    textAlign: 'center',
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    backgroundColor: '#fff',
    paddingTop: 28,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    marginTop: 20,
  },
  footerGrid: {
    flexDirection: 'row',
    gap: 0,
  },
  footerCol: {
    paddingHorizontal: 8,
    marginBottom: 20,
  },
  footerColTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: TEXT_DARK,
    marginBottom: 10,
    letterSpacing: 0.1,
  },
  footerLink: {
    fontSize: 13,
    color: TEXT_MUTED,
    marginBottom: 6,
    lineHeight: 20,
  },
  storeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#111',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  storeBtnSub: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 0.3,
  },
  storeBtnMain: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.1,
  },
  footerDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 16,
  },
  footerCopy: {
    fontSize: 12,
    color: TEXT_MUTED,
    textAlign: 'center',
  },

  // ── Bottom Nav ────────────────────────────────────────────────────────────
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: BORDER,
    paddingBottom: Platform.OS === 'ios' ? 22 : 8,
    paddingTop: 8,
    paddingHorizontal: 4,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -3 },
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    position: 'relative',
    paddingTop: 4,
  },
  navActiveLine: {
    position: 'absolute',
    top: 0,
    width: 32,
    height: 3,
    backgroundColor: GREEN,
    borderRadius: 2,
  },
  navLabel: {
    fontSize: 10,
    color: TEXT_MUTED,
    fontWeight: '500',
  },
});