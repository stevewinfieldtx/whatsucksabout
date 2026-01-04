import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { colors, spacing } from '../styles/theme';
import { config, shared } from '../config/appConfig';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { viewCount, user, isSubscriber } = useAuth();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>
          {config.appName.replace(/([A-Z])/g, ' $1').trim()}
        </Text>
        <Text style={styles.tagline}>{config.tagline}</Text>
        
        {/* Status */}
        <View style={styles.statusBar}>
          {isSubscriber ? (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={styles.badgeText}>✓ SUBSCRIBER</Text>
            </View>
          ) : user ? (
            <Text style={styles.statusText}>Signed in as {user.email}</Text>
          ) : (
            <Text style={styles.statusText}>
              {viewCount}/{shared.freeViewLimit} free views used
            </Text>
          )}
        </View>
      </View>

      {/* Categories */}
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {shared.categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.card,
                cat.subscriberOnly && !isSubscriber && styles.cardLocked,
              ]}
              onPress={() => {
                if (cat.subscriberOnly && !isSubscriber) {
                  navigation.navigate('Paywall');
                } else {
                  navigation.navigate('TopicList', { category: cat });
                }
              }}
            >
              <Text style={styles.cardIcon}>{cat.icon}</Text>
              <Text style={styles.cardLabel}>{cat.label}</Text>
              {cat.subscriberOnly && !isSubscriber && (
                <Text style={styles.lockIcon}>🔒</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Promo */}
        {!isSubscriber && (
          <TouchableOpacity
            style={styles.promo}
            onPress={() => navigation.navigate('Paywall')}
          >
            <Text style={styles.promoTitle}>Go Premium</Text>
            <Text style={styles.promoText}>
              Unlock {config.copy.premiumTitle.toLowerCase()}, custom topics, and community content
            </Text>
            <View style={[styles.promoBtn, { backgroundColor: colors.primary }]}>
              <Text style={styles.promoBtnText}>{shared.pricing.single} →</Text>
            </View>
          </TouchableOpacity>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  logo: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  statusBar: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  badgeText: {
    color: colors.bgDark,
    fontSize: 12,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  card: {
    width: '47%',
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  cardLocked: {
    opacity: 0.5,
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  lockIcon: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    fontSize: 14,
  },
  promo: {
    margin: spacing.lg,
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  promoText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  promoBtn: {
    borderRadius: 8,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignSelf: 'flex-start',
  },
  promoBtnText: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
});
