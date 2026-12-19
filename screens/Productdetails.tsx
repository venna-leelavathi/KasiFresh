/**
 * productdetails.tsx — FreshCart "Cart / My Cart" Screen
 *
 * Dependency (install before use):
 *   npx expo install react-native-svg
 *   -- or --
 *   npm install react-native-svg
 *
 * Bootstrap Icons rendered as inline SVG paths via react-native-svg.
 * No emojis, no Unicode glyphs — pure BI vector icons throughout.
 *
 * Responsive breakpoints via useWindowDimensions:
 *   mobile     < 480 px
 *   tablet-sm  480 – 767 px
 *   tablet     768 – 1023 px
 *   laptop     1024 – 1279 px
 *   desktop    ≥ 1280 px
 */

import React, { useState } from 'react';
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
  TextInput,
  Linking,
  FlatList,
} from 'react-native';
import Svg, { Path, Circle, G, Rect, Ellipse } from 'react-native-svg';

// ─────────────────────────────────────────────────────────────────────────────
// BOOTSTRAP ICON SVG COMPONENTS  (Bootstrap Icons v1.11 paths)
// ─────────────────────────────────────────────────────────────────────────────

interface IconProps {
  size?: number;
  color?: string;
}

// bi-arrow-left
export const BiArrowLeft = ({ size = 20, color = '#222' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z" />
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

// bi-dash (minus button)
export const BiDash = ({ size = 16, color = '#333' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z" />
  </Svg>
);

// bi-plus (plus button)
export const BiPlus = ({ size = 16, color = '#333' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
  </Svg>
);

// bi-trash3 (delete)
export const BiTrash = ({ size = 18, color = '#999' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5ZM11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H2.506a.58.58 0 0 0-.01 0H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1h-.995a.59.59 0 0 0-.01 0H11zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5h9.916zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47ZM8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5z" />
  </Svg>
);

// bi-tag (promo code)
export const BiTag = ({ size = 16, color = '#888' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0z" />
    <Path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1zm0 5.586 7 7L13.586 9l-7-7H2v4.586z" />
  </Svg>
);

// bi-truck (fast delivery)
export const BiTruck = ({ size = 26, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5v-7zm1.294 7.456A1.999 1.999 0 0 1 4.732 11h5.536a2.01 2.01 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456zM12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12v4zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
  </Svg>
);

// bi-shield-check (quality)
export const BiShieldCheck = ({ size = 26, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.775 11.775 0 0 1-2.517 2.453 7.159 7.159 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 0 1-1.048-.625 11.777 11.777 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 62.456 62.456 0 0 1 5.072.56z" />
    <Path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0z" />
  </Svg>
);

// bi-credit-card (payment)
export const BiCreditCard = ({ size = 26, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1H2zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7zm-6 2h2a.5.5 0 0 1 0 1H9a.5.5 0 0 1 0-1zm-4 0h1a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1z" />
  </Svg>
);

// bi-headset (help center)
export const BiHeadset = ({ size = 26, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.366a1 1 0 0 1-.866.5h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 .866.5H11.5A1.5 1.5 0 0 0 13 12h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6a5 5 0 0 0-5-5z" />
  </Svg>
);

// bi-house-door-fill (home nav)
export const BiHouse = ({ size = 22, color = '#777' }: IconProps) => (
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
    <Path fillRule="evenodd" d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5v-.5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0zm-.646 5.354a.5.5 0 0 0-.708-.708L7.5 10.793 6.354 9.646a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0l3-3z" />
  </Svg>
);

// bi-person-fill (profile nav)
export const BiPerson = ({ size = 22, color = '#777' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
  </Svg>
);

// bi-tag (offers top nav)
export const BiTagNav = ({ size = 17, color = '#555' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0z" />
    <Path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1zm0 5.586 7 7L13.586 9l-7-7H2v4.586z" />
  </Svg>
);

// bi-receipt (orders top nav)
export const BiReceipt = ({ size = 17, color = '#555' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M1.92.506a.5.5 0 0 1 .434.14L3 1.293l.646-.647a.5.5 0 0 1 .708 0L5 1.293l.646-.647a.5.5 0 0 1 .708 0L7 1.293l.646-.647a.5.5 0 0 1 .708 0L9 1.293l.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .801.13l.5 1A.5.5 0 0 1 15 2v12a.5.5 0 0 1-.053.224l-.5 1a.5.5 0 0 1-.8.13L13 14.707l-.646.647a.5.5 0 0 1-.708 0L11 14.707l-.646.647a.5.5 0 0 1-.708 0L9 14.707l-.646.647a.5.5 0 0 1-.708 0L7 14.707l-.646.647a.5.5 0 0 1-.708 0L5 14.707l-.646.647a.5.5 0 0 1-.708 0L3 14.707l-.646.647a.5.5 0 0 1-.801-.13l-.5-1A.5.5 0 0 1 1 14V2a.5.5 0 0 1 .053-.224l.5-1a.5.5 0 0 1 .367-.27zm.217 1.338L2 2.118v11.764l.137.274.51-.51a.5.5 0 0 1 .707 0l.646.647.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.509.509.137-.274V2.118l-.137-.274-.51.51a.5.5 0 0 1-.707 0L12 1.707l-.646.647a.5.5 0 0 1-.708 0L10 1.707l-.646.647a.5.5 0 0 1-.708 0L8 1.707l-.646.647a.5.5 0 0 1-.708 0L6 1.707l-.646.647a.5.5 0 0 1-.708 0L4 1.707l-.646.647a.5.5 0 0 1-.708 0l-.509-.51z" />
    <Path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5zm8-6a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5z" />
  </Svg>
);

// bi-piggy-bank (savings)
export const BiPiggyBank = ({ size = 14, color = '#2E7D32' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M5 6.25a.75.75 0 1 1 1.5 0 .75.75 0 0 1-1.5 0zm1.138-1.496A6.613 6.613 0 0 1 7.964 4.5c.666 0 1.303.097 1.893.273a.5.5 0 0 0 .286-.958A7.602 7.602 0 0 0 8 3.5c-.734 0-1.441.103-2.102.292a.5.5 0 1 0 .24.962z" />
    <Path fillRule="evenodd" d="M3.5 8a5.5 5.5 0 0 1 8.596-4.568l.535.396A.5.5 0 0 0 13 3.5V1.5a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v.5H4.5A2.5 2.5 0 0 0 2 4.5V6H.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5H2v1.5A2.5 2.5 0 0 0 4.5 14h7a2.5 2.5 0 0 0 2.5-2.5V9.5a.5.5 0 0 0-.5-.5h-1.5V8h1.5a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-10A5.5 5.5 0 0 1 3.5 8zm5.5 4a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1 0-1h3a.5.5 0 0 1 .5.5z" />
  </Svg>
);

// bi-chevron-right
export const BiChevronRight = ({ size = 18, color = '#999' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
  </Svg>
);

// bi-google-play
export const BiGooglePlay = ({ size = 18, color = '#fff' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M14.222 9.374c1.037-.61 1.037-2.137 0-2.748L11.528 5.04 8.32 8l3.207 2.96 2.694-1.586zm-3.595 2.116L7.583 8.68 1.03 14.73c.201 1.029 1.36 1.61 2.303 1.055l7.294-4.295zM1 13.396V2.604L6.846 8 1 13.396zM1.03 1.27l6.553 6.05 3.044-2.81L2.333.215C1.39-.341.229.24 1.03 1.27z" />
  </Svg>
);

// bi-apple
export const BiApple = ({ size = 18, color = '#fff' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282z" />
  </Svg>
);

// bi-three-dots (more categories)
export const BiThreeDots = ({ size = 22, color = '#555' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <Path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
  </Svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────

const GREEN        = '#2E7D32';
const GREEN_DARK   = '#1B5E20';
const GREEN_LIGHT  = '#E8F5E9';
const GREEN_FREE   = '#2E7D32';
const ORANGE_SAVE  = '#E65100';
const BORDER       = '#E8EDE8';
const SURFACE      = '#F7FAF7';
const TEXT_DARK    = '#111';
const TEXT_MID     = '#444';
const TEXT_MUTED   = '#888';
const WHITE        = '#FFFFFF';

type BP = 'mobile' | 'tablet-sm' | 'tablet' | 'laptop' | 'desktop';
const getBP = (w: number): BP => {
  if (w < 480)  return 'mobile';
  if (w < 768)  return 'tablet-sm';
  if (w < 1024) return 'tablet';
  if (w < 1280) return 'laptop';
  return 'desktop';
};

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

interface CartItem {
  id: string;
  name: string;
  weight: string;
  unitPrice: number;
  totalPrice: number;
  qty: number;
  image: string;
}

interface SuggestedItem {
  id: string;
  name: string;
  weight: string;
  price: number;
  image: string;
}

const INITIAL_CART: CartItem[] = [
  { id: '1', name: 'Fresh Curry Leaves', weight: '100g', unitPrice: 15, totalPrice: 30, qty: 2, image: 'https://images.unsplash.com/photo-1648127899476-5977baf1d7a8?w=200&q=80' },
  { id: '2', name: 'Tomatos',             weight: '500g', unitPrice: 12, totalPrice: 24, qty: 2, image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&q=80' },
  { id: '3', name: 'Onion',               weight: '500g', unitPrice: 24, totalPrice: 24, qty: 1, image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=200&q=80' },
];

const SUGGESTED: SuggestedItem[] = [
  { id: 's1', name: 'Potato',      weight: '1kg',  price: 20, image: 'https://images.unsplash.com/photo-1518977676405-d674f7e0f102?w=200&q=80' },
  { id: 's2', name: 'Carrot',      weight: '500g', price: 18, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=200&q=80' },
  { id: 's3', name: 'Cucumber',    weight: '1pc',  price: 12, image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=200&q=80' },
  { id: 's4', name: 'Green Chilli',weight: '100g', price: 10, image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=200&q=80' },
  { id: 's5', name: 'Capsicum',    weight: '1pc',  price: 15, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=200&q=80' },
];

const CATEGORIES = [
  { id: 'c1', name: 'Fruits',        emoji: '🍎', color: '#FFF3E0' },
  { id: 'c2', name: 'Vegetables',    emoji: '🥦', color: '#E8F5E9' },
  { id: 'c3', name: 'Dairy',         emoji: '🥛', color: '#E3F2FD' },
  { id: 'c4', name: 'Snacks',        emoji: '🍿', color: '#FCE4EC' },
  { id: 'c5', name: 'Beverages',     emoji: '🧃', color: '#F3E5F5' },
  { id: 'c6', name: 'Personal Care', emoji: '🧴', color: '#E0F7FA' },
  { id: 'c7', name: 'Household',     emoji: '🏠', color: '#F1F8E9' },
  { id: 'c8', name: 'More',          icon: true,  color: '#F5F5F5' },
];

// ─────────────────────────────────────────────────────────────────────────────
// TOP NAV BAR (tablet / laptop / desktop)
// ─────────────────────────────────────────────────────────────────────────────

const TopBar = ({ cartCount }: { cartCount: number }) => (
  <View style={s.topBar}>
    {/* Brand */}
    <View style={s.brand}>
      <View style={s.logoBox}>
        <BiBag size={17} color={WHITE} />
      </View>
      <Text style={s.brandText}>FreshCart</Text>
    </View>

    {/* Nav */}
    <View style={s.topNavRow}>
      {([
        { label: 'Offers',  Icon: BiTagNav,  active: false },
        { label: 'Orders',  Icon: BiReceipt, active: false },
        { label: 'Profile', Icon: BiPerson,  active: false },
      ] as const).map(({ label, Icon, active }) => (
        <TouchableOpacity key={label} style={s.topNavItem} activeOpacity={0.8}>
          <Icon size={17} color={active ? GREEN : '#555'} />
          <Text style={[s.topNavLabel, active && { color: GREEN, fontWeight: '700' }]}>{label}</Text>
        </TouchableOpacity>
      ))}

      {/* Cart with badge */}
      <TouchableOpacity style={s.topNavItem} activeOpacity={0.8}>
        <View style={s.iconWrap}>
          <BiCart3 size={17} color={GREEN} />
          {cartCount > 0 && (
            <View style={s.badge}>
              <Text style={s.badgeText}>{cartCount}</Text>
            </View>
          )}
        </View>
        <Text style={[s.topNavLabel, { color: GREEN, fontWeight: '700' }]}>Cart</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE HEADER ROW
// ─────────────────────────────────────────────────────────────────────────────

const MobileHeader = ({ cartCount }: { cartCount: number }) => (
  <View style={s.mobileHeader}>
    <TouchableOpacity style={{ padding: 4 }} activeOpacity={0.75}>
      <BiArrowLeft size={20} color={TEXT_DARK} />
    </TouchableOpacity>
    <Text style={s.mobileTitle}>Cart</Text>
    <TouchableOpacity style={{ padding: 4 }} activeOpacity={0.8}>
      <View style={s.iconWrap}>
        <BiCart3 size={22} color={TEXT_DARK} />
        {cartCount > 0 && (
          <View style={s.badge}>
            <Text style={s.badgeText}>{cartCount}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY ROW (desktop / laptop / tablet)
// ─────────────────────────────────────────────────────────────────────────────

const CategoryRow = () => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catRow}>
    {CATEGORIES.map((cat) => (
      <TouchableOpacity key={cat.id} style={s.catItem} activeOpacity={0.8}>
        <View style={[s.catIconBox, { backgroundColor: cat.color }]}>
          {cat.icon ? (
            <BiThreeDots size={22} color="#555" />
          ) : (
            <Text style={s.catEmoji}>{(cat as any).emoji}</Text>
          )}
        </View>
        <Text style={s.catLabel}>{cat.name}</Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

// ─────────────────────────────────────────────────────────────────────────────
// CART ITEM CARD
// ─────────────────────────────────────────────────────────────────────────────

const CartItemCard = ({
  item,
  onInc,
  onDec,
  onDelete,
  bp,
}: {
  item: CartItem;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onDelete: (id: string) => void;
  bp: BP;
}) => {
  const isLarge = bp === 'laptop' || bp === 'desktop';
  const imgSize = isLarge ? 96 : bp === 'tablet' ? 84 : 74;

  return (
    <View style={[s.cartCard, isLarge && s.cartCardLarge]}>
      <Image source={{ uri: item.image }} style={{ width: imgSize, height: imgSize, borderRadius: 10 }} resizeMode="cover" />
      <View style={s.cartCardBody}>
        <Text style={[s.itemName, isLarge && { fontSize: 16 }]} numberOfLines={1}>{item.name}</Text>
        <Text style={s.itemWeight}>{item.weight}</Text>
        <Text style={s.itemUnitPrice}>₹{item.unitPrice}</Text>
        <Text style={[s.itemTotal, isLarge && { fontSize: 17 }]}>₹{item.totalPrice}</Text>
      </View>
      {/* Qty + delete controls */}
      <View style={s.qtyCol}>
        <View style={s.qtyRow}>
          <TouchableOpacity style={s.qtyBtn} onPress={() => onDec(item.id)} activeOpacity={0.8}>
            <BiDash size={14} color={GREEN} />
          </TouchableOpacity>
          <Text style={s.qtyText}>{item.qty}</Text>
          <TouchableOpacity style={[s.qtyBtn, s.qtyBtnFilled]} onPress={() => onInc(item.id)} activeOpacity={0.8}>
            <BiPlus size={14} color={WHITE} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={s.deleteBtn} onPress={() => onDelete(item.id)} activeOpacity={0.75}>
          <BiTrash size={17} color="#B00020" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// BILL DETAILS CARD
// ─────────────────────────────────────────────────────────────────────────────

const BillCard = ({ itemTotal, bp, onCheckout }: { itemTotal: number; bp: BP; onCheckout?: () => void }) => {
  const isLarge = bp === 'laptop' || bp === 'desktop';
  return (
    <View style={[s.billCard, isLarge && s.billCardSticky]}>
      <Text style={s.billTitle}>Bill Details</Text>

      <View style={s.billRow}>
        <Text style={s.billLabel}>Item Total</Text>
        <Text style={s.billValue}>₹{itemTotal}</Text>
      </View>

      <View style={s.billRow}>
        <View>
          <Text style={s.billLabel}>Delivery Fee</Text>
          <Text style={s.billSubNote}>On orders above ₹199</Text>
        </View>
        <Text style={[s.billValue, { color: GREEN_FREE, fontWeight: '700' }]}>FREE</Text>
      </View>

      <View style={s.billDivider} />

      <View style={s.billRow}>
        <Text style={[s.billLabel, { fontWeight: '800', fontSize: 15, color: TEXT_DARK }]}>To Pay</Text>
        <Text style={[s.billValue, { fontSize: 20, fontWeight: '800', color: TEXT_DARK }]}>₹{itemTotal}</Text>
      </View>

      <TouchableOpacity style={s.checkoutBtn} activeOpacity={0.85} onPress={onCheckout}>
        <Text style={s.checkoutText}>Checkout</Text>
      </TouchableOpacity>

      <View style={s.savingsRow}>
        <BiPiggyBank size={14} color={ORANGE_SAVE} />
        <Text style={s.savingsText}>You will save <Text style={{ fontWeight: '700', color: ORANGE_SAVE }}>₹15</Text> on this order</Text>
      </View>
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SUGGESTED ITEMS (horizontal scroll)
// ─────────────────────────────────────────────────────────────────────────────

const SuggestedSection = ({ bp }: { bp: BP }) => {
  const isMobile = bp === 'mobile' || bp === 'tablet-sm';
  const cardW = isMobile ? 140 : bp === 'tablet' ? 150 : 160;
  const imgH  = isMobile ? 90  : 100;

  return (
    <View style={s.suggestedSection}>
      <Text style={s.sectionTitle}>You may also like</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingRight: 16 }}>
        {SUGGESTED.map((item) => (
          <View key={item.id} style={[s.sugCard, { width: cardW }]}>
            <Image source={{ uri: item.image }} style={{ width: '100%', height: imgH, borderRadius: 10 }} resizeMode="cover" />
            <Text style={s.sugName}>{item.name}</Text>
            <Text style={s.sugWeight}>{item.weight}</Text>
            <Text style={s.sugPrice}>₹{item.price}</Text>
            <TouchableOpacity style={s.addBtn} activeOpacity={0.85}>
              <Text style={s.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>
        ))}
        {/* Arrow hint */}
        <View style={s.arrowHint}>
          <BiChevronRight size={20} color="#aaa" />
        </View>
      </ScrollView>
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE STRIP
// ─────────────────────────────────────────────────────────────────────────────

const FEATURES = [
  { Icon: BiTruck,       title: 'Fast Delivery',    sub: 'Get your order in 10-30 mins' },
  { Icon: BiShieldCheck, title: '100% Quality',     sub: 'Fresh & handpicked products' },
  { Icon: BiCreditCard,  title: 'Secure Payment',   sub: 'Multiple payment options' },
  { Icon: BiHeadset,     title: 'Help Center',      sub: '24x7 Customer support' },
] as const;

const FeatureStrip = ({ bp }: { bp: BP }) => {
  const isMobile = bp === 'mobile' || bp === 'tablet-sm';
  return (
    <View style={[s.featureStrip, isMobile && { flexDirection: 'column', gap: 12 }]}>
      {FEATURES.map(({ Icon, title, sub }) => (
        <View key={title} style={[s.featureItem, isMobile && { flexDirection: 'row', alignItems: 'flex-start' }]}>
          <Icon size={isMobile ? 22 : 26} color={GREEN} />
          <View style={{ flex: 1 }}>
            <Text style={s.featureTitle}>{title}</Text>
            <Text style={s.featureSub}>{sub}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER (tablet and above)
// ─────────────────────────────────────────────────────────────────────────────

const Footer = ({ bp }: { bp: BP }) => {
  const isTablet = bp === 'tablet';
  return (
    <View style={s.footer}>
      <View style={s.footerGrid}>
        {[
          { title: 'FreshCart',     links: ['About Us', 'Careers', 'Blog', 'Contact Us'] },
          { title: 'Categories',    links: ['Fruits', 'Vegetables', 'Dairy', 'Snacks'] },
          { title: 'Customer Care', links: ['Help Center', 'FAQs', 'Terms & Conditions', 'Privacy Policy'] },
        ].map(({ title, links }) => (
          <View key={title} style={[s.footerCol, isTablet && { width: '33%' }]}>
            <Text style={s.footerColTitle}>{title}</Text>
            {links.map(l => <Text key={l} style={s.footerLink}>{l}</Text>)}
          </View>
        ))}

        <View style={[s.footerCol, isTablet && { width: '33%', marginTop: 16 }]}>
          <Text style={s.footerColTitle}>Download App</Text>
          <TouchableOpacity style={s.storeBtn} activeOpacity={0.85} onPress={() => Linking.openURL('https://play.google.com')}>
            <BiGooglePlay size={18} color={WHITE} />
            <View>
              <Text style={s.storeSub}>GET IT ON</Text>
              <Text style={s.storeMain}>Google Play</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={[s.storeBtn, { marginTop: 8 }]} activeOpacity={0.85} onPress={() => Linking.openURL('https://apps.apple.com')}>
            <BiApple size={18} color={WHITE} />
            <View>
              <Text style={s.storeSub}>Download on the</Text>
              <Text style={s.storeMain}>App Store</Text>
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
// BOTTOM NAV (mobile & tablet-sm)
// ─────────────────────────────────────────────────────────────────────────────

const BottomNav = ({ cartCount }: { cartCount: number }) => {
  const NAV = [
    { label: 'Home',       Icon: BiHouse,    active: false, badge: 0 },
    { label: 'Categories', Icon: BiGrid,     active: false, badge: 0 },
    { label: 'Cart',       Icon: BiCart3,    active: true,  badge: cartCount },
    { label: 'Orders',     Icon: BiBagCheck, active: false, badge: 0 },
    { label: 'Profile',    Icon: BiPerson,   active: false, badge: 0 },
  ];

  return (
    <View style={s.bottomNav}>
      {NAV.map(({ label, Icon, active, badge }) => (
        <TouchableOpacity key={label} style={s.navItem} activeOpacity={0.75}>
          {active && <View style={s.navActiveLine} />}
          <View style={s.iconWrap}>
            <Icon size={22} color={active ? GREEN : '#777'} />
            {badge > 0 && (
              <View style={s.badge}>
                <Text style={s.badgeText}>{badge}</Text>
              </View>
            )}
          </View>
          <Text style={[s.navLabel, active && { color: GREEN, fontWeight: '700' }]}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function ProductDetailsScreen({ onCheckout }: { onCheckout?: () => void } = {}) {
  const { width } = useWindowDimensions();
  const bp = getBP(width);

  const isMobileOrSm   = bp === 'mobile' || bp === 'tablet-sm';
  const isTabletUp     = !isMobileOrSm;
  const isDesktopOrLap = bp === 'laptop' || bp === 'desktop';

  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [promoCode, setPromoCode] = useState('');

  const itemTotal = cart.reduce((sum, i) => sum + i.totalPrice, 0);

  const handleInc = (id: string) =>
    setCart(c => c.map(i => i.id === id ? { ...i, qty: i.qty + 1, totalPrice: (i.qty + 1) * i.unitPrice } : i));

  const handleDec = (id: string) =>
    setCart(c => c.map(i => i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1, totalPrice: (i.qty - 1) * i.unitPrice } : i));

  const handleDelete = (id: string) =>
    setCart(c => c.filter(i => i.id !== id));

  /* Content column max width */
  const maxW = bp === 'desktop' ? 1100 : bp === 'laptop' ? 960 : bp === 'tablet' ? 720 : '100%';
  const padH = isDesktopOrLap ? 40 : bp === 'tablet' ? 24 : 16;

  return (
    <SafeAreaView style={s.root}>
      <StatusBar barStyle="dark-content" backgroundColor={WHITE} />

      {/* Top nav — tablet and above */}
      {isTabletUp && <TopBar cartCount={cart.length} />}

      {/* Category strip — tablet and above */}
      {isTabletUp && (
        <View style={[s.catStripWrap, { paddingHorizontal: padH }]}>
          <CategoryRow />
        </View>
      )}

      {/* Mobile header */}
      {isMobileOrSm && <MobileHeader cartCount={cart.length} />}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: isMobileOrSm ? 90 : 40 }}
      >
        <View
          style={[
            s.pageContent,
            { paddingHorizontal: padH },
            isDesktopOrLap && { alignSelf: 'center', width: maxW },
          ]}
        >
          {/* ── Page layout: side-by-side on desktop/laptop, stacked on tablet/mobile ── */}
          <View style={[s.mainLayout, isDesktopOrLap && s.mainLayoutRow]}>

            {/* ── LEFT COLUMN: cart items ── */}
            <View style={[s.leftCol, isDesktopOrLap && s.leftColWide]}>
              {/* Cart header */}
              <Text style={s.cartHeader}>
                My Cart{' '}
                <Text style={s.cartCount}>({cart.length} items)</Text>
              </Text>

              {/* Cart items */}
              {cart.length === 0 ? (
                <View style={s.emptyCart}>
                  <BiCart3 size={48} color="#CCC" />
                  <Text style={s.emptyCartText}>Your cart is empty</Text>
                </View>
              ) : (
                cart.map(item => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onInc={handleInc}
                    onDec={handleDec}
                    onDelete={handleDelete}
                    bp={bp}
                  />
                ))
              )}

              {/* Promo Code */}
              <View style={s.promoWrap}>
                <View style={s.promoInput}>
                  <BiTag size={15} color="#888" />
                  <TextInput
                    style={s.promoField}
                    placeholder="Apply Promo Code"
                    placeholderTextColor="#AAA"
                    value={promoCode}
                    onChangeText={setPromoCode}
                  />
                </View>
                <TouchableOpacity style={s.promoBtn} activeOpacity={0.85}>
                  <Text style={s.promoBtnText}>Apply</Text>
                </TouchableOpacity>
              </View>

              {/* Suggested items */}
              <SuggestedSection bp={bp} />
            </View>

            {/* ── RIGHT COLUMN (desktop/laptop) OR BELOW (tablet/mobile): Bill ── */}
            <View style={[s.rightCol, isDesktopOrLap && s.rightColFixed]}>
              {/* On mobile/tablet: promo repeats inside bill section — skip, already above */}
              <BillCard itemTotal={itemTotal} bp={bp} onCheckout={onCheckout} />
            </View>
          </View>

          {/* Feature strip */}
          <FeatureStrip bp={bp} />

          {/* Footer — tablet and above */}
          {isTabletUp && <Footer bp={bp} />}
        </View>
      </ScrollView>

      {/* Bottom nav — mobile & tablet-sm */}
      {isMobileOrSm && <BottomNav cartCount={cart.length} />}
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: SURFACE,
  },

  // ── Top Bar ──────────────────────────────────────────────────────────────
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: WHITE,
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
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  topNavItem: {
    alignItems: 'center',
    gap: 3,
  },
  topNavLabel: {
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
  },

  // ── Mobile Header ─────────────────────────────────────────────────────────
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: WHITE,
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
  mobileTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: TEXT_DARK,
  },

  // ── Category strip ────────────────────────────────────────────────────────
  catStripWrap: {
    backgroundColor: WHITE,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    paddingVertical: 10,
  },
  catRow: {
    flexDirection: 'row',
    gap: 18,
    paddingRight: 8,
  },
  catItem: {
    alignItems: 'center',
    gap: 6,
  },
  catIconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catEmoji: {
    fontSize: 24,
  },
  catLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: TEXT_MID,
    textAlign: 'center',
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
    color: WHITE,
    fontSize: 9,
    fontWeight: '700',
  },

  // ── Page layout ───────────────────────────────────────────────────────────
  pageContent: {
    paddingTop: 16,
  },
  mainLayout: {
    flexDirection: 'column',
    gap: 16,
  },
  mainLayoutRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  leftCol: {
    flex: 1,
  },
  leftColWide: {
    flex: 1.6,
  },
  rightCol: {
    width: '100%',
  },
  rightColFixed: {
    flex: 1,
    minWidth: 260,
    maxWidth: 340,
  },

  // ── Cart header ───────────────────────────────────────────────────────────
  cartHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: TEXT_DARK,
    marginBottom: 12,
    letterSpacing: 0.1,
  },
  cartCount: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_MUTED,
  },

  // ── Cart item card ────────────────────────────────────────────────────────
  cartCard: {
    flexDirection: 'row',
    backgroundColor: WHITE,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    gap: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
  },
  cartCardLarge: {
    padding: 16,
    gap: 16,
    borderRadius: 16,
  },
  cartCardBody: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  itemWeight: {
    fontSize: 12,
    color: TEXT_MUTED,
  },
  itemUnitPrice: {
    fontSize: 12,
    color: TEXT_MUTED,
  },
  itemTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: TEXT_DARK,
    marginTop: 2,
  },

  // ── Qty controls ──────────────────────────────────────────────────────────
  qtyCol: {
    alignItems: 'center',
    gap: 10,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 10,
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WHITE,
  },
  qtyBtnFilled: {
    backgroundColor: GREEN,
  },
  qtyText: {
    width: 30,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  deleteBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#FFF0F0',
  },

  // ── Empty cart ────────────────────────────────────────────────────────────
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  emptyCartText: {
    fontSize: 15,
    color: TEXT_MUTED,
    fontWeight: '500',
  },

  // ── Promo Code ────────────────────────────────────────────────────────────
  promoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WHITE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    marginTop: 6,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  promoInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  promoField: {
    flex: 1,
    fontSize: 13,
    color: TEXT_DARK,
    paddingVertical: 12,
  },
  promoBtn: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderLeftWidth: 1,
    borderLeftColor: BORDER,
  },
  promoBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: GREEN,
  },

  // ── Suggested section ─────────────────────────────────────────────────────
  suggestedSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: TEXT_DARK,
    marginBottom: 12,
    letterSpacing: 0.1,
  },
  sugCard: {
    backgroundColor: WHITE,
    borderRadius: 12,
    padding: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    gap: 4,
  },
  sugName: {
    fontSize: 13,
    fontWeight: '700',
    color: TEXT_DARK,
    marginTop: 4,
  },
  sugWeight: {
    fontSize: 11,
    color: TEXT_MUTED,
  },
  sugPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: TEXT_DARK,
  },
  addBtn: {
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
    marginTop: 4,
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: GREEN,
  },
  arrowHint: {
    alignSelf: 'center',
    paddingHorizontal: 4,
  },

  // ── Bill card ─────────────────────────────────────────────────────────────
  billCard: {
    backgroundColor: WHITE,
    borderRadius: 16,
    padding: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    gap: 12,
    marginBottom: 16,
  },
  billCardSticky: {
    borderRadius: 18,
    padding: 20,
  },
  billTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: TEXT_DARK,
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  billLabel: {
    fontSize: 14,
    color: TEXT_MID,
    fontWeight: '500',
  },
  billSubNote: {
    fontSize: 11,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  billValue: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_DARK,
  },
  billDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 2,
  },
  checkoutBtn: {
    backgroundColor: GREEN,
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
    elevation: 3,
    shadowColor: GREEN,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  checkoutText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  savingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 2,
  },
  savingsText: {
    fontSize: 12,
    color: TEXT_MID,
  },

  // ── Feature strip ─────────────────────────────────────────────────────────
  featureStrip: {
    flexDirection: 'row',
    backgroundColor: WHITE,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 16,
    gap: 12,
    marginBottom: 4,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  featureItem: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 8,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  featureSub: {
    fontSize: 11,
    color: TEXT_MUTED,
    lineHeight: 15,
    marginTop: 2,
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    backgroundColor: WHITE,
    paddingTop: 24,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    marginTop: 20,
  },
  footerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  footerCol: {
    width: '25%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  footerColTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: TEXT_DARK,
    marginBottom: 10,
  },
  footerLink: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginBottom: 6,
    lineHeight: 18,
  },
  storeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#111',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  storeSub: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 0.3,
  },
  storeMain: {
    fontSize: 13,
    fontWeight: '700',
    color: WHITE,
  },
  footerDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 14,
  },
  footerCopy: {
    fontSize: 11,
    color: TEXT_MUTED,
    textAlign: 'center',
  },

  // ── Bottom Nav ────────────────────────────────────────────────────────────
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: WHITE,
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