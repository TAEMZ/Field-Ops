import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchAssignedJobsApi } from '../../api/jobs';
import Card from '../../components/ui/Card';
import StatusBadge from '../../components/ui/StatusBadge';
import { formatDate } from '../../utils/formatters';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export default function ScheduleScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadSchedule = async () => {
    try {
      const data = await fetchAssignedJobsApi();
      setJobs(data.jobs || []);
    } catch (err) {
      console.warn('Error loading schedule:', err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadSchedule();
  }, []);

  const renderScheduleItem = ({ item, index }) => (
    <Card
      onPress={() => navigation.navigate('JobDetail', { jobId: item.id, title: item.job_number })}
      style={styles.card}
    >
      <View style={styles.cardHeader}>
        <View style={styles.timeBadge}>
            <Ionicons name="time-outline" size={12} color={COLORS.cyan} />
          <Text style={styles.timeText}>{formatDate(item.scheduled_at)}</Text>
        </View>
        <StatusBadge status={item.status} />
      </View>

      <Text style={styles.jobTitle}>{item.title}</Text>

      <View style={styles.locRow}>
          <Ionicons name="location-outline" size={14} color={COLORS.lime} />
        <Text style={styles.locText} numberOfLines={1}>
          {item.customer?.address || 'Site Location'}
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.clientText}>Client: {item.customer?.name || 'Commercial Client'}</Text>
          <Ionicons name="chevron-forward" size={14} color={COLORS.cyan} />
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      <View style={styles.header}>
        <Text style={styles.headerTag}>FIELD TIMELINE</Text>
        <Text style={styles.headerTitle}>Upcoming Schedule</Text>
      </View>

      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderScheduleItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadSchedule();
            }}
            tintColor={COLORS.cyan}
            colors={[COLORS.cyan]}
          />
        }
        ListEmptyComponent={
          !loading && (
            <View style={styles.emptyContainer}>
              <Ionicons name="calendar-outline" size={40} color={COLORS.textMuted} />
              <Text style={styles.emptyText}>No scheduled jobs this week.</Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  headerTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.cyan,
    letterSpacing: 1.5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  card: {
    marginBottom: SPACING.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.cyan,
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginVertical: SPACING.xs,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  locText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SPACING.xs,
    marginTop: SPACING.sm,
  },
  clientText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
});
