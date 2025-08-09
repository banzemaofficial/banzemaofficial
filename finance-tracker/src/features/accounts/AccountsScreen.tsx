import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { all } from '../../db/sqlite';

interface AccountRow {
  id: number;
  name: string;
  type: string;
  currency: string;
}

export default function AccountsScreen() {
  const [rows, setRows] = useState<AccountRow[]>([]);

  useEffect(() => {
    (async () => {
      const data = await all<AccountRow>('SELECT id, name, type, currency FROM accounts ORDER BY createdAt DESC');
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
            <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={{ color: '#6b7280' }}>{item.type}</Text>
              <Text style={{ color: '#6b7280' }}>{item.currency}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, alignItems: 'center', marginTop: 64 }}>
            <Text style={{ color: '#6b7280' }}>لا توجد حسابات بعد</Text>
          </View>
        )}
      />
    </View>
  );
}