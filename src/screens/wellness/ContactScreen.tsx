// import React from 'react'
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { Colors } from '../../theme/colors'

// const ContactScreen = () => {
//   const handleCall = (num: string) => {
//     Linking.openURL(`tel:${num}`).catch(() => {
//       Alert.alert('Unable to start call')
//     })
//   }

//   const handleText = (num: string, message: string) => {
//     const url = `sms:${num}?body=${encodeURIComponent(message)}`
//     Linking.openURL(url).catch(() => {
//       Alert.alert('Unable to open messages')
//     })
//   }

//   const handleSchedule = () => {
//     Alert.alert('Schedule', 'We will reach out to schedule a session.')
//   }
//   const handleViewDetails = () => {
//     Alert.alert('Details', 'Opening support details...')
//   }

//   return (
//     <SafeAreaView style={styles.safeArea} edges={['bottom']}>
//       <ScrollView
//         style={styles.container}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         <View style={styles.supportHeader}>
//           <View style={styles.supportHeaderTop}>
//             <View style={styles.supportIconCircle}>
//               <Text style={styles.supportIcon}>🛟</Text>
//             </View>
//             <View style={styles.supportHeaderText}>
//               <Text style={styles.supportTitle}>Contact Support</Text>
//               <Text style={styles.supportSubtitle}>Private and protected communication</Text>
//             </View>
//           </View>

//           <View style={styles.supportActions}>
//             <TouchableOpacity
//               activeOpacity={0.9}
//               style={styles.actionCard}
//               onPress={handleViewDetails}
//             >
//               <View style={styles.actionLeft}>
//                 <View style={styles.actionIconCircle}>
//                   <Text style={styles.actionIcon}>🧠</Text>
//                 </View>
//                 <View style={styles.actionText}>
//                   <Text style={styles.actionTitle}>AI Therapy</Text>
//                   <Text style={styles.actionSub}>Talk it out with a guided AI session</Text>
//                 </View>
//               </View>
//               <Text style={styles.chevron}>›</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               activeOpacity={0.9}
//               style={styles.actionCard}
//               onPress={handleSchedule}
//             >
//               <View style={styles.actionLeft}>
//                 <View style={[styles.actionIconCircle, styles.actionIconCircleAlt]}>
//                   <Text style={styles.actionIcon}>📅</Text>
//                 </View>
//                 <View style={styles.actionText}>
//                   <Text style={styles.actionTitle}>Schedule Sessions</Text>
//                   <Text style={styles.actionSub}>Book support when you need it</Text>
//                 </View>
//               </View>
//               <Text style={styles.chevron}>›</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.emergencyWrap}>
//           <View style={styles.emergencyHeaderRow}>
//             <View style={styles.emergencyIconCircle}>
//               <Text style={styles.emergencyIcon}>⚠️</Text>
//             </View>
//             <View style={styles.emergencyHeaderText}>
//               <Text style={styles.emergencyTitle}>Emergency Resources</Text>
//               <Text style={styles.emergencySubtitle}>If you’re in danger or feel unsafe, reach out immediately.</Text>
//             </View>
//           </View>

