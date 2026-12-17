
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTransactions } from '../context/TransactionsContext';

const incomeCategories = [
  'Salary',
  'Freelance',
  'Business',
  'Investment',
  'Other',
];

const expenseCategories = [
  'Food',
  'Transport',
  'Shopping',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Other',
];

export default function AddTransactionScreen() {
  const router = useRouter();
  const { addTransaction } = useTransactions();

  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');

  const categories =
    type === 'income' ? incomeCategories : expenseCategories;

  const handleTypeChange = (newType: 'income' | 'expense') => {
    setType(newType);
    setCategory(newType === 'income' ? 'Salary' : 'Food');
  };

  const handleSave = () => {
    const numericAmount = Number(amount);

    if (!title.trim()) {
      Alert.alert('Missing description', 'Please enter a description.');
      return;
    }

    if (
      !amount.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      Alert.alert(
        'Invalid amount',
        'Please enter an amount greater than zero.'
      );
      return;
    }

    addTransaction({
      id: Date.now().toString(),
      title: title.trim(),
      category,
      amount: Math.round(numericAmount * 100) / 100,
      type,
      date: new Date().toISOString(),
    });

    Alert.alert(
      'Success',
      'Your transaction has been added!',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Add Transaction</Text>

          <View style={{ width: 40 }} />
        </View>

        {/* Transaction Type */}
        <Text style={styles.label}>Transaction Type</Text>

        <View style={styles.typeContainer}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'expense' && styles.expenseSelected,
            ]}
            onPress={() => handleTypeChange('expense')}
          >
            <Ionicons
              name="arrow-up-circle-outline"
              size={20}
              color={type === 'expense' ? '#FFFFFF' : '#94A3B8'}
            />
            <Text
              style={[
                styles.typeText,
                type === 'expense' && styles.selectedText,
              ]}
            >
              Expense
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'income' && styles.incomeSelected,
            ]}
            onPress={() => handleTypeChange('income')}
          >
            <Ionicons
              name="arrow-down-circle-outline"
              size={20}
              color={type === 'income' ? '#FFFFFF' : '#94A3B8'}
            />
            <Text
              style={[
                styles.typeText,
                type === 'income' && styles.selectedText,
              ]}
            >
              Income
            </Text>
          </TouchableOpacity>
        </View>

        {/* Amount */}
        <Text style={styles.label}>Amount (MYR)</Text>

        <View style={styles.amountContainer}>
          <Text style={styles.currency}>RM</Text>

          <TextInput
            style={styles.amountInput}
            placeholder="0.00"
            placeholderTextColor="#64748B"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        {/* Description */}
        <Text style={styles.label}>Description</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. Monthly groceries"
          placeholderTextColor="#64748B"
          value={title}
          onChangeText={setTitle}
          maxLength={60}
        />

       {/* Category */}
<Text style={styles.label}>Category</Text>

<View style={styles.categoryContainer}>
  {categories.map((item) => (
    <TouchableOpacity
      key={item}
      style={[
        styles.categoryButton,
        category === item && styles.categorySelected,
      ]}
      onPress={() => setCategory(item)}
    >
      <Text
        style={[
          styles.categoryText,
          category === item && styles.categorySelectedText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  ))}
</View>

        {/* Save Button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={21}
            color="#FFFFFF"
          />
          <Text style={styles.saveButtonText}>Save Transaction</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

    categoryContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
},

categoryButton: {
  backgroundColor: '#1E293B',
  borderWidth: 1,
  borderColor: '#334155',
  borderRadius: 12,
  paddingVertical: 12,
  paddingHorizontal: 16,
},

categorySelected: {
  backgroundColor: '#166534',
  borderColor: '#22C55E',
},

categoryText: {
  color: '#CBD5E1',
  fontSize: 13,
  fontWeight: '600',
},

categorySelectedText: {
  color: '#FFFFFF',
},
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 35,
    marginTop: 35,
  },
  backButton: {
    backgroundColor: '#1E293B',
    padding: 10,
    borderRadius: 12,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  label: {
    color: '#CBD5E1',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 22,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1E293B',
    borderRadius: 13,
    padding: 16,
  },
  expenseSelected: {
    backgroundColor: '#DC2626',
  },
  incomeSelected: {
    backgroundColor: '#15803D',
  },
  typeText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  selectedText: {
    color: '#FFFFFF',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  currency: {
    color: '#4ADE80',
    fontSize: 20,
    fontWeight: 'bold',
  },
  amountInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 28,
    padding: 18,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    padding: 17,
    color: '#FFFFFF',
    fontSize: 15,
  },
  pickerContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    overflow: 'hidden',
  },
  picker: {
    color: '#FFFFFF',
    height: 55,
  },
  pickerItem: {
    backgroundColor: '#1E293B',
    color: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#16A34A',
    borderRadius: 15,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 35,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
