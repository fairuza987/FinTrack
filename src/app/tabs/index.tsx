
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTransactions } from '../../context/TransactionsContext';

export default function DashboardScreen() {
  const router = useRouter();
  const { transactions, deleteTransaction } = useTransactions();

  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expenses;

  const formatMoney = (amount: number) =>
    `RM ${amount.toLocaleString('en-MY', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.appName}>FinTrack</Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/add-transaction')}
          >
            <Ionicons name="add" size={25} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>

          <Text style={styles.balanceAmount}>
            {formatMoney(balance)}
          </Text>

          <View style={styles.balanceFooter}>
            <View style={styles.balanceIcon}>
              <Ionicons
                name="wallet-outline"
                size={20}
                color="#4ADE80"
              />
            </View>
            <Text style={styles.balanceFooterText}>
              Your financial overview
            </Text>
          </View>
        </View>

        {/* Income and Expenses */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconIncome}>
              <Ionicons
                name="arrow-down-outline"
                size={20}
                color="#4ADE80"
              />
            </View>

            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={styles.incomeAmount}>
              {formatMoney(income)}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryIconExpense}>
              <Ionicons
                name="arrow-up-outline"
                size={20}
                color="#F87171"
              />
            </View>

            <Text style={styles.summaryLabel}>Expenses</Text>
            <Text style={styles.expenseAmount}>
              {formatMoney(expenses)}
            </Text>
          </View>
        </View>

        {/* Statistics Button */}
<TouchableOpacity
  style={styles.statisticsButton}
  onPress={() => router.push('/statistics')}
>
  <Ionicons
    name="stats-chart-outline"
    size={20}
    color="#4ADE80"
  />

  <Text style={styles.statisticsButtonText}>
    View Financial Statistics
  </Text>

  <Ionicons
    name="chevron-forward"
    size={20}
    color="#94A3B8"
  />
</TouchableOpacity>


<TouchableOpacity
  style={styles.statisticsButton}
  onPress={() => router.push('/budget')}
>
  <Ionicons
    name="wallet-outline"
    size={20}
    color="#4ADE80"
  />

  <Text style={styles.statisticsButtonText}>
    Manage Monthly Budget
  </Text>

  <Ionicons
    name="chevron-forward"
    size={20}
    color="#94A3B8"
  />
</TouchableOpacity>


        {/* Recent Transactions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Recent Transactions
          </Text>
          <Text style={styles.transactionCount}>
            {transactions.length} total
          </Text>
        </View>

        {transactions.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="receipt-outline"
              size={42}
              color="#64748B"
            />
            <Text style={styles.emptyTitle}>
              No transactions yet
            </Text>
            <Text style={styles.emptyText}>
              Add your first transaction to get started.
            </Text>
          </View>
        ) : (
          transactions.map((item) => (
            <View key={item.id} style={styles.transactionCard}>
              <View
                style={[
                  styles.transactionIcon,
                  item.type === 'income'
                    ? styles.incomeBackground
                    : styles.expenseBackground,
                ]}
              >
                <Ionicons
                  name={
                    item.type === 'income'
                      ? 'arrow-down-outline'
                      : 'arrow-up-outline'
                  }
                  size={21}
                  color={item.type === 'income' ? '#4ADE80' : '#F87171'}
                />
              </View>

              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>{item.title}</Text>
                <Text style={styles.transactionCategory}>{item.category}</Text>
              </View>

              <View style={styles.transactionRight}>
                <Text
                  style={[
                    styles.transactionAmount,
                    item.type === 'income'
                      ? styles.incomeAmount
                      : styles.expenseAmount,
                  ]}
                >
                  {item.type === 'income' ? '+' : '-'}
                  {formatMoney(item.amount)}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    Alert.alert(
                      'Delete Transaction',
                      `Are you sure you want to delete ${item.title}?`,
                      [
                        { text: 'Cancel', style: 'cancel' },
                        {
                          text: 'Delete',
                          style: 'destructive',
                          onPress: () => deleteTransaction(item.id),
                        },
                      ]
                    )
                  }
                  style={styles.deleteButton}
                >
                  <Ionicons name="trash-outline" size={17} color="#F87171" />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {/* Bottom spacing */}
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({

  statisticsButton: {
  backgroundColor: '#1E293B',
  padding: 17,
  borderRadius: 14,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
  marginBottom: 28,
},

statisticsButtonText: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: '600',
  flex: 1,
},

  transactionRight: {
  alignItems: 'flex-end',
  justifyContent: 'center',
  gap: 8,
},

deleteButton: {
  padding: 5,
},

  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  scrollContent: {
    padding: 22,
    paddingTop: 55,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },

  greeting: {
    color: '#94A3B8',
    fontSize: 14,
  },

  appName: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 4,
  },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16A34A',
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 12,
    gap: 5,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  balanceCard: {
    backgroundColor: '#1E293B',
    padding: 23,
    borderRadius: 20,
    marginBottom: 18,
  },

  balanceLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },

  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: 'bold',
    marginTop: 12,
  },

  balanceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 9,
  },

  balanceIcon: {
    backgroundColor: '#14532D',
    padding: 8,
    borderRadius: 10,
  },

  balanceFooterText: {
    color: '#94A3B8',
    fontSize: 13,
  },

  summaryContainer: {
    flexDirection: 'row',
    gap: 13,
    marginBottom: 30,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 17,
  },

  summaryIconIncome: {
    backgroundColor: '#14532D',
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  summaryIconExpense: {
    backgroundColor: '#7F1D1D',
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  summaryLabel: {
    color: '#94A3B8',
    fontSize: 13,
  },

  incomeAmount: {
    color: '#4ADE80',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 7,
  },

  expenseAmount: {
    color: '#F87171',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 7,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  transactionCount: {
    color: '#64748B',
    fontSize: 12,
  },

  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 15,
    marginBottom: 11,
  },

  transactionIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  incomeBackground: {
    backgroundColor: '#14532D',
  },

  expenseBackground: {
    backgroundColor: '#7F1D1D',
  },

  transactionDetails: {
    flex: 1,
    marginLeft: 12,
  },

  transactionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  transactionCategory: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5,
  },

  transactionAmount: {
    fontSize: 13,
    fontWeight: 'bold',
  },

  emptyState: {
    backgroundColor: '#1E293B',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },

  emptyText: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 7,
  },
});
