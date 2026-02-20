import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Modal, Animated, PanResponder } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

type Item = {
  id: string;
  text: string;
  isCustom?: boolean;
};

const SetupSprintModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
  const [customItem, setCustomItem] = useState('');
  const [items, setItems] = useState<Item[]>([
    { id: '1', text: 'Table clean' },
    { id: '2', text: 'Materials ready' },
    { id: '3', text: 'Phone away' },
    { id: '4', text: 'Quiet space' },
    { id: '5', text: 'Water ready' },
  ]);
  const [readyItems, setReadyItems] = useState<Item[]>([]);
  const [minutes, setMinutes] = useState('25');
  const [draggedItem, setDraggedItem] = useState<Item | null>(null);
  const [dragPosition] = useState(new Animated.ValueXY());

  const addCustomItem = () => {
    if (customItem.trim()) {
      const newItem = {
        id: Date.now().toString(),
        text: customItem.trim(),
        isCustom: true
      };
      setItems([...items, newItem]);
      setCustomItem('');
    }
  };

  const removeItem = (id: string, fromReadyBox = false) => {
    if (fromReadyBox) {
      setReadyItems(readyItems.filter(item => item.id !== id));
    } else {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: (_, gestureState) => {
      dragPosition.setOffset({
        x: 0,
        y: 0
      });
      dragPosition.setValue({ x: gestureState.x0, y: gestureState.y0 });
    },
    onPanResponderMove: Animated.event(
      [null, { dx: dragPosition.x, dy: dragPosition.y }],
      { useNativeDriver: false }
    ),
    onPanResponderRelease: (_, gestureState) => {
      dragPosition.flattenOffset();
      // Check if item was dropped in the ready box
      if (gestureState.moveY > 300 && gestureState.moveY < 450) {
        if (draggedItem && !readyItems.some(item => item.id === draggedItem.id)) {
          setReadyItems([...readyItems, { ...draggedItem }]);
          // Remove from items if not a default item
          if (draggedItem.isCustom) {
            setItems(items.filter(item => item.id !== draggedItem.id));
          }
        }
      }
      setDraggedItem(null);
    },
  });

  const startSprint = () => {
    // Handle start sprint logic here
    console.log('Starting sprint with items:', readyItems);
    onClose();
  };

  const resetSprint = () => {
    // Move all ready items back to items list if they're custom
    const customReadyItems = readyItems.filter(item => item.isCustom);
    setItems([...items, ...customReadyItems]);
    setReadyItems([]);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Setup Sprint</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsText}>
              Drag each item into the Ready Box
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Items</Text>
            <View style={styles.itemsContainer}>
              {items.map((item) => (
                <Animated.View
                  key={item.id}
                  style={[styles.item, { transform: [{ translateX: dragPosition.x }, { translateY: dragPosition.y }] }]}
                  {...panResponder.panHandlers}
                  onStartShouldSetResponder={() => {
                    setDraggedItem(item);
                    return true;
                  }}
                >
                  <Text style={styles.itemText}>{item.text}</Text>
                  <TouchableOpacity onPress={() => removeItem(item.id)}>
                    <Icon name="close" size={16} color="#666" />
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
            <View style={styles.addItemContainer}>
              <TextInput
                style={styles.input}
                value={customItem}
                onChangeText={setCustomItem}
                placeholder="Add custom item"
                placeholderTextColor="#999"
              />
              <TouchableOpacity style={styles.addButton} onPress={addCustomItem}>
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ready Box ({readyItems.length}/5)</Text>
            <View style={styles.readyBox}>
              {readyItems.map((item) => (
                <View key={item.id} style={styles.readyItem}>
                  <Text style={styles.readyItemText}>{item.text}</Text>
                  <TouchableOpacity onPress={() => removeItem(item.id, true)}>
                    <Icon name="close" size={16} color="#666" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.timerContainer}>
            <View style={styles.timerCircle}>
              <Text style={styles.timerText}>{minutes}:00</Text>
              <Text style={styles.timerLabel}>READY TO START</Text>
            </View>
            <View style={styles.minutesInputContainer}>
              <Text style={styles.minutesLabel}>Minutes:</Text>
              <TextInput
                style={styles.minutesInput}
                value={minutes}
                onChangeText={setMinutes}
                keyboardType="numeric"
                maxLength={2}
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, styles.resetButton]} 
              onPress={resetSprint}
            >
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.button, styles.startButton, readyItems.length === 0 && styles.disabledButton]} 
              onPress={startSprint}
              disabled={readyItems.length === 0}
            >
              <Text style={styles.startButtonText}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    padding: 20,
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  closeButton: {
    padding: 8,
  },
  instructionsContainer: {
    backgroundColor: '#f0f7ff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  instructionsText: {
    color: Colors.primary,
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  itemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  itemText: {
    marginRight: 6,
    color: Colors.text,
  },
  addItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 12,
    marginRight: 8,
    color: Colors.text,
  },
  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 12,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  readyBox: {
    minHeight: 100,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  readyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  readyItemText: {
    marginRight: 6,
    color: Colors.primary,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  timerCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  timerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
  },
  timerLabel: {
    fontSize: 12,
    color: Colors.primary,
    marginTop: 4,
  },
  minutesInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  minutesLabel: {
    marginRight: 8,
    color: Colors.text,
  },
  minutesInput: {
    width: 50,
    borderBottomWidth: 1,
    borderColor: Colors.primary,
    padding: 4,
    textAlign: 'center',
    color: Colors.text,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    backgroundColor: '#f5f5f5',
    marginRight: 12,
  },
  startButton: {
    backgroundColor: Colors.primary,
  },
  disabledButton: {
    opacity: 0.5,
  },
  resetButtonText: {
    color: Colors.text,
    fontWeight: '600',
  },
  startButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default SetupSprintModal;
