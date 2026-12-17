
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useTransactions } from '../../context/TransactionsContext';

export default function TransactionsScreen() {
  const { transactions, deleteTransaction } = useTransactions();
  const router = useRouter();
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const formatMoney = (amount: number) =>
    `RM ${amount.toFixed(2)}`;
  
  

const filteredTransactions = transactions.filter((item) => {
  const matchesSearch =
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase());

  const matchesFilter =
    filter === 'All' || item.type === filter.toLowerCase();

  const matchesCategory =
    categoryFilter === 'All' ||
    item.category === categoryFilter;

  return matchesSearch && matchesFilter && matchesCategory;
});


  const confirmDelete = (id: string, title: string) => {
    Alert.alert(
      'Delete Transaction',
      `Delete ${title}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Transactions</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/add-transaction')}
          >
            <Ionicons name="add" size={23} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          Your complete transaction history
        </Text>

        <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color="#94A3B8" />

            <TextInput
                style={styles.searchInput}
                placeholder="Search transactions..."
                placeholderTextColor="#64748B"
                value={search}
                onChangeText={setSearch}
            />
        </View>


<View style={styles.filterContainer}>
  {['All', 'Income', 'Expense'].map((item) => (
    <TouchableOpacity
      key={item}
      style={[
        styles.filterButton,
        filter === item && styles.activeFilter,
      ]}
      onPress={() => setFilter(item)}
    >
      <Text
        style={[
          styles.filterText,
          filter === item && styles.activeFilterText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  ))}
</View>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  style={styles.categoryScroll}
>
  {[
    'All',
    'Food',
    'Transport',
    'Shopping',
    'Utilities',
    'Entertainment',
    'Healthcare',
    'Salary',
    'Freelance',
    'Business',
    'Investment',
    'Other',
  ].map((category) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        categoryFilter === category && styles.activeCategory,
      ]}
      onPress={() => setCategoryFilter(category)}
    >
      <Text
        style={[
          styles.categoryText,
          categoryFilter === category && styles.activeCategoryText,
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView>



        {transactions.length === 0 ? (
          <Text style={styles.emptyText}>
            No transactions yet. Add your first transaction!
          </Text>
        ) : (
          filteredTransactions.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.iconBox}>
                <Ionicons
                  name={
                    item.type === 'income'
                      ? 'arrow-down-outline'
                      : 'arrow-up-outline'
                  }
                  size={22}
                  color={
                    item.type === 'income'
                      ? '#4ADE80'
                      : '#F87171'
                  }
                />
              </View>

              <View style={styles.details}>
                <Text style={styles.name}>{item.title}</Text>
                <Text style={styles.category}>
                  {item.category}
                </Text>
              </View>

              <View style={styles.right}>
                <Text
                  style={{
                    color:
                      item.type === 'income'
                        ? '#4ADE80'
                        : '#F87171',
                    fontWeight: 'bold',
                  }}
                >
                  {item.type === 'income' ? '+' : '-'}
                  {formatMoney(item.amount)}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    confirmDelete(item.id, item.title)
                  }
                >
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color="#F87171"
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({


categoryScroll: {
  marginBottom: 20,
  flexGrow: 0,
},

categoryButton: {
  backgroundColor: '#1E293B',
  paddingHorizontal: 15,
  paddingVertical: 10,
  borderRadius: 20,
  marginRight: 8,
},

activeCategory: {
  backgroundColor: '#16A34A',
},

categoryText: {
  color: '#94A3B8',
  fontSize: 12,
  fontWeight: '600',
},

activeCategoryText: {
  color: '#FFFFFF',
},

  
filterContainer: {
  flexDirection: 'row',
  gap: 10,
  marginBottom: 20,
},

filterButton: {
  flex: 1,
  paddingVertical: 11,
  borderRadius: 10,
  backgroundColor: '#1E293B',
  alignItems: 'center',
},

activeFilter: {
  backgroundColor: '#16A34A',
},

filterText: {
  color: '#94A3B8',
  fontWeight: '600',
},

activeFilterText: {
  color: '#FFFFFF',
},

  searchBox: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#1E293B',
  paddingHorizontal: 15,
  borderRadius: 12,
  marginBottom: 20,
  height: 50,
},

searchInput: {
  flex: 1,
  color: '#FFFFFF',
  marginLeft: 10,
  fontSize: 14,
},
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 22,
    paddingTop: 55,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#94A3B8',
    marginTop: 8,
    marginBottom: 25,
  },
  addButton: {
    backgroundColor: '#16A34A',
    padding: 10,
    borderRadius: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },
  iconBox: {
    backgroundColor: '#334155',
    padding: 12,
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  category: {
    color: '#94A3B8',
    marginTop: 5,
    fontSize: 12,
  },
  right: {
    alignItems: 'flex-end',
    gap: 10,
  },
  emptyText: {
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 50,
  },
});
