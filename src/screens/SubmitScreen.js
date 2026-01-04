import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing } from '../styles/theme';
import { config, APP_MODE } from '../config/appConfig';
import { useAuth } from '../context/AuthContext';

export default function SubmitScreen({ navigation }) {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const { canAccessPremium } = useAuth();

  const handleSubmit = async () => {
    if (!canAccessPremium()) {
      navigation.navigate('Paywall');
      return;
    }

    if (!topic.trim()) {
      Alert.alert('Enter a Topic', 'Please enter something to analyze!');
      return;
    }

    setLoading(true);

    // TODO: Call AI API to generate content
    setTimeout(() => {
      setLoading(false);
      
      // Mock generated content
      const mockContent = APP_MODE === 'sucks' 
        ? [
            `The hype around ${topic} often exceeds the reality`,
            `Many people overlook significant downsides`,
            `There are better alternatives that get less attention`,
            `The cost-to-value ratio is questionable`,
            `Long-term implications are rarely discussed`,
          ]
        : [
            `${topic} has genuine strengths worth recognizing`,
            `The community around it is notably positive`,
            `Innovation in this space is impressive`,
            `Value proposition is solid for the right audience`,
            `Future potential looks promising`,
          ];

      navigation.navigate('ContentView', {
        category: { id: 'custom', label: 'Custom' },
        topic: {
          id: 'custom-' + Date.now(),
          title: topic,
          subtitle: 'Custom Topic',
          sucks: APP_MODE === 'sucks' ? mockContent : [],
          cool: APP_MODE === 'cool' ? mockContent : [],
        },
      });
      
      setTopic('');
    }, 2000);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Submit a Topic</Text>
        <Text style={styles.subtitle}>
          Enter any topic and we'll analyze it for you
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>{config.copy.listTitle}...</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Remote work, Electric cars, TikTok..."
            placeholderTextColor={colors.textMuted}
            value={topic}
            onChangeText={setTopic}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.rules}>
          <Text style={styles.rulesTitle}>Guidelines:</Text>
          <Text style={styles.rule}>✓ Companies, products, places</Text>
          <Text style={styles.rule}>✓ Concepts, trends, ideas</Text>
          <Text style={styles.rule}>✓ Public figures & celebrities</Text>
          <Text style={styles.rule}>✗ Private individuals</Text>
          <Text style={styles.rule}>✗ Hate speech or harassment</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.submitBtn,
            { backgroundColor: colors.primary },
            (!canAccessPremium() || loading) && styles.btnDisabled,
          ]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.textPrimary} />
          ) : (
            <Text style={styles.submitBtnText}>
              {canAccessPremium() ? config.copy.ctaButton : '🔒 Subscribers Only'}
            </Text>
          )}
        </TouchableOpacity>

        {!canAccessPremium() && (
          <TouchableOpacity
            style={styles.upgradeLink}
            onPress={() => navigation.navigate('Paywall')}
          >
            <Text style={[styles.upgradeLinkText, { color: colors.primary }]}>
              Subscribe to submit custom topics →
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  header: {
    paddingTop: 80,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  inputContainer: {
    marginBottom: spacing.xl,
  },
  inputLabel: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: spacing.lg,
    fontSize: 18,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rules: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  rulesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  rule: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  submitBtn: {
    borderRadius: 12,
    padding: spacing.lg,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.6,
  },
  submitBtnText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  upgradeLink: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  upgradeLinkText: {
    fontSize: 14,
  },
});
