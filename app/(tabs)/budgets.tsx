import React, { useEffect, useState } from 'react';
import { Animated, FlatList, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { BudgetStorage, Budget } from '@/services/storage';

const BudgetsScreen = () => {
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  const fetchBudgets = async () => {
    try {
      const data = await BudgetStorage.getAll();
      setBudgets(data);
      if (data.length === 0) setMessage('No budgets available');
      else setMessage(null);
    } catch (error) {
      console.error(error);
      alert('An error occurred while fetching budgets');
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleAddBudget = async () => {
    if (!category.trim() || !amount.trim()) {
      alert('Please fill in all fields');
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) {
      alert('Please enter a valid amount');
      return;
    }
    try {
      const newBudget = await BudgetStorage.add(category.trim(), parsedAmount);
      setBudgets((prev) => [...prev, newBudget]);
      setCategory('');
      setAmount('');
      setMessage('Budget added successfully');
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error(error);
      alert('An error occurred');
    }
  };

  const getTopBudgets = (list: Budget[]) =>
    [...list].sort((a, b) => b.amount - a.amount).slice(0, 5);

  const renderItem = ({ item }: { item: Budget }) => (
    <View style={styles.budgetItem}>
      <Text style={styles.budgetText}>
        {item.category}: ${item.amount.toFixed(2)}
      </Text>
    </View>
  );

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.title}>Add Budget</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Category"
          value={category}
          onChangeText={setCategory}
        />
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleAddBudget}>
        <Text style={styles.buttonText}>Add Budget</Text>
      </TouchableOpacity>
      {message && <Text style={styles.message}>{message}</Text>}
      <Text style={styles.recentTitle}>Your Top 5 Budgets by Amount</Text>
      <FlatList
        data={getTopBudgets(budgets)}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        style={styles.budgetList}
        ListEmptyComponent={<Text style={styles.message}>No budgets available</Text>}
        contentContainerStyle={styles.listContainer}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  inputContainer: {
    borderBottomWidth: 1, borderBottomColor: '#ddd', marginBottom: 20,
  },
  input: { flex: 1, height: 40, fontSize: 16 },
  button: {
    backgroundColor: '#007bff', padding: 15, borderRadius: 5,
    alignItems: 'center', marginBottom: 20,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  budgetList: { flexGrow: 1 },
  listContainer: { paddingBottom: 20 },
  budgetItem: {
    backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 5, elevation: 3,
  },
  budgetText: { fontSize: 16, color: '#333' },
  message: { fontSize: 16, color: '#ff0000', textAlign: 'center', marginVertical: 20 },
  recentTitle: { fontSize: 20, fontWeight: '700', marginBottom: 20, color: '#333' },
});

export default BudgetsScreen;
