import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getJobDetailApi, updateJobStatusApi, logJobTimeApi } from '../../api/jobs';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export default function JobDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { jobId } = route.params;
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadJob = async () => {
    try {
      const data = await getJobDetailApi(jobId);
      setJob(data.job);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJob();
  }, [jobId]);

  // Launch Native Turn-by-Turn GPS Directions
  const launchMaps = () => {
    const address = job?.customer?.address || '';
    if (!address) return;
    const url = Platform.select({
      ios: `maps:0,0?q=${encodeURIComponent(address)}`,
      android: `geo:0,0?q=${encodeURIComponent(address)}`,
      default: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    });
    Linking.openURL(url).catch(() => {
      Alert.alert('Navigation Error', 'Could not open map application.');
    });
  };

  // One-Tap Call Customer
  const callCustomer = () => {
    const phone = job?.customer?.phone || '';
    if (!phone) return;
    Linking.openURL(`tel:${phone}`);
  };

  // Handle Lifecycle Status & Stopwatch Transition
  const handleStartTravel = async () => {
    setActionLoading(true);
    try {
      await updateJobStatusApi(jobId, 'en_route');
      await logJobTimeApi(jobId, 'travel', 'start');
      await loadJob();
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStartWork = async () => {
    setActionLoading(true);
    try {
      await logJobTimeApi(jobId, 'travel', 'stop').catch(() => {});
      await updateJobStatusApi(jobId, 'in_progress');
      await logJobTimeApi(jobId, 'work', 'start');
      await loadJob();
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCompleteJob = () => {
    Alert.alert(
      'Complete Work Order',
      'Are you sure you have completed all tasks on this work order?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Complete & Clock Out',
          onPress: async () => {
            setActionLoading(true);
            try {
              await logJobTimeApi(jobId, 'work', 'stop').catch(() => {});
              await updateJobStatusApi(jobId, 'completed');
              await loadJob();
            } catch (err) {
              Alert.alert('Error', err.message);
            } finally {
              setActionLoading(false);
            }
          },
        },
      ]
    );
  };

  if (loading || !job) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.cyan} />
      </View>
    );
  }

  const partsTotal = (job.parts || []).reduce((sum, p) => sum + (parseFloat(p.total) || 0), 0);

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) }]}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerJobNumber}>{job.job_number}</Text>
          <Text style={styles.headerTitle} numberOfLines={1}>{job.title}</Text>
        </View>
        <StatusBadge status={job.status} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Customer Contact & GPS Card */}
        <Card style={styles.customerCard}>
          <Text style={styles.sectionLabel}>CLIENT & LOCATION</Text>
          <Text style={styles.customerName}>{job.customer?.name || 'Customer'}</Text>
          
          <View style={styles.addressRow}>
            <Ionicons name="location-outline" size={16} color={COLORS.cyan} style={styles.iconMargin} />
            <Text style={styles.addressText}>{job.customer?.address || 'Site Address Pending'}</Text>
          </View>

          {job.customer?.phone && (
            <View style={styles.addressRow}>
              <Ionicons name="call-outline" size={16} color={COLORS.lime} style={styles.iconMargin} />
              <Text style={styles.phoneText}>{job.customer.phone}</Text>
            </View>
          )}

          {/* Action Row: 1-Click GPS & Call */}
          <View style={styles.actionButtonRow}>
            <TouchableOpacity onPress={launchMaps} style={styles.gpsButton}>
              <Ionicons name="navigate" size={16} color="#000000" />
              <Text style={styles.gpsButtonText}>Start Navigation</Text>
            </TouchableOpacity>

            {job.customer?.phone && (
              <TouchableOpacity onPress={callCustomer} style={styles.callButton}>
                <Ionicons name="call-outline" size={16} color={COLORS.cyan} />
                <Text style={styles.callButtonText}>Call Client</Text>
              </TouchableOpacity>
            )}
          </View>
        </Card>

        {/* Lifecycle Dispatch Action Panel */}
        <Card elevated style={styles.dispatchActionCard}>
          <Text style={styles.sectionLabel}>DISPATCH STATUS LIFECYCLE</Text>

          {job.status === 'scheduled' && (
            <View style={styles.actionState}>
              <Text style={styles.actionStateText}>Ready to dispatch to this site.</Text>
              <Button
                title="Start Travel (Clock In Travel)"
                onPress={handleStartTravel}
                loading={actionLoading}
                iconName="navigate"
                style={styles.actionBtn}
              />
            </View>
          )}

          {job.status === 'en_route' && (
            <View style={styles.actionState}>
              <Text style={styles.actionStateText}>En route to customer location.</Text>
              <Button
                title="Arrived at Site (Start Labor Timer)"
                onPress={handleStartWork}
                loading={actionLoading}
                iconName="play"
                style={styles.actionBtn}
              />
            </View>
          )}

          {job.status === 'in_progress' && (
            <View style={styles.actionState}>
              <Text style={styles.actionStateText}>Labor timer is actively ticking.</Text>
              <Button
                title="Log Materials / Van Stock"
                onPress={() => navigation.navigate('PartsPicker', { jobId: job.id })}
                variant="secondary"
                iconName="add-circle-outline"
                style={styles.actionBtnSecondary}
              />
              <Button
                title="Complete Work Order & Finish"
                onPress={handleCompleteJob}
                loading={actionLoading}
                iconName="checkmark-circle-outline"
                style={styles.actionBtn}
              />
            </View>
          )}

          {job.status === 'completed' && (
            <View style={styles.completedBanner}>
              <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
              <Text style={styles.completedBannerText}>Work Order Completed & Clocked Out</Text>
            </View>
          )}
        </Card>

        {/* Work Order Description */}
        <Card>
          <Text style={styles.sectionLabel}>SCOPE OF WORK</Text>
          <Text style={styles.descriptionText}>
            {job.description || 'No additional work instructions provided.'}
          </Text>
        </Card>

        {/* Van Stock Materials & Billed Parts */}
        <Card>
          <View style={styles.cardHeaderFlex}>
            <Text style={styles.sectionLabel}>PARTS & VAN MATERIALS</Text>
            {job.status === 'in_progress' && (
              <TouchableOpacity onPress={() => navigation.navigate('PartsPicker', { jobId: job.id })}>
                <Text style={styles.addPartLink}>+ Add Part</Text>
              </TouchableOpacity>
            )}
          </View>

          {(!job.parts || job.parts.length === 0) ? (
            <Text style={styles.noPartsText}>No parts logged for this work order yet.</Text>
          ) : (
            <View style={styles.partsList}>
              {job.parts.map((p) => (
                <View key={p.id} style={styles.partRow}>
                  <View>
                    <Text style={styles.partName}>{p.inventory_item?.name || 'Material Item'}</Text>
                    <Text style={styles.partQty}>Qty: {p.quantity} &bull; {formatCurrency(p.unit_price)} each</Text>
                  </View>
                  <Text style={styles.partTotal}>{formatCurrency(p.total)}</Text>
                </View>
              ))}

              <View style={styles.partsTotalRow}>
                <Text style={styles.partsTotalLabel}>Parts Invoice Subtotal:</Text>
                <Text style={styles.partsTotalValue}>{formatCurrency(partsTotal)}</Text>
              </View>
            </View>
          )}

          {/* Wage Protection Guarantee */}
          <View style={styles.wageProtectionBox}>
            <Ionicons name="shield-checkmark" size={14} color={COLORS.lime} />
            <Text style={styles.wageProtectionText}>
              Billed directly to customer invoice. 100% isolated from technician labor wages.
            </Text>
          </View>
        </Card>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backButton: {
    padding: SPACING.xs,
    marginRight: SPACING.xs,
  },
  headerJobNumber: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.lime,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    maxWidth: 200,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  customerCard: {
    marginBottom: SPACING.md,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.cyan,
    letterSpacing: 1.2,
    marginBottom: SPACING.xs,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  iconMargin: {
    marginRight: 8,
  },
  addressText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  phoneText: {
    fontSize: 13,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  actionButtonRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  gpsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.lime,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
  },
  gpsButtonText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 12,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
  },
  callButtonText: {
    color: COLORS.cyan,
    fontWeight: '700',
    fontSize: 12,
  },
  dispatchActionCard: {
    borderColor: COLORS.borderCyan,
    marginBottom: SPACING.md,
  },
  actionState: {
    marginTop: SPACING.xs,
  },
  actionStateText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  actionBtn: {
    marginTop: SPACING.xs,
  },
  actionBtnSecondary: {
    marginBottom: SPACING.sm,
  },
  completedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginTop: SPACING.xs,
  },
  completedBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.success,
  },
  descriptionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  cardHeaderFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  addPartLink: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.cyan,
  },
  noPartsText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  partsList: {
    marginTop: SPACING.xs,
  },
  partRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  partName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  partQty: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  partTotal: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.lime,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  partsTotalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.sm,
    marginTop: 4,
  },
  partsTotalLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  partsTotalValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.cyan,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  wageProtectionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    marginTop: SPACING.md,
  },
  wageProtectionText: {
    fontSize: 10,
    color: COLORS.textMuted,
    flex: 1,
  },
});
