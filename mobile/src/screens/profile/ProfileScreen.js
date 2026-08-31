import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import { formatCurrency } from '../../utils/formatters';
import { VERSION } from '../../config/constants';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of TradeGrid?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  const name = user?.name || 'Field Technician';
  const email = user?.email || 'tech@fieldops.io';
  const companyName = user?.company?.name || 'TradeGrid Operations';
  const hourlyRate = user?.hourly_rate || 35.0;
  const travelRate = user?.travel_rate || 20.0;

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      <View style={styles.header}>
        <Text style={styles.headerTag}>ACCOUNT</Text>
        <Text style={styles.headerTitle}>Technician Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <Card style={styles.profileCard}>
          <View style={styles.profileRow}>
            <Avatar name={name} size={64} />
            <View style={styles.profileInfo}>
              <Text style={styles.nameText}>{name}</Text>
              <Text style={styles.emailText}>{email}</Text>
              <View style={styles.roleBadge}>
                <Ionicons name="construct-outline" size={12} color={COLORS.lime} />
                <Text style={styles.roleText}>FIELD TECHNICIAN</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Guaranteed Compensation Rates Card */}
        <Card elevated style={styles.rateCard}>
          <View style={styles.rateHeader}>
            <Text style={styles.sectionLabel}>WAGE COMPENSATION AGREEMENT</Text>
            <View style={styles.protectedBadge}>
              <Ionicons name="shield-checkmark" size={12} color={COLORS.lime} />
              <Text style={styles.protectedText}>Protected</Text>
            </View>
          </View>

          <View style={styles.rateGrid}>
            <View style={styles.rateCol}>
              <Text style={styles.rateColLabel}>Labor Hourly Rate</Text>
              <Text style={styles.rateColVal}>{formatCurrency(hourlyRate)}/hr</Text>
            </View>

            <View style={styles.rateDivider} />

            <View style={styles.rateCol}>
              <Text style={styles.rateColLabel}>Travel Hourly Rate</Text>
              <Text style={styles.rateColVal}>{formatCurrency(travelRate)}/hr</Text>
            </View>
          </View>

          <View style={styles.protectionNotice}>
            <Ionicons name="shield-checkmark-outline" size={14} color={COLORS.cyan} />
            <Text style={styles.protectionNoticeText}>
              Materials and parts logged on work orders are billed to customer invoices and never deducted from labor payroll.
            </Text>
          </View>
        </Card>

        {/* Company & Device Metadata */}
        <Card>
          <Text style={styles.sectionLabel}>ORGANIZATION & SYSTEM</Text>

          <View style={styles.metaRow}>
            <Ionicons name="business-outline" size={16} color={COLORS.textMuted} />
            <Text style={styles.metaLabel}>Contractor Company:</Text>
            <Text style={styles.metaVal}>{companyName}</Text>
          </View>

          <View style={styles.metaRow}>
            <Ionicons name="radio-outline" size={16} color={COLORS.textMuted} />
            <Text style={styles.metaLabel}>Dispatch Stream:</Text>
            <Text style={styles.metaVal}>Connected (Sanctum TLS)</Text>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>App Version:</Text>
            <Text style={styles.metaVal}>v{VERSION}</Text>
          </View>
        </Card>

        {/* Sign Out Button */}
        <Button
          title="Sign Out of Dispatch"
          variant="danger"
          iconName="log-out-outline"
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </ScrollView>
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
  profileCard: {
    marginBottom: SPACING.md,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  profileInfo: {
    flex: 1,
  },
  nameText: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  emailText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(190, 242, 100, 0.1)',
    borderWidth: 1,
    borderColor: COLORS.borderLime,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
    alignSelf: 'flex-start',
    marginTop: SPACING.xs,
  },
  roleText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.lime,
  },
  rateCard: {
    borderColor: COLORS.borderLime,
    marginBottom: SPACING.md,
  },
  rateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.cyan,
    letterSpacing: 1.2,
    marginBottom: SPACING.xs,
  },
  protectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(190, 242, 100, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  protectedText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.lime,
  },
  rateGrid: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardElevated,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
  },
  rateCol: {
    flex: 1,
  },
  rateDivider: {
    width: 1,
    backgroundColor: COLORS.borderLight,
    marginHorizontal: SPACING.sm,
  },
  rateColLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '700',
  },
  rateColVal: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.lime,
    marginTop: 2,
  },
  protectionNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    marginTop: SPACING.xs,
  },
  protectionNoticeText: {
    fontSize: 10,
    color: COLORS.textMuted,
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    gap: SPACING.xs,
  },
  metaLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    flex: 1,
  },
  metaVal: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  logoutButton: {
    marginTop: SPACING.md,
  },
});
