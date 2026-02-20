// import React, { useState } from 'react'
// import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Modal } from 'react-native'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { Colors } from '../../theme/colors'

// const quickQuestions = [
//   'Assessment Experience',
//   'Resource Quality',
//   'Navigation & Design',
//   'Mood Tracking',
// ]

// const FeedbackScreen = () => {
//   const categories = [
//     'Assessment Experience',
//     'Resource Quality',
//     'Navigation & Design',
//     'Mood Tracking',
//     'Other',
//   ]

//   const [category, setCategory] = useState<string>('')
//   const [categoryOpen, setCategoryOpen] = useState(false)
//   const [message, setMessage] = useState('')
//   const [rating, setRating] = useState<number>(0)
//   const [quick, setQuick] = useState<Record<number, number>>({}) // questionIndex -> 1-5

//   const submit = () => {
//     // Simulate submit
//     Alert.alert('Thank you!', 'Your feedback has been submitted.')
//     setCategory('')
//     setMessage('')
//     setRating(0)
//     setQuick({})
//   }

//   return (
//     <SafeAreaView style={styles.safeArea} edges={['bottom']}>
//       <ScrollView
//         style={styles.container}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>Share Your Feedback</Text>
//           <Text style={styles.headerSubtitle}>Your voice helps us improve your wellness experience.</Text>
//         </View>

//         {/* Share Feedback */}
//         <View style={styles.section}>
//           <View style={styles.card}>
//             <Text style={styles.cardTitle}>Feedback Form</Text>

//             <Text style={styles.label}>Category</Text>
//             <TouchableOpacity
//               activeOpacity={0.9}
//               onPress={() => setCategoryOpen(true)}
//               style={styles.dropdown}
//             >
//               <Text style={[styles.dropdownText, !category && styles.dropdownPlaceholder]}>
//                 {category || 'Select a category'}
//               </Text>
//               <Text style={styles.dropdownChevron}>▾</Text>
//             </TouchableOpacity>

//             <Text style={[styles.label, styles.labelSpacing]}>Your feedback</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Write your thoughts, questions, or suggestions..."
//               placeholderTextColor={Colors.textLight}
//               multiline
//               value={message}
//               onChangeText={setMessage}
//               textAlignVertical="top"
//             />

//             <Text style={[styles.label, styles.labelSpacing]}>Rating (optional)</Text>
//             <View style={styles.ratingRow}>
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <TouchableOpacity key={n} onPress={() => setRating(n)} activeOpacity={0.85}>
//                   <Text style={[styles.star, rating >= n && styles.starActive]}>★</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>

//             <TouchableOpacity
//               style={[styles.submitButton, !message.trim() && styles.submitButtonDisabled]}
//               onPress={submit}
//               activeOpacity={0.9}
//               disabled={!message.trim()}
//             >
//               <View style={styles.submitGradient}>
//                 <Text style={styles.submitText}>Submit Feedback</Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Quick Feedback */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Quick Feedback</Text>
//           <Text style={styles.sectionSubtitle}>Tap a star on any card to rate quickly.</Text>

//           <View style={styles.quickGrid}>
//             {quickQuestions.map((q, idx) => (
//               <View style={styles.quickCard} key={idx}>
//                 <Text style={styles.quickTitle}>{q}</Text>
//                 <View style={styles.quickStars}>
//                   {[1, 2, 3, 4, 5].map((n) => (
//                     <TouchableOpacity
//                       key={n}
//                       activeOpacity={0.85}
//                       onPress={() => setQuick({ ...quick, [idx]: n })}
//                     >
//                       <Text style={[styles.miniStar, (quick[idx] || 0) >= n && styles.miniStarActive]}>★</Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>

