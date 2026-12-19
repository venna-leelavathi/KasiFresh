import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  Image,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from "react-native";

// ─── Types ───────────────────────────────────────────────────────────────────
interface LoginScreenProps {
  onGetOtp?: (phoneNumber: string) => void;
  onNavigateToOtp?: (phoneNumber: string, devOtp?: string) => void;
}

// ─── Logo Component ──────────────────────────────────────────────────────────
const KasiFreshLogo: React.FC<{ size?: "sm" | "md" | "lg" }> = ({ size = "md" }) => {
  const scale = size === "sm" ? 0.75 : size === "lg" ? 1.25 : 1;
  return (
    <View style={styles.logoContainer}>
      <View style={styles.logoRow}>
        <Text style={[styles.logoKasi, { fontSize: 32 * scale }]}>Kasi</Text>
        <View style={styles.logoFreshWrapper}>
          {/* Leaf icon above "F" */}
          <Text style={[styles.logoLeaf, { fontSize: 14 * scale }]}>🌿</Text>
          <Text style={[styles.logoFresh, { fontSize: 32 * scale }]}>Fresh</Text>
        </View>
      </View>
      <Text style={[styles.logoTagline, { fontSize: 12 * scale }]}>
        Fresh from Farm to Home
      </Text>
    </View>
  );
};

// ─── Country Code Selector ───────────────────────────────────────────────────
const CountryCodeSelector: React.FC = () => (
  <TouchableOpacity style={styles.countryCode} activeOpacity={0.7}>
    <Text style={styles.flagEmoji}>🇮🇳</Text>
    <Text style={styles.countryCodeText}>+91</Text>
    <Text style={styles.chevron}>▾</Text>
  </TouchableOpacity>
);

import { api } from "../services/api";

// ─── Login Screen ─────────────────────────────────────────────────────────────
const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigateToOtp }) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  const [phone, setPhone] = useState("");
  const [focused, setFocused] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    const splashImage = isMobile
      ? require("../assets/splashscreenmb.png")
      : require("../assets/splashscreenweb.png");

    return (
      <View style={styles.splashContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <Image
          source={splashImage}
          style={styles.splashImage}
          resizeMode="cover"
        />
      </View>
    );
  }

  const handleGetOtp = async () => {
    if (phone.length === 10 && onNavigateToOtp) {
      setLoading(true);
      setMessage(null);
      try {
        const responseData = await api.sendOtp(phone);
        if (responseData.success) {
          const devOtp = responseData.otp;
          setMessage({
            text: responseData.message || "OTP sent successfully!",
            type: "success",
          });
          setTimeout(() => {
            onNavigateToOtp(phone, devOtp);
          }, 800);
        } else {
          setMessage({
            text: responseData.message || "Failed to send OTP. Please check your number.",
            type: "error",
          });
        }
      } catch (err: any) {
        setMessage({
          text: err.message || "Network error. Please make sure the backend server is running.",
          type: "error",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  // ── Desktop two-column layout ──────────────────────────────────────────────
  if (isDesktop) {
    return (
      <View style={styles.desktopWrapper}>
        <View style={styles.desktopCard}>
          {/* Left: Form */}
          <View style={styles.desktopLeft}>
            <KasiFreshLogo size="lg" />
            <Text style={styles.heading}>Login / Signup</Text>
            <Text style={styles.subheading}>Enter your mobile number to continue</Text>

            {message && (
              <View style={[styles.messageBox, message.type === "success" ? styles.messageSuccess : styles.messageError]}>
                <Text style={message.type === "success" ? styles.messageTextSuccess : styles.messageTextError}>
                  {message.text}
                </Text>
              </View>
            )}

            <View style={styles.phoneRow}>
              <CountryCodeSelector />
              <TextInput
                style={[styles.phoneInput, focused && styles.phoneInputFocused]}
                placeholder="Enter your mobile number"
                placeholderTextColor="#9E9E9E"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </View>

            <TouchableOpacity
              style={[styles.ctaButton, (phone.length < 10 || loading) && styles.ctaButtonDisabled]}
              onPress={handleGetOtp}
              disabled={phone.length < 10 || loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.ctaText}>GET OTP</Text>
              )}
            </TouchableOpacity>

            <TermsText />
          </View>

          {/* Right: Illustration */}
          <View style={styles.desktopRight}>
            <Image
              source={require("../assets/loginweb.png")}
              style={styles.desktopIllustration}
              resizeMode="cover"
            />
            <View style={styles.illustrationOverlay} />
          </View>
        </View>
      </View>
    );
  }

  // ── Tablet centered card ───────────────────────────────────────────────────
  if (isTablet) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.tabletScroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.tabletCard]}>
            <KasiFreshLogo size="md" />
            <Text style={styles.heading}>Login / Signup</Text>
            <Text style={styles.subheading}>Enter your mobile number to continue</Text>

            {message && (
              <View style={[styles.messageBox, message.type === "success" ? styles.messageSuccess : styles.messageError]}>
                <Text style={message.type === "success" ? styles.messageTextSuccess : styles.messageTextError}>
                  {message.text}
                </Text>
              </View>
            )}

            <View style={styles.phoneRow}>
              <CountryCodeSelector />
              <TextInput
                style={[styles.phoneInput, focused && styles.phoneInputFocused]}
                placeholder="Enter your mobile number"
                placeholderTextColor="#9E9E9E"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </View>

            <TouchableOpacity
              style={[styles.ctaButton, (phone.length < 10 || loading) && styles.ctaButtonDisabled]}
              onPress={handleGetOtp}
              disabled={phone.length < 10 || loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.ctaText}>GET OTP</Text>
              )}
            </TouchableOpacity>

            <TermsText />
            <Image
              source={require("../assets/loginmobile.png")}
              style={styles.tabletBgImage}
              resizeMode="cover"
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Mobile full-screen ────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.mobileScroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mobileFormSection}>
            <KasiFreshLogo size="md" />
            <Text style={styles.heading}>Login / Signup</Text>
            <Text style={styles.subheading}>Enter your mobile number to continue</Text>

            {message && (
              <View style={[styles.messageBox, message.type === "success" ? styles.messageSuccess : styles.messageError]}>
                <Text style={message.type === "success" ? styles.messageTextSuccess : styles.messageTextError}>
                  {message.text}
                </Text>
              </View>
            )}

            <View style={styles.phoneRow}>
              <CountryCodeSelector />
              <TextInput
                style={[styles.phoneInput, focused && styles.phoneInputFocused]}
                placeholder="Enter your mobile number"
                placeholderTextColor="#9E9E9E"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </View>

            <TouchableOpacity
              style={[styles.ctaButton, (phone.length < 10 || loading) && styles.ctaButtonDisabled]}
              onPress={handleGetOtp}
              disabled={phone.length < 10 || loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.ctaText}>GET OTP</Text>
              )}
            </TouchableOpacity>

            <TermsText />
          </View>

          {/* Bottom illustration */}
          <Image
            source={require("../assets/loginmobile.png")}
            style={styles.mobileBgImage}
            resizeMode="cover"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// ─── Terms Text ───────────────────────────────────────────────────────────────
