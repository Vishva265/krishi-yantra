import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Header, GlassCard } from '../components/SharedComponents';

interface RecommendationsScreenProps {
  t: any;
  onBackPress: () => void;
}

export const RecommendationsScreen = ({
  t,
  onBackPress,
}: RecommendationsScreenProps) => {
  return (
    <View style={styles.screen}>
      <Header
        title={t.recommendations}
        showBack={true}
        gradient={false}
        onBackPress={onBackPress}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.recommendationsHero}>
          <Text style={styles.recIcon}>💡</Text>
          <Text style={styles.recTitle}>Smart Recommendations</Text>
          <Text style={styles.recSubtitle}>
            Personalized tips for better farming
          </Text>
        </View>

        <View style={styles.recommendationsList}>
          {/* Irrigation Card */}
          <GlassCard style={[styles.recCard, styles.irrigation]}>
            <View style={styles.recHeader}>
              <View style={[styles.recIconWrapper, styles.irrigationColor]}>
                <Text style={styles.recIconLarge}>💧</Text>
              </View>
              <View style={styles.recInfo}>
                <Text style={styles.recInfoTitle}>{t.irrigation}</Text>
                <View style={[styles.priorityBadge, styles.high]}>
                  <Text style={styles.priorityBadgeText}>High Priority</Text>
                </View>
              </View>
              <View style={styles.recActions}>
                <TouchableOpacity style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>📱</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>📤</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.recContent}>
              <Text style={styles.recContentText}>
                Apply 2-3 cm of water every 3-4 days during vegetative stage.
                Monitor soil moisture levels.
              </Text>
              <View style={styles.recTips}>
                <View style={styles.tip}>
                  <Text style={styles.tipText}>💡 Best time: Early morning</Text>
                </View>
                <View style={styles.tip}>
                  <Text style={styles.tipText}>⏰ Next: Tomorrow 6 AM</Text>
                </View>
              </View>
            </View>
          </GlassCard>

          {/* Fertilizer Card */}
          <GlassCard style={[styles.recCard, styles.fertilizer]}>
            <View style={styles.recHeader}>
              <View style={[styles.recIconWrapper, styles.fertilizerColor]}>
                <Text style={styles.recIconLarge}>🧪</Text>
              </View>
              <View style={styles.recInfo}>
                <Text style={styles.recInfoTitle}>{t.fertilization}</Text>
                <View style={[styles.priorityBadge, styles.medium]}>
                  <Text style={styles.priorityBadgeText}>Medium Priority</Text>
                </View>
              </View>
              <View style={styles.recActions}>
                <TouchableOpacity style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>📱</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>📤</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.recContent}>
              <Text style={styles.recContentText}>
                Apply NPK 10:26:26 @ 100kg/acre during tillering stage for
                optimal nutrition.
              </Text>
              <View style={styles.recTips}>
                <View style={styles.tip}>
                  <Text style={styles.tipText}>📊 NPK Ratio: 10:26:26</Text>
                </View>
                <View style={styles.tip}>
                  <Text style={styles.tipText}>⚖ Quantity: 100kg/acre</Text>
                </View>
              </View>
            </View>
          </GlassCard>

          {/* Pest Control Card */}
          <GlassCard style={[styles.recCard, styles.pest]}>
            <View style={styles.recHeader}>
              <View style={[styles.recIconWrapper, styles.pestColor]}>
                <Text style={styles.recIconLarge}>🐛</Text>
              </View>
              <View style={styles.recInfo}>
                <Text style={styles.recInfoTitle}>{t.pestControl}</Text>
                <View style={[styles.priorityBadge, styles.low]}>
                  <Text style={styles.priorityBadgeText}>Low Priority</Text>
                </View>
              </View>
              <View style={styles.recActions}>
                <TouchableOpacity style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>📱</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>📤</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.recContent}>
              <Text style={styles.recContentText}>
                Monitor for brown plant hopper. Use neem-based pesticide if
                detected.
              </Text>
              <View style={styles.recTips}>
                <View style={styles.tip}>
                  <Text style={styles.tipText}>🔍 Weekly inspection</Text>
                </View>
                <View style={styles.tip}>
                  <Text style={styles.tipText}>🌿 Organic solution preferred</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </View>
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
  recommendationsHero: {
    alignItems: 'center',
    marginBottom: 30,
  },
  recIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  recTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  recSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  recommendationsList: {
    gap: 20,
  },
  recCard: {
    padding: 20,
    borderLeftWidth: 4,
  },
  irrigation: {
    borderLeftColor: '#3498DB',
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
  },
  fertilizer: {
    borderLeftColor: '#F39C12',
    backgroundColor: 'rgba(243, 156, 18, 0.1)',
  },
  pest: {
    borderLeftColor: '#E74C3C',
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
  },
  recHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  recIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  irrigationColor: {
    backgroundColor: '#3498DB',
  },
  fertilizerColor: {
    backgroundColor: '#F39C12',
  },
  pestColor: {
    backgroundColor: '#E74C3C',
  },
  recIconLarge: {
    fontSize: 20,
    color: 'white',
  },
  recInfo: {
    flex: 1,
    marginLeft: 15,
  },
  recInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
  },
  priorityBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  high: {
    backgroundColor: '#FFE5E5',
  },
  medium: {
    backgroundColor: '#FFF3E0',
  },
  low: {
    backgroundColor: '#E8F5E8',
  },
  priorityBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  recActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnText: {
    fontSize: 14,
  },
  recContent: {
    // Content styles
  },
  recContentText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,   // ✅ fixed (instead of 1.5)
    marginBottom: 15,
  },
  recTips: {
    gap: 8,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  tipText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
});
