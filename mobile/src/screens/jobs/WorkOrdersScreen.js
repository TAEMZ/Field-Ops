import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchAssignedJobsApi } from '../../api/jobs';
import { TradeGridMark } from '../../components/ui/TradeGridLogo';
import Card from '../../components/ui/Card';
import StatusBadge from '../../components/ui/StatusBadge';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export default function WorkOrdersScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState('active'); // 'all' | 'active' | 'completed'

  const loadJobs = async () => {
    try {
      const data = await fetchAssignedJobsApi(statusFilter === 'all' ? null : statusFilter);
      setJobs(data.jobs || []);
    } catch (err) {
      console.warn('Error loading jobs:', err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadJobs();
  }, [statusFilter]);

  const onRefresh = () => {
    setRefreshing(true);
    loadJobs();
  };

  const renderJobItem = ({ item }) => {
    return (
      <Card
        onPress={() => navigation.navigate('JobDetail', { jobId: item.id, title: item.job_number })}
        style={styles.jobCard}
      >
        <View style={styles.cardHeader}>
          <View style={styles.jobNumberRow}>
            <Text style={styles.jobNumber}>{item.job_number}</Text>
            {item.priority === 'urgent' && (
              <View style={styles.urgentBadge}>
                <Text style={styles.urgentText}>URGENT</Text>
              </View>
            )}
          </View>
          <StatusBadge status={item.status} />
        </View>

        <Text style={styles.jobTitle}>{item.title}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={14} color={COLORS.cyan} style={styles.infoIcon} />
          <Text style={styles.infoText} numberOfLines={1}>
            {item.customer?.address || 'Site Address Pending'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={14} color={COLORS.textMuted} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            {formatDate(item.scheduled_at)}
          </Text>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.customerName}>
            Client: {item.customer?.name || 'Commercial Client'}
          </Text>
          <View style={styles.viewRow}>
            <Text style={styles.viewText}>Dispatch Details</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.cyan} />
          </View>
        </View>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TradeGridMark size={32} />
          <View>
            <Text style={styles.headerTag}>FIELD DISPATCH</Text>
            <Text style={styles.headerTitle}>My Work Orders</Text>
          </View>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{jobs.length} Active</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterBar}>
        {[
          { key: 'active', label: 'Active Jobs' },
          { key: 'all', label: 'All Assigned' },
          { key: 'completed', label: 'Completed' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setStatusFilter(tab.key)}
            style={[
              styles.filterTab,
              statusFilter === tab.key && styles.filterTabActive,
            ]}
          >
            <Text
              style={[
                styles.filterTabText,
                statusFilter === tab.key && styles.filterTabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Job List */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.cyan} />
        </View>
      ) : jobs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="calendar-outline" size={48} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No Work Orders Found</Text>
          <Text style={styles.emptySub}>
            You have no {statusFilter} jobs currently assigned.
          </Text>
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderJobItem}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.cyan}
              colors={[COLORS.cyan]}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  countBadge: {
    backgroundColor: COLORS.cardElevated,
    borderWidth: 1,
    borderColor: COLORS.borderCyan,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.cyan,
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  filterTab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterTabActive: {
    backgroundColor: COLORS.cardElevated,
    borderColor: COLORS.cyan,
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  filterTabTextActive: {
    color: COLORS.cyan,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  jobCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  jobNumberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  jobNumber: {
    fontSize: 12,
    fontWeight: '800',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    color: COLORS.lime,
  },
  urgentBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  urgentText: {
    color: COLORS.danger,
    fontSize: 9,
    fontWeight: '900',
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginVertical: SPACING.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  infoIcon: {
    marginRight: 6,
  },
  infoText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  customerName: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  viewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.cyan,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
  },
  emptySub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});