const TermsText: React.FC = () => (
  <View style={styles.termsRow}>
    <Text style={styles.termsIcon}>✓</Text>
    <Text style={styles.termsText}>By continuing, you agree to our </Text>
    <TouchableOpacity activeOpacity={0.7}>
      <Text style={styles.termsLink}>Terms & Conditions</Text>
    </TouchableOpacity>
    <Text style={styles.termsText}> • </Text>
    <TouchableOpacity activeOpacity={0.7}>
      <Text style={styles.termsLink}>Privacy Policy</Text>
    </TouchableOpacity>
  </View>
);

// ─── Styles ───────────────────────────────────────────────────────────────────
const GREEN = "#2E7D32";
const GREEN_LIGHT = "#388E3C";
const GREEN_DISABLED = "#A5D6A7";

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  splashImage: {
    width: "100%",
    height: "100%",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // ── Logo
  logoContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  logoKasi: {
    fontWeight: "800",
    color: "#1B5E20",
    letterSpacing: -0.5,
  },
  logoFreshWrapper: {
    position: "relative",
    alignItems: "center",
  },
  logoLeaf: {
    position: "absolute",
    top: -10,
    right: -2,
  },
  logoFresh: {
    fontWeight: "800",
    color: "#FF6D00",
    letterSpacing: -0.5,
  },
  logoTagline: {
    color: "#757575",
    marginTop: 4,
    letterSpacing: 0.2,
  },

  // ── Typography
  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A1A1A",
    textAlign: "center",
    marginBottom: 8,
  },
  subheading: {
    fontSize: 14,
    color: "#757575",
    textAlign: "center",
    marginBottom: 28,
  },

  // ── Phone input
  phoneRow: {
    flexDirection: "row",
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRightWidth: 1.5,
    borderRightColor: "#E0E0E0",
    gap: 4,
  },
  flagEmoji: {
    fontSize: 18,
  },
  countryCodeText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1A1A1A",
    marginLeft: 4,
  },
  chevron: {
    fontSize: 10,
    color: "#757575",
    marginLeft: 2,
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1A1A1A",
    outlineStyle: "none" as any,
  },
  phoneInputFocused: {
    // handled via parent border
  },

  // ── CTA Button
  ctaButton: {
    backgroundColor: GREEN,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: GREEN,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  ctaButtonDisabled: {
    backgroundColor: GREEN_DISABLED,
    shadowOpacity: 0,
    elevation: 0,
  },
  ctaText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 1.5,
  },

  // ── Terms
  termsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 2,
  },
  termsIcon: {
    fontSize: 11,
    color: "#757575",
    marginRight: 4,
  },
  termsText: {
    fontSize: 12,
    color: "#757575",
  },
  termsLink: {
    fontSize: 12,
    color: GREEN,
    fontWeight: "600",
  },

  // ── Mobile
  mobileScroll: {
    flexGrow: 1,
  },
  mobileFormSection: {
    padding: 28,
    paddingTop: 40,
    backgroundColor: "#fff",
  },
  mobileBgImage: {
    width: "100%",
    height: 280,
  },

  // ── Tablet
  tabletScroll: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  tabletCard: {
    width: "85%",
    maxWidth: 480,
    backgroundColor: "#fff",
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 10,
    padding: 36,
  },
  tabletBgImage: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginTop: 24,
  },

  // ── Desktop
  desktopWrapper: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  desktopCard: {
    flexDirection: "row",
    width: "100%",
    maxWidth: 920,
    backgroundColor: "#fff",
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 40,
    elevation: 16,
    minHeight: 520,
  },
  desktopLeft: {
    flex: 1,
    padding: 52,
    justifyContent: "center",
  },
  desktopRight: {
    flex: 1,
    position: "relative",
  },
  desktopIllustration: {
    width: "100%",
    height: "100%",
  },
  illustrationOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(46,125,50,0.08)",
  },
  messageBox: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
  },
  messageSuccess: {
    backgroundColor: "#E8F5E9",
    borderColor: "#A5D6A7",
  },
  messageError: {
    backgroundColor: "#FFEBEE",
    borderColor: "#FFCDD2",
  },
  messageTextSuccess: {
    color: "#2E7D32",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
  messageTextError: {
    color: "#C62828",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
});

export default LoginScreen;