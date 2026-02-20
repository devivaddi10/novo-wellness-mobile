import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

type NavItem = {
  name: string;
  icon: string;
  route: string;
  activeIcon: string;
};

const navItems: NavItem[] = [
  { name: 'Home', icon: '📊', activeIcon: '📊', route: 'Home' },
  { name: 'Tasks', icon: '✅', activeIcon: '✅', route: 'Tasks' },
  { name: 'Profile', icon: '👤', activeIcon: '👤', route: 'Profile' },
];

const BottomNavBar = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={[
              styles.navItem,
              activeTab === item.name && styles.activeNavItem,
            ]}
            onPress={() => {
              setActiveTab(item.name);
              navigation.navigate(item.route as never);
            }}
          >
            <Text style={[
              styles.icon,
              activeTab === item.name && styles.activeIcon
            ]}>
              {activeTab === item.name ? item.activeIcon : item.icon}
            </Text>
            <Text style={[
              styles.label,
              activeTab === item.name && styles.activeLabel
            ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: 25,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    width: width - 40,
    paddingVertical: 12,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
  },
  activeNavItem: {
    backgroundColor: 'rgba(200, 179, 255, 0.2)',
  },
  icon: {
    fontSize: 20,
    marginBottom: 4,
    color: '#888',
  },
  activeIcon: {
    color: Colors.primary,
  },
  label: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  activeLabel: {
    color: Colors.primary,
    fontWeight: '600',
  },
});

export default BottomNavBar;
