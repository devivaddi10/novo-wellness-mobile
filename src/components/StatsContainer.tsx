import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

type StatItemProps = {
  iconName: string;
  value: string | number;
  label: string;
  iconBg: string;
  iconColor: string;
  accentColor: string;
};

const StatItem = ({ iconName, value, label, iconBg, iconColor, accentColor }: StatItemProps) => (
  <View style={styles.statItem}>
    <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
      <Icon name={iconName} size={16} color={iconColor} />
    </View>
    <Text style={[styles.statValue, { color: accentColor }]}>{value}</Text>
    <Text style={styles.statLabel} numberOfLines={2}>
      {label}
    </Text>
  </View>
);

const Divider = () => <View style={styles.divider} />;

type StatsContainerProps = {
  gamesCompleted: number;
  currentLevel: string;
  minutesTrained: number;
  totalGames?: number;
};

const StatsContainer = ({ gamesCompleted, currentLevel, minutesTrained, totalGames }: StatsContainerProps) => {
  const stats = [
    {
      iconName: 'game-controller',
      value: gamesCompleted,
      label: 'Games\nCompleted',
      iconBg: 'rgba(239, 68, 68, 0.12)',
      iconColor: '#EF4444',
      accentColor: '#EF4444',
    },
    {
      iconName: 'trophy',
      value: currentLevel,
      label: 'Current\nLevel',
      iconBg: 'rgba(139, 92, 246, 0.12)',
      iconColor: '#8B5CF6',
      accentColor: '#8B5CF6',
    },
    {
      iconName: 'time',
      value: minutesTrained,
      label: 'Minutes\nTrained',
      iconBg: 'rgba(14, 165, 233, 0.12)',
      iconColor: '#0EA5E9',
      accentColor: '#0EA5E9',
    },
  ] as const;

  const extra =
    typeof totalGames === 'number'
      ? [
        {
          iconName: 'apps',
          value: totalGames,
          label: 'Games\nAvailable',
          iconBg: 'rgba(16, 185, 129, 0.12)',
          iconColor: '#10B981',
          accentColor: '#10B981',
        },
      ]
      : [];

  const all = [...stats, ...extra];

  return (
    <View style={styles.outerWrap}>
      <View style={styles.container}>
        {all.map((s, idx) => (
          <React.Fragment key={`${s.iconName}-${idx}`}>
            <StatItem
              iconName={s.iconName}
              value={s.value}
              label={s.label}
              iconBg={s.iconBg}
              iconColor={s.iconColor}
              accentColor={s.accentColor}
            />
            {idx < all.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerWrap: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },

  container: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(17, 24, 39, 0.07)',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(17, 24, 39, 0.08)',
    borderRadius: 1,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 2,
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 12,
  },
});

export default StatsContainer;
