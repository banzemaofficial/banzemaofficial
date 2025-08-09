import { useEffect, useState } from 'react';
import { FlatList, Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import { all } from '../../db/sqlite';

interface Row {
  id: number;
  date: number;
  amount: number;
  category: string;
  description?: string;
}

export default function ExpensesScreen() {
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    (async () => {
      const data = await all<Row>(
        'SELECT id, date, amount, category, description FROM transactions WHERE type = ? ORDER BY date DESC LIMIT 50',
        ['expense']
      );
      setRows(data);
    })();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={rows}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: '#e5e7eb',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.category}</Text>
            {item.description ? (
              <Text style={{ color: '#6b7280', marginTop: 2 }}>{item.description}</Text>
            ) : null}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={{ color: '#6b7280' }}>{dayjs(item.date).format('YYYY-MM-DD')}</Text>
              <Text style={{ color: '#b91c1c', fontWeight: '700' }}>{item.amount.toFixed(2)}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, alignItems: 'center', marginTop: 64 }}>
            <Text style={{ color: '#6b7280' }}>لا توجد مصروفات بعد</Text>
          </View>
        )}
      />

      <Pressable
        accessibilityRole="button"
        onPress={() => {}}
        style={{
          position: 'absolute',
          right: 20,
          bottom: 24,
          backgroundColor: '#0f766e',
          height: 56,
          width: 56,
          borderRadius: 28,
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 3,
        }}
      >
        <Ionicons name="add" color="#fff" size={28} />
      </Pressable>
    </View>
  );
}