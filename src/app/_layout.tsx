
import { Stack } from 'expo-router';
import { TransactionsProvider } from '../context/TransactionsContext';

export default function RootLayout() {
  return (
    <TransactionsProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="add-transaction" />
      </Stack>
    </TransactionsProvider>
  );
}
