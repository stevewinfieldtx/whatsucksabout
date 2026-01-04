import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { colors, spacing } from '../styles/theme';
import { config, shared } from '../config/appConfig';
import { useAuth } from '../context/AuthContext';

export default function PaywallScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const { user, getPrice, setSubscription, hasOtherApp } = useAuth();
  
  const pricing = getPrice();

  const handleSubscribe = async () => {
    if (!user) {
      navigation.navigate('SignIn');
      return;
    }

    setLoading(true);
    
    // TODO: RevenueCat purchase
    setTimeout(() => {
      setSubscription(true);
      setLoading(false);
      Alert.alert(
        'Welcome! 🎉',
        'You now have full access.',
        [{ text: "Let's Go!", onPress: () => navigation.goBack() }]
      );
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.closeBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.emoji}>{config.copy.listEmoji}</Text>
        <Text style={styles.title}>Go Premium</Text>
        
        {/* Pricing */}
        {pricing.isDiscounted && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>🎉 {config.otherAppName} Member Deal!</Text>
          </View>
        )}
        
        <Text style={[styles.price, { color: colors.primary }]}>
          {pricing.amount}
          <Text style={styles.period}>/month</Text>
        </Text>
        
        {pricing.isDiscounted && (
          <Text style={styles.discountMsg}>{pricing.message}</Text>
        )}

        {/* Features */}
        <View style={styles.features}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📊</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{config.copy.premiumTitle}</Text>
              <Text style={styles.featureDesc}>{config.copy.premiumDesc}</Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Text style={styles.featureIcon}>✍️</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Custom Topics</Text>
              <Text style={styles.featureDesc}>
                Submit anything and get detailed analysis
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Text style={styles.featureIcon}>👥</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Community Library</Text>
              <Text style={styles.featureDesc}>
                Access all user-submitted topics
              </Text>
            </View>
          </View>
        </View>

        {/* Bundle Upsell */}
        {!hasOtherApp && (
          <View style={styles.bundleSection}>
            <Text style={styles.bundleTitle}>💡 Get Both Apps</Text>
            <Text style={styles.bundleText}>
              Subscribe to {config.otherAppName} too for just {shared.pricing.addon} more (total {shared.pricing.bundle})
            </Text>
          </View>
        )}

        {/* Subscribe Button */}
        <TouchableOpacity
          style={[styles.subscribeBtn, { backgroundColor: colors.primary }, loading && styles.btnDisabled]}
          onPress={handleSubscribe}
          disabled={loading}
        >
          <Text style={styles.subscribeBtnText}>
            {loading ? 'Processing...' : `Subscribe for ${pricing.amount}`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreBtn}>
          <Text style={styles.restoreText}>Restore Purchases</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          Cancel anytime. By subscribing you agree to our Terms and Privacy Policy.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  closeBtn: {
    position: 'absolute',
    top: 60,
    right: spacing.lg,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: colors.textSecondary,
    fontSize: 18,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 100,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  emoji: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  discountBadge: {
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  discountText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  price: {
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  period: {
    fontSize: 20,
    fontWeight: '400',
    color: colors.textSecondary,
  },
  discountMsg: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  features: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  feature: {
    flexDirection: 'row',
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  bundleSection: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  bundleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  bundleText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  subscribeBtn: {
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  subscribeBtnText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  restoreBtn: {
    padding: spacing.md,
    alignItems: 'center',
  },
  restoreText: {
    color: colors.textMuted,
    fontSize: 14,
  },
  terms: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
    lineHeight: 16,
  },
});
