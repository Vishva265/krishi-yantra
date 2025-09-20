import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');
const isSmallScreen = screenWidth < 375;
const isMediumScreen = screenWidth < 414;

// Header Component
interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showLanguage?: boolean;
  showTheme?: boolean;
  showLogo?: boolean;
  gradient?: boolean;
  onBackPress?: () => void;
  onLanguageToggle?: () => void;
  onThemeToggle?: () => void;
  currentTime?: Date;
  language?: string;
  isDarkTheme?: boolean;
}

export const Header = ({ 
  title, 
  showBack = false, 
  showLanguage = false, 
  showTheme = false, 
  showLogo = false, 
  gradient = true,
  onBackPress,
  onLanguageToggle,
  onThemeToggle,
  currentTime,
  language = 'English',
  isDarkTheme = false
}: HeaderProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const headerContent = (
    <View style={styles.headerContent}>
      {showBack && (
        <TouchableOpacity 
          onPress={onBackPress} 
          style={styles.headerButton}
        >
          <Text style={styles.buttonIcon}>←</Text>
        </TouchableOpacity>
      )}
      
      <View style={styles.headerCenter}>
        {showLogo ? (
          <View style={styles.logoContainer}>
            <View style={styles.appLogo}>
              <View style={styles.logoIcon}>
                <Text style={styles.tractor}>🚜</Text>
                <Text style={styles.gear}>⚙</Text>
              </View>
              <View style={styles.logoText}>
                <Text style={styles.appName}>KrishiYantra</Text>
                <Text style={styles.taglineSmall}>Smart Farming AI</Text>
              </View>
            </View>
          </View>
        ) : (
          <>
            <Text style={styles.headerTitle}>{title}</Text>
            {gradient && currentTime && <Text style={styles.headerTime}>{formatTime(currentTime)}</Text>}
          </>
        )}
      </View>

      <View style={styles.headerActions}>
        {showTheme && (
          <TouchableOpacity 
            onPress={onThemeToggle}
            style={styles.headerButton}
          >
            <Text style={styles.themeIcon}>{isDarkTheme ? '☀' : '🌙'}</Text>
          </TouchableOpacity>
        )}
        {showLanguage && (
          <TouchableOpacity 
            onPress={onLanguageToggle}
            style={styles.headerButton}
          >
            <Text style={styles.langText}>{language === 'English' ? 'हि' : 'EN'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  if (gradient) {
    return (
      <LinearGradient
        colors={['#00C853', '#00A843']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, styles.gradientHeader]}
      >
        {headerContent}
      </LinearGradient>
    );
  }

  return (
    <View style={styles.header}>
      {headerContent}
    </View>
  );
};

// Glass Card Component
interface GlassCardProps {
  children: React.ReactNode;
  style?: any;
  gradient?: boolean;
}

export const GlassCard = ({ children, style = {}, gradient = false }: GlassCardProps) => (
  <View style={[styles.glassCard, gradient && styles.gradientCard, style]}>
    {children}
  </View>
);

// Floating Action Button
interface FloatingButtonProps {
  icon: React.ReactNode;
  title: string;
  onPress: () => void;
  color?: string;
  textColor?: string;
}

export const FloatingButton = ({ icon, title, onPress, color = '#00C853', textColor = 'white' }: FloatingButtonProps) => (
  <TouchableOpacity 
    style={[styles.floatingButton, { backgroundColor: color }]} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    <LinearGradient
      colors={[color, color + 'dd']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.floatingButtonGradient}
    >
      <View style={styles.buttonContent}>
        <View style={styles.buttonIconWrapper}>
          <Text style={styles.buttonIconLarge}>{icon}</Text>
        </View>
        <Text style={[styles.buttonTitle, { color: textColor }]}>{title}</Text>
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

// Modern Input Component
interface ModernInputProps {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'numeric' | 'email-address';
}

export const ModernInput = ({ icon, placeholder, value, onChangeText, keyboardType = 'default' }: ModernInputProps) => (
  <View style={styles.modernInputContainer}>
    <View style={styles.inputIconWrapper}>
      <Text style={styles.inputIcon}>{icon}</Text>
    </View>
    <View style={styles.inputWrapper}>
      <TextInput
        style={styles.modernInput}
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#666"
      />
    </View>
  </View>
);

// Metric Card Component
interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  unit: string;
  color?: string;
  trend?: string;
}

export const MetricCard = ({ icon, label, value, unit, color = '#00C853', trend }: MetricCardProps) => (
  <View style={[styles.metricCard, { borderTopColor: color }]}>
    <View style={styles.metricHeader}>
      <Text style={[styles.metricIcon, { color }]}>{icon}</Text>
      {trend && <Text style={styles.trendIndicator}>{trend}</Text>}
    </View>
    <View style={styles.metricContent}>
      <Text style={[styles.metricValue, { color }]}>{value}</Text>
      <Text style={styles.metricUnit}>{unit}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  gradientHeader: {
    backgroundColor: '#00C853',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: isSmallScreen ? 15 : 20,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: isSmallScreen ? 6 : 10,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    width: '100%',
  },
  appLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isSmallScreen ? 8 : 12,
  },
  logoIcon: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: isSmallScreen ? 40 : 50,
    height: isSmallScreen ? 40 : 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: isSmallScreen ? 20 : 25,
  },
  tractor: {
    fontSize: isSmallScreen ? 20 : 24,
    position: 'relative',
    zIndex: 2,
  },
  gear: {
    fontSize: isSmallScreen ? 12 : 16,
    position: 'absolute',
    top: 2,
    right: 2,
    zIndex: 3,
  },
  logoText: {
    alignItems: 'flex-start',
  },
 appName: {
  fontSize: isSmallScreen ? 20 : 24,
  fontWeight: '800',
  lineHeight: isSmallScreen ? 22 : 28,   // ✅ proper height
  letterSpacing: -0.5,
  color: 'white',
},
  taglineSmall: {
    fontSize: isSmallScreen ? 10 : 12,
    opacity: 0.8,
    fontWeight: '500',
    marginTop: 2,
    color: 'white',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: 'white',
  },
  headerTime: {
    fontSize: 14,
    opacity: 0.8,
    marginTop: 2,
    fontWeight: '500',
    color: 'white',
  },
  headerButton: {
    width: isSmallScreen ? 36 : 44,
    height: isSmallScreen ? 36 : 44,
    borderRadius: isSmallScreen ? 18 : 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    fontSize: isSmallScreen ? 16 : 18,
    color: 'white',
  },
  themeIcon: {
    fontSize: isSmallScreen ? 16 : 18,
    color: 'white',
  },
  langText: {
    fontSize: isSmallScreen ? 10 : 12,
    fontWeight: '700',
    color: 'white',
  },
  glassCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 8,
  },
  gradientCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  floatingButton: {
    borderRadius: isSmallScreen ? 15 : 20,
    shadowColor: '#00C853',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 8,
    width: isSmallScreen ? (screenWidth - 60) / 2 : (screenWidth - 80) / 2,
    maxWidth: isSmallScreen ? 160 : 180,
  },
  floatingButtonGradient: {
    borderRadius: isSmallScreen ? 15 : 20,
    padding: isSmallScreen ? 15 : 20,
  },
  buttonContent: {
    alignItems: 'center',
  },
  buttonIconWrapper: {
    width: isSmallScreen ? 40 : 50,
    height: isSmallScreen ? 40 : 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: isSmallScreen ? 20 : 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: isSmallScreen ? 8 : 12,
  },
  buttonIconLarge: {
    fontSize: isSmallScreen ? 20 : 24,
  },
  buttonTitle: {
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  modernInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 25,
  },
  inputIconWrapper: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    backgroundColor: '#00C853',
    borderRadius: 12,
  },
  inputIcon: {
    fontSize: 18,
    color: 'white',
  },
  inputWrapper: {
    flex: 1,
  },
  modernInput: {
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
    paddingVertical: 12,
    paddingHorizontal: 0,
    fontSize: 16,
    color: '#333',
  },
  metricCard: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    borderTopWidth: 3,
    borderTopColor: '#00C853',
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    width: '100%',
  },
  metricIcon: {
    fontSize: 20,
  },
  trendIndicator: {
    fontSize: 12,
  },
  metricContent: {
    alignItems: 'flex-start',
    width: '100%',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 1,
    color: '#00C853',
  },
  metricUnit: {
    fontSize: 12,
    color: '#666',
    marginLeft: 2,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontWeight: '500',
  },
});
