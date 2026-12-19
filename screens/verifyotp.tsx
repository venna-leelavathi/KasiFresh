import React, { useState, useRef, useEffect, useCallback } from "react";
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
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  ActivityIndicator,
} from "react-native";

// ─── Types ───────────────────────────────────────────────────────────────────
interface VerifyOtpScreenProps {
  phoneNumber?: string;
  devOtp?: string;
  onVerify?: (otp: string) => void;
  onResend?: () => void;
  onBack?: () => void;
}

const OTP_LENGTH = 6;
const TIMER_SECONDS = 60;

// ─── Logo Component ──────────────────────────────────────────────────────────
const KasiFreshLogo: React.FC<{ size?: "sm" | "md" | "lg" }> = ({ size = "md" }) => {
  const scale = size === "sm" ? 0.75 : size === "lg" ? 1.25 : 1;
  return (
    <View style={styles.logoContainer}>
      <View style={styles.logoRow}>
        <Text style={[styles.logoKasi, { fontSize: 32 * scale }]}>Kasi</Text>
        <View style={styles.logoFreshWrapper}>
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

// ─── OTP Input Boxes ──────────────────────────────────────────────────────────
interface OtpInputProps {
  otp: string[];
  onOtpChange: (otp: string[]) => void;
  inputRefs: React.RefObject<TextInput | null>[];
}

const OtpInputBoxes: React.FC<OtpInputProps> = ({ otp, onOtpChange, inputRefs }) => {
  const handleChange = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    if (!cleaned) return;

    // Handle paste of full OTP
    if (cleaned.length > 1) {
      const digits = cleaned.slice(0, OTP_LENGTH).split("");
      const newOtp = [...otp];
      digits.forEach((d, i) => {
        if (i < OTP_LENGTH) newOtp[i] = d;
      });
      onOtpChange(newOtp);
      const nextIndex = Math.min(digits.length, OTP_LENGTH - 1);
      inputRefs[nextIndex]?.current?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleaned;
    onOtpChange(newOtp);

    if (cleaned && index < OTP_LENGTH - 1) {
      inputRefs[index + 1]?.current?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === "Backspace") {
      const newOtp = [...otp];
      if (otp[index]) {
        newOtp[index] = "";
        onOtpChange(newOtp);
      } else if (index > 0) {
        newOtp[index - 1] = "";
        onOtpChange(newOtp);
        inputRefs[index - 1]?.current?.focus();
      }
    }
  };

  return (
    <View style={styles.otpRow}>
      {Array.from({ length: OTP_LENGTH }).map((_, index) => (
        <TextInput
          key={index}
          ref={inputRefs[index]}
          style={[
            styles.otpBox,
            otp[index] ? styles.otpBoxFilled : null,
            index === otp.findIndex((v) => !v) ? styles.otpBoxActive : null,
          ]}
          value={otp[index]}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={1}
          textAlign="center"
          selectTextOnFocus
          caretHidden={false}
        />
      ))}
    </View>
  );
};

// ─── Countdown Timer ──────────────────────────────────────────────────────────
interface TimerProps {
  seconds: number;
  onExpire?: () => void;
}

const useCountdown = (initialSeconds: number) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const endAtRef = useRef(Date.now() + initialSeconds * 1000);

  const reset = useCallback(() => {
    endAtRef.current = Date.now() + initialSeconds * 1000;
    setTimeLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    const timerId = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000));
      setTimeLeft(remaining);
    }, 250);
    return () => clearInterval(timerId);
  }, []);

  return { timeLeft, reset };
};

const formatTime = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// ─── OTP Form Content ─────────────────────────────────────────────────────────
interface OtpFormProps {
  phoneNumber: string;
  otp: string[];
  onOtpChange: (otp: string[]) => void;
  inputRefs: React.RefObject<TextInput | null>[];
  timeLeft: number;
  onVerify: () => void;
  onResend: () => void;
  onBack?: () => void;
  logoSize?: "sm" | "md" | "lg";
  showBack?: boolean;
  loading?: boolean;
  message?: { text: string; type: "success" | "error" } | null;
}

const OtpFormContent: React.FC<OtpFormProps> = ({
  phoneNumber,
  otp,
  onOtpChange,
  inputRefs,
  timeLeft,
  onVerify,
  onResend,
  onBack,
  logoSize = "md",
  showBack = true,
  loading = false,
  message = null,
}) => {
  const isOtpComplete = otp.every((d) => d !== "");

  return (
    <>
      {showBack && (
        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
      )}

      <KasiFreshLogo size={logoSize} />

      <Text style={styles.heading}>Enter OTP</Text>
      <Text style={styles.subheading}>
        Sent to +91 {phoneNumber}
      </Text>

      {message && (
        <View style={[styles.messageBox, message.type === "success" ? styles.messageSuccess : styles.messageError]}>
          <Text style={message.type === "success" ? styles.messageTextSuccess : styles.messageTextError}>
            {message.text}
          </Text>
        </View>
      )}

      <OtpInputBoxes otp={otp} onOtpChange={onOtpChange} inputRefs={inputRefs} />

      <Text style={styles.timer}>{formatTime(timeLeft)}</Text>

      <TouchableOpacity
        style={[styles.ctaButton, (!isOtpComplete || loading || timeLeft === 0) && styles.ctaButtonDisabled]}
        onPress={onVerify}
        disabled={!isOtpComplete || loading || timeLeft === 0}
        activeOpacity={0.85}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" size="small" />
        ) : (
          <Text style={styles.ctaText}>VERIFY OTP</Text>
        )}
      </TouchableOpacity>

      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Didn't receive the OTP? </Text>
        <TouchableOpacity
          onPress={timeLeft === 0 && !loading ? onResend : undefined}
          activeOpacity={0.7}
        >
          <Text style={[styles.resendLink, (timeLeft > 0 || loading) && styles.resendLinkDisabled]}>
            Resend
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

