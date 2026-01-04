import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { colors, spacing } from '../styles/theme';
import { config } from '../config/appConfig';
import { getTopicsForCategory } from '../data/content';
import { useAuth } from '../context/AuthContext';

export default function TopicListScreen({ route, navigation }) {
  const { category } = route.params;
  const topics = getTopicsForCategory(category.id);
  const { user, needsSignIn, incrementViewCount } = useAuth();

  const handleTopicPress = async (topic) => {
    if (needsSignIn()) {
      navigation.navigate('SignIn');
      return;
    }

    if (!user) {
      await incrementViewCount();
    }

    navigation.navigate('ContentView', { category, topic });
  };

  const renderTopic = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleTopicPress(item)}
    >
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>
        {item.subtitle && (
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        )}
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.icon}>{category.icon}</Text>
          <Text style={styles.categoryTitle}>{category.label}</Text>
          <Text style={styles.count}>{topics.length} topics</Text>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={renderTopic}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: {
    color: colors.primary,
    fontSize: 16,
    marginBottom: spacing.md,
  },
  headerContent: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  count: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  list: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 2,
  },
  arrow: {
    fontSize: 20,
    color: colors.textMuted,
  },
});
