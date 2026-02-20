import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useNavigation } from '@react-navigation/native'

type Props = { title: string; showNotification?: boolean; showAvatar?: boolean }

const TopBar = ({ title, showNotification = false, showAvatar = false }: Props) => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.rightSection}>
        {showNotification && (
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Notifications' as never)}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        )}
        {showAvatar && (
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#C8B3FF',
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { color: "#fff", fontSize: 20, fontWeight: "700", flex: 1 },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  bellIcon: {
    fontSize: 22,
  },
  avatarEmoji: {
    fontSize: 18,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#B39DFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
})

export default TopBar