import { api } from "../services/api";

// ─── Verify OTP Screen ────────────────────────────────────────────────────────
const VerifyOtpScreen: React.FC<VerifyOtpScreenProps> = ({
  phoneNumber = "98765 43210",
  devOtp,
  onVerify,
  onResend,
  onBack,
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(
    devOtp ? { text: `SMS was not sent. Enter code ${devOtp}.`, type: "error" } : null
  );
  const { timeLeft, reset } = useCountdown(TIMER_SECONDS);

  useEffect(() => {
    if (devOtp && devOtp.length === OTP_LENGTH) {
      setOtp(devOtp.split(""));
      setMessage({ text: `SMS was not sent. Enter code ${devOtp}.`, type: "error" });
    }
  }, [devOtp]);

  const handleVerify = async () => {
    const code = otp.join("").replace(/\D/g, "");
    if (timeLeft <= 0) {
      setMessage({ text: "OTP expired. Tap Resend to get a new code.", type: "error" });
      return;
    }
    if (code.length === OTP_LENGTH) {
      setLoading(true);
      setMessage(null);
      try {
        const responseData = await api.verifyOtp(phoneNumber, code);
        if (responseData.success) {
          setMessage({ text: responseData.message || "OTP verified successfully!", type: "success" });
          setTimeout(() => {
            onVerify?.(code);
          }, 1000);
        } else {
          setMessage({
            text: responseData.message || "Invalid OTP code. Please try again.",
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

  const handleResend = async () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    reset();
    inputRefs[0]?.current?.focus();

    setLoading(true);
    setMessage(null);
    try {
      const responseData = await api.sendOtp(phoneNumber);
      if (responseData.success) {
        const nextCode = responseData.otp;
        if (nextCode && nextCode.length === OTP_LENGTH) {
          setOtp(nextCode.split(""));
          setMessage({ text: `OTP resent! Enter code ${nextCode}.`, type: "success" });
        } else {
          setMessage({ text: responseData.message || "OTP resent successfully!", type: "success" });
        }
        onResend?.();
      } else {
        setMessage({
          text: responseData.message || "Failed to resend OTP. Please try again.",
          type: "error",
        });
      }
    } catch (err: any) {
      setMessage({
        text: err.message || "Network error. Failed to resend OTP.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const formProps: OtpFormProps = {
    phoneNumber,
    otp,
    onOtpChange: setOtp,
    inputRefs,
    timeLeft,
    onVerify: handleVerify,
    onResend: handleResend,
    onBack,
    loading,
    message,
  };

  // ── Desktop two-column ─────────────────────────────────────────────────────
  if (isDesktop) {
    return (
      <View style={styles.desktopWrapper}>
        <View style={styles.desktopCard}>
          {/* Left: Form */}
          <View style={styles.desktopLeft}>
            <OtpFormContent {...formProps} logoSize="lg" />
          </View>

          {/* Right: Illustration */}
          <View style={styles.desktopRight}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80" }}
              style={styles.desktopIllustration}
              resizeMode="cover"
            />
            <View style={styles.illustrationOverlay} />
          </View>
        </View>
      </View>
    );
  }

  // ── Tablet ─────────────────────────────────────────────────────────────────
  if (isTablet) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.tabletScroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.tabletCard}>
            <OtpFormContent {...formProps} />
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80" }}
              style={styles.tabletBgImage}
              resizeMode="cover"
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Mobile ─────────────────────────────────────────────────────────────────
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
            <OtpFormContent {...formProps} />
          </View>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80" }}
            style={styles.mobileBgImage}
            resizeMode="cover"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const GREEN = "#2E7D32";
const GREEN_LIGHT = "#388E3C";
const GREEN_DISABLED = "#A5D6A7";

const styles = StyleSheet.create({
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

  // ── Back button
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 16,
    padding: 4,
  },
  backArrow: {
    fontSize: 28,
    color: "#1A1A1A",
    fontWeight: "300",
    lineHeight: 28,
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
    marginBottom: 32,
  },

  // ── OTP Boxes
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 10,
  },
  otpBox: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 54,
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
    backgroundColor: "#FAFAFA",
    textAlign: "center",
  },
  otpBoxFilled: {
    borderColor: GREEN,
    backgroundColor: "#F1F8F1",
    color: GREEN,
  },
  otpBoxActive: {
    borderColor: GREEN,
    borderWidth: 2,
    backgroundColor: "#fff",
    shadowColor: GREEN,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  // ── Timer
  timer: {
    fontSize: 15,
    color: "#757575",
    textAlign: "center",
    marginBottom: 24,
    fontWeight: "500",
  },

  // ── CTA
  ctaButton: {
    backgroundColor: GREEN,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 16,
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

  // ── Resend
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  resendText: {
    fontSize: 13,
    color: "#757575",
  },
  resendLink: {
    fontSize: 13,
    color: GREEN,
    fontWeight: "700",
  },
  resendLinkDisabled: {
    color: "#BDBDBD",
  },

  // ── Mobile
  mobileScroll: {
    flexGrow: 1,
  },
  mobileFormSection: {
    padding: 28,
    paddingTop: 32,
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

export default VerifyOtpScreen;