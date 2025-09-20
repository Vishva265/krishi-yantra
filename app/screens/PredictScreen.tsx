import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Header, GlassCard, ModernInput } from '../components/SharedComponents';
import { FormData } from '../types';

interface PredictScreenProps {
  t: any;
  formData: {
    cropType: string;
    location: string;
    soilPH: string;
    pastYield: string;
  };
  predictionResult: { yield?: number; confidence?: number } | null;
  onBackPress: () => void;
  onFormDataChange: (field: keyof FormData, value: string) => void;
  onPredict: () => void;
}

export const PredictScreen = ({
  t,
  formData,
  predictionResult,
  onBackPress,
  onFormDataChange,
  onPredict,
}: PredictScreenProps) => {
  return (
    <View style={styles.screen}>
      <Header title={t.predictYield} showBack={true} gradient={false} onBackPress={onBackPress} />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.predictionHero}>
          <Text style={styles.predictionIcon}>🔮</Text>
          <Text style={styles.predictionTitle}>AI Crop Prediction</Text>
          <Text style={styles.predictionSubtitle}>Get accurate yield predictions using advanced AI</Text>
        </View>

        <GlassCard style={styles.formCard}>
          <View style={styles.predictionForm}>
            <ModernInput
              icon="🌾"
              placeholder={t.cropType}
              value={formData.cropType}
              onChangeText={(text: string) => onFormDataChange('cropType', text)}
            />
            
            <ModernInput
              icon="📍"
              placeholder={t.location}
              value={formData.location}
              onChangeText={(text: string) => onFormDataChange('location', text)}
            />
            
            <ModernInput
              icon="🧪"
              placeholder={t.soilPH}
              value={formData.soilPH}
              onChangeText={(text: string) => onFormDataChange('soilPH', text)}
              keyboardType="numeric"
            />
            
            <ModernInput
              icon="📊"
              placeholder={t.pastYield}
              value={formData.pastYield}
              onChangeText={(text: string) => onFormDataChange('pastYield', text)}
              keyboardType="numeric"
            />

            <TouchableOpacity 
              style={styles.predictButton}
              onPress={onPredict}
            >
              <LinearGradient
                colors={['#00C853', '#00A843']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.predictButtonGradient}
              >
                <Text style={styles.buttonText}>{t.predict}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {predictionResult && (
          <GlassCard style={[styles.resultCard, styles.gradientCard]}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>{t.result}</Text>
              <View style={styles.aiBadge}>
                <Text style={styles.aiBadgeText}>✨ AI Powered</Text>
              </View>
            </View>
            
            <View style={styles.resultGrid}>
              <View style={[styles.resultMetric, styles.primary]}>
                <Text style={styles.resultMetricIcon}>🌾</Text>
                <View style={styles.metricInfo}>
                  <Text style={styles.resultMetricValue}>{predictionResult?.yield}</Text>
                  <Text style={styles.resultMetricLabel}>Quintals/Hectare</Text>
                </View>
              </View>
              
              <View style={[styles.resultMetric, styles.secondary]}>
                <Text style={styles.resultMetricIcon}>🎯</Text>
                <View style={styles.metricInfo}>
                  <Text style={styles.resultMetricValue}>{predictionResult?.confidence}%</Text>
                  <Text style={styles.resultMetricLabel}>{t.confidence}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.resultInsights}>
              <View style={styles.insightItem}>
                <Text style={styles.insightIcon}>📈</Text>
                <Text style={styles.insightText}>20% above last season</Text>
              </View>
              <View style={styles.insightItem}>
                <Text style={styles.insightIcon}>🌟</Text>
                <Text style={styles.insightText}>Excellent growing conditions</Text>
              </View>
            </View>
          </GlassCard>
        )}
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
  predictionHero: {
    alignItems: 'center',
    marginBottom: 30,
  },
  predictionIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  predictionTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  predictionSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  formCard: {
    paddingVertical: 30,
    paddingHorizontal: 25,
    marginBottom: 25,
  },
  predictionForm: {
    // Form styles
  },
  predictButton: {
    borderRadius: 15,
    shadowColor: '#00C853',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 8,
    marginTop: 10,
  },
  predictButtonGradient: {
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    padding: 25,
    backgroundColor: 'rgba(0, 200, 83, 0.1)',
  },
  gradientCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  aiBadge: {
    backgroundColor: '#667eea',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
  },
  aiBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  resultGrid: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 25,
  },
  resultMetric: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
  },
  primary: {
    backgroundColor: '#00C853',
  },
  secondary: {
    backgroundColor: 'white',
  },
  resultMetricIcon: {
    fontSize: 24,
    marginBottom: 10,
  },
  metricInfo: {
    alignItems: 'center',
  },
  resultMetricValue: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
    color: 'white',
  },
  resultMetricLabel: {
    fontSize: 12,
    opacity: 0.8,
    fontWeight: '500',
    color: 'white',
  },
  resultInsights: {
    gap: 10,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  insightIcon: {
    marginRight: 10,
    fontSize: 16,
  },
  insightText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
});
