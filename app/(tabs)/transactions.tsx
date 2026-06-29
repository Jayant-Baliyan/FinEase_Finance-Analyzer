import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, TextInput, View, Modal,
  FlatList, TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';
import { TransactionStorage, Transaction } from '@/services/storage';

const TransactionsScreen = () => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Transaction | null>(null);
  const navigation = useNavigation();

  const fetchTransactions = async () => {
    try {
      const data = await TransactionStorage.getAll();
      const sortedByAmount = [...data].sort((a, b) => b.amount - a.amount);
      setTransactions(sortedByAmount.slice(0, 5));
      const sortedByDate = [...data].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setRecentTransactions(sortedByDate.slice(0, 5));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAddTransaction = async () => {
    if (!description.trim() || !amount.trim()) {
      return;
    }
    const parsedAmount = parseFloat(amount.replace(',', '.'));
    if (isNaN(parsedAmount)) return;
    try {
      await TransactionStorage.add(description.trim(), parsedAmount);
      setDescription('');
      setAmount('');
      await fetchTransactions();
      setModalVisible(true);
    } catch (error) {
      console.error(error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    await TransactionStorage.delete(confirmDelete._id);
    setConfirmDelete(null);
    await fetchTransactions();
  };

  const formatDateTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return (
      date.toLocaleDateString() +
      ' ' +
      date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    );
  };

  const renderItem = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionDescription}>{item.description}</Text>
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionAmount}>${item.amount.toFixed(2)}</Text>
          <Text style={styles.transactionDate}>{formatDateTime(item.date)}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => setConfirmDelete(item)}
        activeOpacity={0.7}
      >
        <FontAwesome name="trash" size={16} color="#fff" pointerEvents="none" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Transaction</Text>
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAddTransaction}>
        <Text style={styles.addButtonText}>Add Transaction</Text>
      </TouchableOpacity>

      <Text style={styles.recentTitle}>Top 5 Transactions by Amount</Text>
      <FlatList
        data={transactions}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        style={styles.transactionList}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>No transactions yet</Text>
        }
        contentContainerStyle={styles.listContentContainer}
      />

      {/* Delete confirmation modal */}
      <Modal
        transparent={true}
        visible={!!confirmDelete}
        onRequestClose={() => setConfirmDelete(null)}
        animationType="fade"
      >
        <View style={styles.modalContainer}>
          <View style={styles.confirmBox}>
            <Text style={styles.confirmTitle}>Delete Transaction?</Text>
            <Text style={styles.confirmMessage}>
              "{confirmDelete?.description}" will be permanently removed.
            </Text>
            <View style={styles.confirmButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setConfirmDelete(null)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmDeleteButton}
                onPress={handleConfirmDelete}
              >
                <Text style={styles.confirmDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Recent transactions modal */}
      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Recent Transactions</Text>
            <FlatList
              data={recentTransactions}
              renderItem={renderItem}
              keyExtractor={(item) => item._id}
              contentContainerStyle={styles.modalListContentContainer}
            />
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate('Explore' as never);
              }}
            >
              <Text style={styles.buttonText}>View More Details</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Later</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 10, color: '#333' },
  input: {
    height: 45, borderColor: '#ddd', borderWidth: 1, marginBottom: 15,
    paddingHorizontal: 15, borderRadius: 8, backgroundColor: '#fff', fontSize: 16,
  },
  addButton: {
    backgroundColor: '#1E90FF', paddingVertical: 12, borderRadius: 8,
    alignItems: 'center', marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 6, elevation: 5,
  },
  addButtonText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
  recentTitle: { fontSize: 20, fontWeight: '700', marginBottom: 20, color: '#333' },
  transactionList: {
    backgroundColor: '#FFF', borderRadius: 10, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 6, elevation: 5,
  },
  transactionItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  transactionInfo: { flex: 1, marginRight: 12 },
  transactionDescription: { fontSize: 16, color: '#333', marginBottom: 4 },
  transactionDetails: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  transactionAmount: { fontSize: 15, color: '#1E90FF', fontWeight: '600' },
  transactionDate: { fontSize: 13, color: '#888' },
  deleteButton: {
    backgroundColor: '#FF4D4D', borderRadius: 8,
    width: 36, height: 36, justifyContent: 'center', alignItems: 'center',
  },
  // Confirm delete modal
  confirmBox: {
    width: '80%', backgroundColor: '#fff', borderRadius: 14,
    padding: 24, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25, shadowRadius: 8, elevation: 8,
  },
  confirmTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 10 },
  confirmMessage: { fontSize: 15, color: '#555', textAlign: 'center', marginBottom: 24 },
  confirmButtons: { flexDirection: 'row', gap: 12 },
  cancelButton: {
    flex: 1, paddingVertical: 11, borderRadius: 8,
    borderWidth: 1, borderColor: '#ddd', alignItems: 'center',
  },
  cancelButtonText: { fontSize: 15, color: '#555', fontWeight: '600' },
  confirmDeleteButton: {
    flex: 1, paddingVertical: 11, borderRadius: 8,
    backgroundColor: '#FF4D4D', alignItems: 'center',
  },
  confirmDeleteText: { fontSize: 15, color: '#fff', fontWeight: '600' },
  // Recent transactions modal
  modalContainer: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalContent: {
    width: '90%', padding: 25, backgroundColor: '#fff', borderRadius: 12,
    alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  modalTitle: { fontSize: 22, fontWeight: '700', marginBottom: 20, color: '#333' },
  button: {
    backgroundColor: '#1E90FF', paddingVertical: 12, paddingHorizontal: 20,
    borderRadius: 8, marginTop: 12, width: '100%', alignItems: 'center',
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  emptyMessage: { fontSize: 16, color: '#888', textAlign: 'center', marginVertical: 20 },
  listContentContainer: { paddingBottom: 20 },
  modalListContentContainer: { paddingBottom: 20 },
});

export default TransactionsScreen;
