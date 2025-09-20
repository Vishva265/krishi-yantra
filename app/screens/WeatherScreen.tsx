import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Header, GlassCard, MetricCard } from '../components/SharedComponents';

interface WeatherScreenProps {
  t: any;
  isOffline: boolean;
  onBackPress: () => void;
  onToggleOffline: () => void;
}

export const WeatherScreen = ({
  t,
  isOffline,
  onBackPress,
  onToggleOffline,
}: WeatherScreenProps) => {
  return (
    <View style={styles.screen}>
      <Header title="Weather & Soil" showBack={true} gradient={false} onBackPress={onBackPress} />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Weather Section */}
        <View style={styles.weatherSection}>
          <GlassCard style={[styles.weatherCard, styles.gradientCard]}>
            <View style={styles.weatherHeader}>
              <View style={styles.weatherMain}>
                <Text style={styles.weatherIconLarge}>🌤</Text>
                <View style={styles.weatherInfo}>
                  <Text style={styles.temperature}>28°</Text>
                  <Text style={styles.weatherDesc}>Partly Cloudy</Text>
                  <Text style={styles.weatherLocation}>📍 Your Farm</Text>
                </View>
              </View>
              <View style={styles.weatherTime}>
                <Text style={styles.updateTime}>Updated now</Text>
              </View>
            </View>
            
            <View style={styles.weatherDetails}>
              <MetricCard icon="🌡" label="Feels like" value="32" unit="°C" color="#FF6B35" trend="" />
              <MetricCard icon="💧" label="Humidity" value="65" unit="%" color="#3498DB" trend="" />
              <MetricCard icon="💨" label="Wind Speed" value="12" unit="km/h" color="#95A5A6" trend="" />
              <MetricCard icon="👁" label="Visibility" value="10" unit="km" color="#27AE60" trend="" />
            </View>
          </GlassCard>
        </View>

        {/* Soil Health */}
        <View style={styles.soilSection}>
          <Text style={styles.sectionTitle}>Soil Health Monitor</Text>
          <GlassCard style={styles.soilCard}>
            <View style={styles.soilHeader}>
              <Text style={styles.soilHeaderTitle}>Soil Analysis</Text>
              <View style={[styles.soilStatus, styles.excellent]}>
                <Text style={styles.soilStatusText}>Excellent</Text>
              </View>
            </View>
            
            <View style={styles.soilMetrics}>
              <View style={styles.soilMetric}>
                <View style={styles.soilGauge}>
                  <View style={styles.gaugeBg}></View>
                  <View style={[styles.gaugeFill, { width: '85%' }]}></View>
                  <Text style={styles.gaugeLabel}>pH Level</Text>
                  <Text style={styles.gaugeValue}>7.2</Text>
                </View>
              </View>
              
              <View style={styles.soilMetric}>
                <View style={styles.soilGauge}>
                  <View style={styles.gaugeBg}></View>
                  <View style={[styles.gaugeFill, { width: '78%' }]}></View>
                  <Text style={styles.gaugeLabel}>Moisture</Text>
                  <Text style={styles.gaugeValue}>78%</Text>
                </View>
              </View>
              
              <View style={styles.soilMetric}>
                <View style={styles.soilGauge}>
                  <View style={styles.gaugeBg}></View>
                  <View style={[styles.gaugeFill, { width: '92%' }]}></View>
                  <Text style={styles.gaugeLabel}>Nutrients</Text>
                  <Text style={styles.gaugeValue}>92%</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Weather Alert */}
        <GlassCard style={styles.alertCard}>
          <View style={styles.alertHeader}>
            <Text style={styles.alertIcon}>⚠</Text>
            <View style={styles.alertInfo}>
              <Text style={styles.alertInfoTitle}>Weather Alert</Text>
              <Text style={styles.alertPriority}>High Priority</Text>
            </View>
          </View>
          <View style={styles.alertContent}>
            <Text style={styles.alertContentText}>🌧 <Text style={styles.bold}>Heavy rain expected tomorrow (15mm)</Text></Text>
            <Text style={styles.alertContentText}>Recommendation: Reduce irrigation by 50% and cover sensitive crops</Text>
            <View style={styles.alertActions}>
              <TouchableOpacity style={[styles.alertBtn, styles.primaryBtn]}>
                <Text style={styles.alertBtnText}>Got it</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.alertBtn, styles.secondaryBtn]}>
                <Text style={styles.alertBtnText}>Remind Later</Text>
              </TouchableOpacity>
            </View>
          </View>
        </GlassCard>

        {/* Demo Toggle */}
        <TouchableOpacity 
          style={styles.demoToggle}
          onPress={onToggleOffline}
        >
          <Text style={styles.demoIcon}>🔧</Text>
          <Text style={styles.demoToggleText}>{isOffline ? 'Go Online' : 'Demo Offline Mode'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  weatherSection: {
    marginBottom: 30,
  },
  weatherCard: {
    padding: 25,
  },
  gradientCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherIconLarge: {
    fontSize: 60,
    marginRight: 20,
  },
  weatherInfo: {
    // Weather info styles
  },
  temperature: {
    fontSize: 48,
    fontWeight: '800',
    color: '#333',
    lineHeight: 1,
  },
  weatherDesc: {
    fontSize: 16,
    color: '#666',
    marginVertical: 4,
    fontWeight: '500',
  },
  weatherLocation: {
    fontSize: 14,
    color: '#999',
  },
  weatherTime: {
    // Weather time styles
  },
  updateTime: {
    fontSize: 12,
    color: '#666',
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  weatherDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  soilSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
  soilCard: {
    padding: 25,
  },
  soilHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  soilHeaderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  soilStatus: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
  },
  excellent: {
    backgroundColor: '#E8F5E8',
  },
  soilStatusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: '#00C853',
  },
  soilMetrics: {
    flexDirection: 'row',
    gap: 20,
  },
  soilMetric: {
    flex: 1,
  },
  soilGauge: {
    alignItems: 'center',
  },
  gaugeBg: {
    width: '100%',
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 10,
  },
  gaugeFill: {
    height: 6,
    backgroundColor: '#00C853',
    borderRadius: 3,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  gaugeLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500',
  },
  gaugeValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00C853',
  },
  alertCard: {
    padding: 20,
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    marginBottom: 20,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  alertIcon: {
    fontSize: 24,
    marginRight: 15,
    color: '#FF9800',
  },
  alertInfo: {
    flex: 1,
  },
  alertInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  alertPriority: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: '600',
  },
  alertContent: {
    // Alert content styles
  },
  alertContentText: {
    fontSize: 15,
    color: '#555',
    marginBottom: 15,
    lineHeight: 1.5,
  },
  bold: {
    fontWeight: 'bold',
  },
  alertActions: {
    flexDirection: 'row',
    gap: 10,
  },
  alertBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  alertBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  primaryBtn: {
    backgroundColor: '#FF9800',
  },
  secondaryBtn: {
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
  },
  demoToggle: {
    backgroundColor: '#667eea',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  demoIcon: {
    marginRight: 8,
    fontSize: 16,
    color: 'white',
  },
  demoToggleText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
