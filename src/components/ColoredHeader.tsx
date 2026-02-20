import React from 'react';
import { View, Text, StyleSheet, StatusBar, Platform, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';

interface ColoredHeaderProps {
  title: string;
  style?: ViewStyle;
  children?: React.ReactNode;
}

const ColoredHeader: React.FC<ColoredHeaderProps> = ({ title, style, children }) => {
  return (
    <View style={[styles.container, style]}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor={Colors.primaryLavenderDeep}
        translucent={false}
      />
      <View style={styles.statusBar} />
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryLavenderDeep,
    paddingTop: 0,
  },
  statusBar: {
    height: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: Colors.primaryLavenderDeep,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.primaryLavenderDeep,
  },
  title: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
});

export default ColoredHeader;
