
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTransactions } from '../../context/TransactionsContext';

export default function StatisticsScreen() {
  const router = useRouter();
  const { transactions } = useTransactions();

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

  // Calculate spending by category
  const categoryTotals = transactions
    .filter((item) => item.type === 'expense')
    .reduce((result: Record<string, number>, item) => {
      result[item.category] =
        (result[item.category] || 0) + item.amount;

      return result;
    }, {});

  const categoryData = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage:
        expenses > 0 ? (amount / expenses) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Statistics</Text>

          <View style={{ width: 42 }} />
        </View>

        <Text style={styles.subtitle}>
          Understand your financial activity
        </Text>

        {/* Balance */}
        <View style={styles.balanceCard}>
          <Text style={styles.cardLabel}>Net Balance</Text>
          <Text style={styles.balanceAmount}>
            {formatMoney(balance)}
          </Text>
          <Text style={styles.cardDescription}>
            Income minus expenses
          </Text>
        </View>

        {/* Income and Expenses */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Ionicons
              name="trending-up-outline"
              size={23}
              color="#4ADE80"
            />
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={styles.incomeAmount}>
              {formatMoney(income)}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Ionicons
              name="trending-down-outline"
              size={23}
              color="#F87171"
            />
            <Text style={styles.summaryLabel}>Expenses</Text>
            <Text style={styles.expenseAmount}>
              {formatMoney(expenses)}
            </Text>
          </View>
        </View>

        {/* Expense Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Spending by Category
          </Text>

          {categoryData.length === 0 ? (
            <Text style={styles.emptyText}>
              No expenses available yet. Add an expense to see
              your spending breakdown.
            </Text>
          ) : (
            categoryData.map((item) => (
              <View key={item.category} style={styles.categoryCard}>
                <View style={styles.categoryHeader}>
                  <Text style={styles.categoryName}>
                    {item.category}
                  </Text>
                  <Text style={styles.categoryAmount}>
                    {formatMoney(item.amount)}
                  </Text>
                </View>

                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${item.percentage}%` },
                    ]}
                  />
                </View>

                <Text style={styles.percentageText}>
                  {item.percentage.toFixed(1)}% of expenses
                </Text>
              </View>
            ))
          )}
        </View>

        {/* Spending insight */}
        <View style={styles.insightCard}>
          <Ionicons
            name="bulb-outline"
            size={23}
            color="#FACC15"
          />

          <View style={styles.insightContent}>
            <Text style={styles.insightTitle}>
              Spending Insight
            </Text>

            <Text style={styles.insightText}>
              {categoryData.length > 0
                ? `${categoryData[0].category} is your highest spending category. It accounts for ${categoryData[0].percentage.toFixed(1)}% of your recorded expenses.`
                : 'Start recording expenses to discover your spending habits.'}
            </Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    backgroundColor: '#1E293B',
    padding: 10,
    borderRadius: 12,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 18,
    marginBottom: 24,
  },
  balanceCard: {
    backgroundColor: '#1E293B',
    borderRadius: 19,
    padding: 23,
  },
  cardLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 12,
  },
  cardDescription: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 13,
    marginTop: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 17,
  },
  summaryLabel: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 12,
  },
  incomeAmount: {
    color: '#4ADE80',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 7,
  },
  expenseAmount: {
    color: '#F87171',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 7,
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  categoryCard: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryName: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  categoryAmount: {
    color: '#F87171',
    fontWeight: 'bold',
  },
  barBackground: {
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 10,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    backgroundColor: '#16A34A',
    borderRadius: 10,
  },
  percentageText: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 9,
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
  },
  insightCard: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 15,
    marginTop: 25,
    gap: 12,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  insightText: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
  },
});