//       <Modal
//         visible={categoryOpen}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setCategoryOpen(false)}
//       >
//         <TouchableOpacity
//           activeOpacity={1}
//           onPress={() => setCategoryOpen(false)}
//           style={styles.modalBackdrop}
//         >
//           <View style={styles.modalCard}>
//             <Text style={styles.modalTitle}>Select a category</Text>
//             {categories.map((c) => (
//               <TouchableOpacity
//                 key={c}
//                 activeOpacity={0.9}
//                 onPress={() => {
//                   setCategory(c)
//                   setCategoryOpen(false)
//                 }}
//                 style={[styles.modalItem, category === c && styles.modalItemActive]}
//               >
//                 <Text style={[styles.modalItemText, category === c && styles.modalItemTextActive]}>{c}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </TouchableOpacity>
//       </Modal>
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
//   header: {
//     marginHorizontal: 16,
//     borderRadius: 22,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.06)',
//   },
//   headerTitle: {
//     color: '#0F172A',
//     fontSize: 22,
//     fontWeight: '900',
//     marginBottom: 6,
//   },
//   headerSubtitle: {
//     color: 'rgba(15,23,42,0.68)',
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   section: {
//     paddingHorizontal: 16,
//     marginTop: 14,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: '900',
//     color: '#0F172A',
//     marginBottom: 6,
//   },
//   sectionSubtitle: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: 'rgba(15,23,42,0.62)',
//     marginBottom: 10,
//   },
//   card: {
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 22,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.06)',
//     shadowColor: '#0F172A',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.06,
//     shadowRadius: 16,
//     elevation: 2,
//   },
//   cardTitle: {
//     fontSize: 16,
//     fontWeight: '900',
//     color: '#0F172A',
//     marginBottom: 10,
//   },
//   label: {
//     fontSize: 13,
//     color: 'rgba(15,23,42,0.62)',
//     fontWeight: '800',
//     marginBottom: 6,
//   },
//   dropdown: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 12,
//     paddingVertical: 12,
//     borderRadius: 16,
//     backgroundColor: 'rgba(99,102,241,0.05)',
//     borderWidth: 1,
//     borderColor: 'rgba(99,102,241,0.12)',
//   },
//   dropdownText: {
//     fontSize: 13,
//     fontWeight: '800',
//     color: '#0F172A',
//   },
//   dropdownPlaceholder: {
//     color: 'rgba(15,23,42,0.45)',
//   },
//   dropdownChevron: {
//     fontSize: 14,
//     fontWeight: '900',
//     color: 'rgba(15,23,42,0.55)',
//   },
//   input: {
//     minHeight: 130,
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 18,
//     padding: 14,
//     color: '#0F172A',
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.08)',
//   },
//   labelSpacing: { marginTop: 10 },
//   ratingRow: {
//     flexDirection: 'row',
//     marginTop: 6,
//     marginBottom: 12,
//   },
//   star: {
//     fontSize: 30,
//     color: '#CBD5E1',
//     marginRight: 8,
//   },
//   starActive: {
//     color: '#7C3AED',
//   },
//   submitButton: { borderRadius: 18, overflow: 'hidden', marginTop: 8 },
//   submitButtonDisabled: { opacity: 0.65 },
//   submitGradient: { paddingVertical: 16, alignItems: 'center' },
//   submitText: { color: Colors.white, fontWeight: '900', fontSize: 16 },

//   quickGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     rowGap: 12,
//   },
//   quickCard: {
//     width: '48%',
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 18,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.06)',
//     shadowColor: '#0F172A',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.05,
//     shadowRadius: 14,
//     elevation: 2,
//   },
//   quickTitle: {
//     fontWeight: '900',
//     color: '#0F172A',
//     marginBottom: 10,
//     fontSize: 12,
//   },
//   quickStars: { flexDirection: 'row' },
//   miniStar: {
//     fontSize: 16,
//     color: '#CBD5E1',
//     marginRight: 4,
//   },
//   miniStarActive: {
//     color: '#7C3AED',
//   },

//   modalBackdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(15,23,42,0.35)',
//     justifyContent: 'center',
//     paddingHorizontal: 18,
//   },
//   modalCard: {
//     backgroundColor: 'rgba(255,255,255,0.98)',
//     borderRadius: 22,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: 'rgba(15,23,42,0.08)',
//   },
//   modalTitle: {
//     fontSize: 14,
//     fontWeight: '900',
//     color: '#0F172A',
//     marginBottom: 12,
//   },
//   modalItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     borderRadius: 16,
//     backgroundColor: 'rgba(15,23,42,0.04)',
//     marginBottom: 10,
//   },
//   modalItemActive: {
//     backgroundColor: 'rgba(99,102,241,0.10)',
//     borderWidth: 1,
//     borderColor: 'rgba(99,102,241,0.18)',
//   },
//   modalItemText: {
//     fontSize: 13,
//     fontWeight: '800',
//     color: 'rgba(15,23,42,0.78)',
//   },
//   modalItemTextActive: {
//     color: '#4F46E5',
//   },
// })

// export default FeedbackScreen
