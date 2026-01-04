import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
} from 'react-native';
import { colors, spacing } from '../styles/theme';
import { config, APP_MODE } from '../config/appConfig';
import { useAuth } from '../context/AuthContext';

export default function ContentViewScreen({ route, navigation }) {
  const { category, topic } = route.params;
  const { canAccessPremium } = useAuth();
  
  // Get the right content based on app mode
  const content = APP_MODE === 'sucks' ? topic.sucks : topic.cool;
  const freeItems = content.slice(0, 5); // First 5 free
  const premiumItems = content.slice(5); // Rest locked

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${config.copy.listTitle} ${topic.title}?\n\nFind out at ${config.domain}`,
      });
    } catch (e) {
      console.error('Share failed:', e);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <Text style={styles.shareText}>📤 Share</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.preTitle}>{config.copy.listTitle}</Text>
          <Text style={[styles.title, { color: colors.primary }]}>{topic.title}</Text>
          {topic.subtitle && (
            <Text style={styles.subtitle}>{topic.subtitle}</Text>
          )}
        </View>

        {/* Free Content */}
        <View style={styles.contentSection}>
          {freeItems.map((item, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.itemNumber}>{index + 1}</Text>
              <Text style={styles.itemText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Premium Content */}
        {canAccessPremium() ? (
          <View style={styles.contentSection}>
            {premiumItems.map((item, index) => (
              <View key={index} style={styles.item}>
                <Text style={styles.itemNumber}>{index + 6}</Text>
                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}
          </View>
        ) : (
          <TouchableOpacity
            style={styles.lockedSection}
            onPress={() => navigation.navigate('Paywall')}
          >
            <View style={styles.lockedContent}>
              <Text style={styles.lockedEmoji}>🔒</Text>
              <Text style={styles.lockedTitle}>
                +{premiumItems.length} more items
              </Text>
              <Text style={styles.lockedText}>
                Subscribe to see the full list
              </Text>
              <View style={[styles.unlockBtn, { backgroundColor: colors.primary }]}>
                <Text style={styles.unlockBtnText}>Unlock Full List</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}

        {/* Cross Promo */}
        <TouchableOpacity
          style={styles.crossPromo}
          onPress={() => {
            // In real app, would deep link to other app
            navigation.navigate('Paywall');
          }}
        >
          <Text style={styles.crossPromoText}>
            {APP_MODE === 'sucks' 
              ? `✨ See what's COOL about ${topic.title} →` 
              : `💀 See what SUCKS about ${topic.title} →`}
          </Text>
        </TouchableOpacity>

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
    paddingBottom: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  back: {
    color: colors.primary,
    fontSize: 16,
  },
  shareBtn: {
    backgroundColor: colors.bgCard,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  shareText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  scroll: {
    flex: 1,
  },
  titleSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  preTitle: {
    fontSize: 14,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  contentSection: {
    padding: spacing.lg,
  },
  item: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    alignItems: 'flex-start',
  },
  itemNumber: {
    width: 28,
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 2,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  lockedSection: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  lockedContent: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  lockedEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  lockedTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  lockedText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  unlockBtn: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 8,
  },
  unlockBtnText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  crossPromo: {
    margin: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    alignItems: 'center',
  },
  crossPromoText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