//           <TouchableOpacity
//             activeOpacity={0.9}
//             style={styles.emergencyCard}
//             onPress={() => handleCall('988')}
//           >
//             <View style={styles.emergencyCardLeft}>
//               <Text style={styles.emergencyCardTitle}>Crisis Hotline</Text>
//               <Text style={styles.emergencyCardValue}>988</Text>
//               <Text style={styles.emergencyCardSub}>Available 24/7</Text>
//             </View>
//             <Text style={styles.emergencyCTA}>Call</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             activeOpacity={0.9}
//             style={styles.emergencyCard}
//             onPress={() => handleText('741741', 'HOME')}
//           >
//             <View style={styles.emergencyCardLeft}>
//               <Text style={styles.emergencyCardTitle}>Text Support</Text>
//               <Text style={styles.emergencyCardValue}>HOME → 741741</Text>
//               <Text style={styles.emergencyCardSub}>Free, confidential support</Text>
//             </View>
//             <Text style={styles.emergencyCTA}>Text</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   )
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F6F7FF',
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#F6F7FF',
//   },
//   scrollContent: {
//     paddingTop: 12,
//     paddingBottom: 28,
//   },
//   supportHeader: {
//     marginHorizontal: 16,
//     borderRadius: 22,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.06)',
//     overflow: 'hidden',
//   },
//   supportHeaderTop: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   supportIconCircle: {
//     width: 46,
//     height: 46,
//     borderRadius: 18,
//     backgroundColor: 'rgba(255,255,255,0.70)',
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.08)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },
//   supportIcon: {
//     fontSize: 20,
//   },
//   supportHeaderText: {
//     flex: 1,
//   },
//   supportTitle: {
//     fontSize: 22,
//     fontWeight: '900',
//     color: '#0F172A',
//     marginBottom: 4,
//   },
//   supportSubtitle: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: 'rgba(15,23,42,0.68)',
//   },
//   supportActions: {
//     marginTop: 14,
//   },
//   actionCard: {
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 18,
//     padding: 14,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.06)',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   actionLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   actionIconCircle: {
//     width: 44,
//     height: 44,
//     borderRadius: 18,
//     backgroundColor: 'rgba(34,197,94,0.16)',
//     borderWidth: 1,
//     borderColor: 'rgba(34,197,94,0.22)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },
//   actionIconCircleAlt: {
//     backgroundColor: 'rgba(59,130,246,0.12)',
//     borderColor: 'rgba(59,130,246,0.20)',
//   },
//   actionIcon: {
//     fontSize: 18,
//   },
//   actionText: {
//     flex: 1,
//     paddingRight: 10,
//   },
//   actionTitle: {
//     fontSize: 14,
//     fontWeight: '900',
//     color: '#0F172A',
//     marginBottom: 2,
//   },
//   actionSub: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: 'rgba(15,23,42,0.62)',
//   },
//   chevron: {
//     fontSize: 22,
//     fontWeight: '900',
//     color: 'rgba(15,23,42,0.40)',
//   },

//   emergencyWrap: {
//     marginTop: 14,
//     marginHorizontal: 16,
//     borderRadius: 22,
//     padding: 16,
//     backgroundColor: 'rgba(254,226,226,0.72)',
//     borderWidth: 1,
//     borderColor: 'rgba(239,68,68,0.18)',
//   },
//   emergencyHeaderRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   emergencyIconCircle: {
//     width: 44,
//     height: 44,
//     borderRadius: 18,
//     backgroundColor: 'rgba(239,68,68,0.14)',
//     borderWidth: 1,
//     borderColor: 'rgba(239,68,68,0.18)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },
//   emergencyIcon: {
//     fontSize: 18,
//   },
//   emergencyHeaderText: {
//     flex: 1,
//   },
//   emergencyTitle: {
//     fontSize: 16,
//     fontWeight: '900',
//     color: '#7F1D1D',
//     marginBottom: 4,
//   },
//   emergencySubtitle: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: 'rgba(127,29,29,0.78)',
//   },
//   emergencyCard: {
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 18,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: 'rgba(239,68,68,0.14)',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   emergencyCardLeft: {
//     flex: 1,
//     paddingRight: 12,
//   },
//   emergencyCardTitle: {
//     fontSize: 12,
//     fontWeight: '900',
//     color: 'rgba(127,29,29,0.78)',
//     marginBottom: 6,
//   },
//   emergencyCardValue: {
//     fontSize: 18,
//     fontWeight: '900',
//     color: '#7F1D1D',
//     marginBottom: 4,
//   },
//   emergencyCardSub: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: 'rgba(127,29,29,0.70)',
//   },
//   emergencyCTA: {
//     fontSize: 12,
//     fontWeight: '900',
//     color: '#DC2626',
//     paddingHorizontal: 10,
//     paddingVertical: 8,
//     borderRadius: 999,
//     backgroundColor: 'rgba(239,68,68,0.10)',
//   },
// })

// export default ContactScreen
