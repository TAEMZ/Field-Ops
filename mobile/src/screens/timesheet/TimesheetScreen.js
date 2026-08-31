import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchTimesheetsApi } from '../../api/timesheet';
import Card from '../../components/ui/Card';
import { formatCurrency, formatDuration, formatDate } from '../../utils/formatters';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export default function TimesheetScreen() {
  const insets = useSafeAreaInsets();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTimesheets = async () => {
    try {
      const res = await fetchTimesheetsApi();
      setData(res);
    } catch (err) {
      console.warn('Error loading timesheets:', err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadTimesheets();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadTimesheets();
  };

  const summary = data?.summary || {
    hourly_rate: 35.0,
    travel_rate: 20.0,
    work_hours: 0,
    travel_hours: 0,
    total_hours: 0,
    work_pay: 0,
    travel_pay: 0,
    total_earned_pay: 0,
  };

  const timeLogs = data?.time_logs || [];

  const renderLogItem = ({ item }) => {
    const isWork = item.type === 'work';
    const iconName = isWork ? 'briefcase-outline' : 'car-outline';
    const duration = item.duration_minutes || (item.started_at ? Math.max(1, Math.round((new Date() - new Date(item.started_at)) / 60000)) : 0);
    const isActive = !item.ended_at;

    return (
      <Card style={styles.logCard}>
        <View style={styles.logHeader}>
          <View style={styles.logTypeRow}>
            <View style={[styles.typeIconBox, isWork ? styles.workIconBox : styles.travelIconBox]}>
              <Ionicons name={iconName} size={14} color={isWork ? COLORS.cyan : COLORS.lime} />
            </View>
            <View>
              <Text style={styles.logTypeTitle}>
                {isWork ? 'On-Site Labor' : 'Travel Time'}
              </Text>
              <Text style={styles.jobRef}>
                {item.service_job?.job_number || 'General Field Duty'}
              </Text>
            </View>
          </View>

          <View style={styles.durationBox}>
            {isActive ? (
              <View style={styles.activePill}>
                <View style={styles.pulseDot} />
                <Text style={styles.activeText}>Active Timer</Text>
              </View>
            ) : (
              <Text style={styles.durationText}>{formatDuration(duration)}</Text>
            )}
          </View>
        </View>

        <View style={styles.logFooter}>
          <Text style={styles.logDate}>{formatDate(item.started_at)}</Text>
          <Text style={styles.rateNote}>
            {isWork ? `$${summary.hourly_rate}/hr` : `$${summary.travel_rate}/hr`}
          </Text>
        </View>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTag}>PAYROLL & HOURS</Text>
        <Text style={styles.headerTitle}>My Timesheets</Text>
      </View>

      <FlatList
        data={timeLogs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderLogItem}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.cyan}
            colors={[COLORS.cyan]}
          />
        }
        ListHeaderComponent={
          <View>
            {/* Earnings Summary Card */}
            <Card elevated style={styles.summaryCard}>
              <View style={styles.summaryTopRow}>
                <Text style={styles.summaryLabel}>TOTAL WAGE EARNINGS</Text>
                <View style={styles.isolatedBadge}>
                  <Ionicons name="shield-checkmark" size={12} color={COLORS.lime} />
                  <Text style={styles.isolatedText}>Wage Protected</Text>
                </View>
              </View>

              <Text style={styles.totalEarnings}>
                {formatCurrency(summary.total_earned_pay)}
              </Text>
              <Text style={styles.totalHoursText}>
                {summary.total_hours} Total Hours Logged
              </Text>

              {/* Work vs Travel Breakdown Grid */}
              <View style={styles.breakdownGrid}>
                <View style={styles.breakdownCol}>
                  <Text style={styles.breakdownColLabel}>Labor Hours (${summary.hourly_rate}/hr)</Text>
                  <Text style={styles.breakdownColVal}>{summary.work_hours} hrs</Text>
                  <Text style={styles.breakdownColPay}>{formatCurrency(summary.work_pay)}</Text>
                </View>

                <View style={styles.breakdownDivider} />

                <View style={styles.breakdownCol}>
                  <Text style={styles.breakdownColLabel}>Travel Hours (${summary.travel_rate}/hr)</Text>
                  <Text style={styles.breakdownColVal}>{summary.travel_hours} hrs</Text>
                  <Text style={styles.breakdownColPay}>{formatCurrency(summary.travel_pay)}</Text>
                </View>
              </View>
            </Card>

            <Text style={styles.historyTitle}>Shift Time Logs</Text>
          </View>
        }
        ListEmptyComponent={
          !loading && (
            <View style={styles.emptyContainer}>
              <Ionicons name="time-outline" size={40} color={COLORS.textMuted} />
              <Text style={styles.emptyText}>No timesheet logs recorded yet.</Text>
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
  summaryCard: {
    borderColor: COLORS.borderCyan,
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
  },
  summaryTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.cyan,
    letterSpacing: 1.2,
  },
  isolatedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(190, 242, 100, 0.1)',
    borderWidth: 1,
    borderColor: COLORS.borderLime,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  isolatedText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.lime,
  },
  totalEarnings: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    marginVertical: SPACING.xs,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  totalHoursText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  breakdownGrid: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardElevated,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  breakdownCol: {
    flex: 1,
  },
  breakdownDivider: {
    width: 1,
    backgroundColor: COLORS.borderLight,
    marginHorizontal: SPACING.sm,
  },
  breakdownColLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '700',
  },
  breakdownColVal: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  breakdownColPay: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.lime,
    marginTop: 1,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  logCard: {
    marginBottom: SPACING.sm,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  typeIconBox: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  workIconBox: {
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
  },
  travelIconBox: {
    backgroundColor: 'rgba(190, 242, 100, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(190, 242, 100, 0.3)',
  },
  logTypeTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  jobRef: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  durationBox: {
    alignItems: 'flex-end',
  },
  durationText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  activeText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.cyan,
  },
  logFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SPACING.xs,
    marginTop: SPACING.xs,
  },
  logDate: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  rateNote: {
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
