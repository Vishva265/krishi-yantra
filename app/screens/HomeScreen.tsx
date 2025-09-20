import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Header, GlassCard, FloatingButton, MetricCard } from '../components/SharedComponents';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const isSmallScreen = screenWidth < 375;
const isMediumScreen = screenWidth < 414;

interface HomeScreenProps {
  t: any;
  currentTime: Date;
  language: string;
  isDarkTheme: boolean;
  isOffline: boolean;
  onLanguageToggle: () => void;
  onThemeToggle: () => void;
  onNavigateToPredict: () => void;
  onNavigateToWeather: () => void;
  onNavigateToRecommendations: () => void;
}

export const HomeScreen = ({
  t,
  currentTime,
  language,
  isDarkTheme,
  isOffline,
  onLanguageToggle,
  onThemeToggle,
  onNavigateToPredict,
  onNavigateToWeather,
  onNavigateToRecommendations,
}: HomeScreenProps) => {
  return (
    <View style={[styles.screen, isDarkTheme && styles.darkScreen]}>
      <Header 
        title={t.greeting} 
        showLanguage={true} 
        showTheme={true} 
        showLogo={true}
        currentTime={currentTime}
        language={language}
        isDarkTheme={isDarkTheme}
        onLanguageToggle={onLanguageToggle}
        onThemeToggle={onThemeToggle}
      />
      
      {isOffline && (
        <View style={styles.offlineBanner}>
          <View style={styles.offlineContent}>
            <Text style={styles.offlineIcon}>📱</Text>
            <Text style={styles.offlineText}>{t.offlineMode}</Text>
          </View>
        </View>
      )}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{t.greeting}</Text>
            <Text style={styles.heroSubtitle}>{t.tagline}</Text>
            <View style={styles.weatherBadge}>
              <Text style={styles.weatherIcon}>🌤</Text>
              <Text style={styles.weatherText}>28°C · Partly Cloudy</Text>
            </View>
          </View>
          <View style={styles.heroIllustration}>
            
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={[styles.sectionTitle, isDarkTheme && styles.darkText]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <FloatingButton
              icon="🔮"
              title={t.predictYield}
              color="#00C853"
              textColor="#fff"
              onPress={onNavigateToPredict}
            />
            <FloatingButton
              icon="🌤"
              title={t.weatherUpdate}
              color="#00C853"
              textColor="#fff"
              onPress={onNavigateToWeather}
            />
            <FloatingButton
              icon="🌱"
              title={t.soilHealth}
              color="#00C853"
              textColor="#fff"
              onPress={onNavigateToWeather}
            />
            <FloatingButton
              icon="💡"
              title={t.recommendations}
              color="#00C853"
              textColor="#fff"
              onPress={onNavigateToRecommendations}
            />
          </View>
        </View>

        {/* Today's Insights */}
        <View style={styles.insightsSection}>
          <Text style={[styles.sectionTitle, isDarkTheme && styles.darkText]}>Today's Insights</Text>
          <GlassCard style={styles.insightsCard}>
            <View style={styles.insightsGrid}>
              <MetricCard 
                icon="🌡" 
                label="Temperature" 
                value="28" 
                unit="°C" 
                color="#FF6B35"
                trend="↗"
              />
              <MetricCard 
                icon="💧" 
                label="Humidity" 
                value="65" 
                unit="%" 
                color="#3498DB"
                trend="↘"
              />
              <MetricCard 
                icon="🌾" 
                label="Soil Quality" 
                value="Good" 
                unit="" 
                color="#00C853"
                trend="✅"
              />
              <MetricCard 
                icon="☔" 
                label="Rain Today" 
                value="2" 
                unit="mm" 
                color="#9B59B6"
                trend="🌧"
              />
            </View>
          </GlassCard>
        </View>

        {/* Recent Activity */}
        <View style={styles.activitySection}>
          <Text style={[styles.sectionTitle, isDarkTheme && styles.darkText]}>Recent Activity</Text>
          <GlassCard style={styles.activityCard}>
            <View style={styles.activityItem}>
              <View style={[styles.activityIcon, styles.success]}>
                <Text style={styles.activityIconText}>🎯</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={[styles.activityTitle, isDarkTheme && styles.darkText]}>Yield Prediction Complete</Text>
                <Text style={[styles.activityDescription, isDarkTheme && styles.darkSubText]}>Rice crop: 45 Q/Ha predicted</Text>
                <Text style={[styles.activityTime, isDarkTheme && styles.darkSubText]}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={[styles.activityIcon, styles.warning]}>
                <Text style={styles.activityIconText}>⚠</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={[styles.activityTitle, isDarkTheme && styles.darkText]}>Weather Alert</Text>
                <Text style={[styles.activityDescription, isDarkTheme && styles.darkSubText]}>Rain expected tomorrow</Text>
                <Text style={[styles.activityTime, isDarkTheme && styles.darkSubText]}>5 hours ago</Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Footer */}
        <View style={[styles.footer, isDarkTheme && styles.darkFooter]}>
          <View style={styles.footerContent}>
            <Text style={styles.footerAppName}>KrishiYantra</Text>
            
            <View style={styles.footerActions}>
              <TouchableOpacity 
                style={styles.footerButton}
                onPress={onThemeToggle}
              >
                <Text style={styles.footerButtonIcon}>{isDarkTheme ? '☀️' : '🌙'}</Text>
                <Text style={styles.footerButtonText}>{isDarkTheme ? 'Light' : 'Dark'}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.footerButton}
                onPress={onLanguageToggle}
              >
                <Text style={styles.footerButtonIcon}>🌐</Text>
                <Text style={styles.footerButtonText}>{language === 'English' ? 'हिंदी' : 'English'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingTop: isSmallScreen ? 20 : isMediumScreen ? 30 : 40,
  },

  darkScreen: {
    backgroundColor: '#121212', // improved dark mode
  },
  content: {
    flex: 1,
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 12 : 16,
  },
  offlineBanner: {
    backgroundColor: '#FF9800',
    paddingVertical: isSmallScreen ? 8 : 12,
    paddingHorizontal: isSmallScreen ? 12 : 16,
  },
  offlineContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  offlineIcon: {
    marginRight: 8,
    fontSize: isSmallScreen ? 14 : 16,
    color: 'white',
  },
  offlineText: {
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '500',
    color: 'white',
  },
  heroSection: {
    flexDirection: isSmallScreen ? 'column' : 'row',
    alignItems: isSmallScreen ? 'flex-start' : 'center',
    justifyContent: 'space-between',
    marginBottom: isSmallScreen ? 20 : 30,
  },
  heroContent: {
    flex: 1,
    marginBottom: isSmallScreen ? 15 : 0,
  },
  heroTitle: {
    fontSize: isSmallScreen ? 24 : isMediumScreen ? 28 : 32,
    fontWeight: '800',
    marginBottom: 6,
    color: '#00C853',
    textShadowColor: 'rgba(0,0,0,0.2)', // add light shadow for visibility
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  heroSubtitle: {
    fontSize: isSmallScreen ? 14 : 16,
    color: '#444',
    marginBottom: 12,
    fontWeight: '500',
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingVertical: isSmallScreen ? 6 : 8,
    paddingHorizontal: isSmallScreen ? 10 : 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 4,
    alignSelf: 'flex-start',
  },
  weatherIcon: {
    marginRight: 6,
    fontSize: isSmallScreen ? 14 : 16,
  },
  weatherText: {
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '600',
    color: '#111',
  },
  heroIllustration: {
    position: 'relative',
    width: isSmallScreen ? 60 : 80,
    height: isSmallScreen ? 60 : 80,
    alignSelf: isSmallScreen ? 'center' : 'flex-end',
  },
  floatingElement: {
    position: 'absolute',
    fontSize: isSmallScreen ? 16 : 20,
  },
  sectionTitle: {
    fontSize: isSmallScreen ? 18 : 20,
    fontWeight: '700',
    marginBottom: isSmallScreen ? 15 : 20,
    color: '#222',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: isSmallScreen ? 10 : 15,
    marginBottom: isSmallScreen ? 25 : 30,
  },
  actionsSection: {
    marginBottom: isSmallScreen ? 25 : 30,
  },
  insightsSection: {
    marginBottom: isSmallScreen ? 25 : 30,
  },
  insightsCard: {
    padding: isSmallScreen ? 15 : 20,
  },
  insightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: isSmallScreen ? 10 : 15,
  },
  activitySection: {
    marginBottom: isSmallScreen ? 25 : 30,
  },
  activityCard: {
    padding: 0,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: isSmallScreen ? 15 : 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  activityIcon: {
    width: isSmallScreen ? 36 : 44,
    height: isSmallScreen ? 36 : 44,
    borderRadius: isSmallScreen ? 18 : 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: isSmallScreen ? 12 : 15,
  },
  success: {
    backgroundColor: '#00C853',
  },
  warning: {
    backgroundColor: '#FF9800',
  },
  activityIconText: {
    fontSize: isSmallScreen ? 16 : 18,
    color: 'white',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
  },
  activityDescription: {
    fontSize: isSmallScreen ? 12 : 14,
    color: '#666',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: isSmallScreen ? 10 : 12,
    color: '#999',
  },
  footer: {
    backgroundColor: 'rgba(255,255,255,0.9)', // light theme footer
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 4,
  },
  darkFooter: {
    backgroundColor: '#1e1e1e', // dark theme footer
  },
  footerContent: {
    padding: isSmallScreen ? 20 : 25,
    alignItems: 'center',
  },
  footerAppName: {
    fontSize: isSmallScreen ? 24 : 28,
    fontWeight: '300',
    color: '#00C853',
    marginBottom: 0,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  footerActions: {
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00C853',
    paddingVertical: isSmallScreen ? 8 : 10,
    paddingHorizontal: isSmallScreen ? 12 : 15,
    borderRadius: 20,
    shadowColor: '#00C853',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  footerButtonIcon: {
    fontSize: isSmallScreen ? 14 : 16,
    marginRight: 6,
    color: '#fff',
  },
  footerButtonText: {
    color: '#fff',
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '600',
  },
  darkText: {
    color: '#fff',
  },
  darkSubText: {
    color: '#bbb',
  },
});

