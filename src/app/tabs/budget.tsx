
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { useTransactions } from '../../context/TransactionsContext';

const budgetCategories = [
  'Food',
  'Transport',
  'Shopping',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Other',
];

export default function BudgetScreen() {
  const router = useRouter();
  const { transactions } = useTransactions();

  const [budgets, setBudgets] = useState<Record<string, string>>({
    Food: '500',
    Transport: '200',
    Shopping: '300',
    Utilities: '250',
    Entertainment: '150',
    Healthcare: '200',
    Other: '200',
  });

  const formatMoney = (amount: number) =>
    `RM ${amount.toLocaleString('en-MY', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const categorySpending = transactions
    .filter((item) => item.type === 'expense')
    .reduce((result: Record<string, number>, item) => {
      result[item.category] =
        (result[item.category] || 0) + item.amount;
      return result;
    }, {});

  const totalBudget = Object.values(budgets).reduce(
    (total, value) => total + (Number(value) || 0),
    0
  );

  const totalSpent = Object.values(categorySpending).reduce(
    (total, value) => total + value,
    0
  );

  const remaining = totalBudget - totalSpent;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View
            style={styles.backButton}
            onTouchEnd={() => router.back()}
          >
            <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
          </View>

          <Text style={styles.headerTitle}>Monthly Budget</Text>

          <View style={{ width: 42 }} />
        </View>

        <Text style={styles.subtitle}>
          Plan your spending and stay within your limits.
        </Text>

        {/* Budget Overview */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewLabel}>Total Monthly Budget</Text>
          <Text style={styles.overviewAmount}>
            {formatMoney(totalBudget)}
          </Text>

          <View style={styles.overviewDivider} />

          <View style={styles.overviewRow}>
            <View>
              <Text style={styles.smallLabel}>Total Spent</Text>
              <Text style={styles.spentAmount}>
                {formatMoney(totalSpent)}
              </Text>
            </View>

            <View>
              <Text style={styles.smallLabel}>Remaining</Text>
              <Text
                style={[
                  styles.remainingAmount,
                  remaining < 0 && styles.overBudget,
                ]}
              >
                {formatMoney(remaining)}
              </Text>
            </View>
          </View>
        </View>

        {/* Category Budgets */}
        <Text style={styles.sectionTitle}>
          Category Budgets
        </Text>

        <Text style={styles.helperText}>
          Enter your monthly spending limit for each category.
        </Text>

        {budgetCategories.map((category) => {
          const spent = categorySpending[category] || 0;
          const limit = Number(budgets[category]) || 0;
          const percentage =
            limit > 0 ? (spent / limit) * 100 : 0;
          const progress = Math.min(percentage, 100);
          const exceeded = limit > 0 && spent > limit;

          return (
            <View key={category} style={styles.categoryCard}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryName}>
                  {category}
                </Text>

                <Text
                  style={[
                    styles.spentText,
                    exceeded && styles.overBudget,
                  ]}
                >
                  {formatMoney(spent)}
                </Text>
              </View>

              <View style={styles.inputRow}>
                <Text style={styles.limitLabel}>Monthly limit (RM)</Text>

                <TextInput
                  style={styles.limitInput}
                  value={budgets[category]}
                  onChangeText={(value) =>
                    setBudgets((previous) => ({
                      ...previous,
                      [category]: value.replace(/[^0-9.]/g, ''),
                    }))
                  }
                  keyboardType="decimal-pad"
                  placeholder="0"
                  placeholderTextColor="#64748B"
                />
              </View>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${progress}%`,
                      backgroundColor: exceeded
                        ? '#EF4444'
                        : '#16A34A',
                    },
                  ]}
                />
              </View>

              <Text
                style={[
                  styles.percentageText,
                  exceeded && styles.overBudget,
                ]}
              >
                {limit <= 0
                  ? 'Set a budget to track spending'
                  : exceeded
                    ? `${percentage.toFixed(1)}% used — Budget exceeded`
                    : `${percentage.toFixed(1)}% of budget used`}
              </Text>
            </View>
          );
        })}

        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color="#4ADE80"
          />
          <Text style={styles.noteText}>
            Your spending progress updates automatically when you add
            or delete transactions.
          </Text>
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
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 18,
    marginBottom: 24,
  },
  overviewCard: {
    backgroundColor: '#1E293B',
    padding: 22,
    borderRadius: 19,
  },
  overviewLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  overviewAmount: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 10,
  },
  overviewDivider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 20,
  },
  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallLabel: {
    color: '#94A3B8',
    fontSize: 12,
  },
  spentAmount: {
    color: '#F87171',
    fontWeight: 'bold',
    marginTop: 7,
  },
  remainingAmount: {
    color: '#4ADE80',
    fontWeight: 'bold',
    marginTop: 7,
  },
  overBudget: {
    color: '#F87171',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 30,
  },
  helperText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  categoryName: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  spentText: {
    color: '#F87171',
    fontSize: 13,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  limitLabel: {
    color: '#94A3B8',
    fontSize: 12,
  },
  limitInput: {
    backgroundColor: '#0F172A',
    borderRadius: 9,
    color: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    width: 105,
    textAlign: 'right',
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: 10,
  },
  percentageText: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 9,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
  },
  noteText: {
    color: '#94A3B8',
    fontSize: 12,
    flex: 1,
    lineHeight: 19,
  },
});
