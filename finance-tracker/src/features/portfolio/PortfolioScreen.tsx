import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { all } from '../../db/sqlite';

interface HoldingRow {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  cost: number;
}

export default function PortfolioScreen() {
  const [rows, setRows] = useState<HoldingRow[]>([]);

  useEffect(() => {
    (async () => {
      const data = await all<HoldingRow>(
        `SELECT s.symbol as symbol, s.name as name,
                SUM(o.quantity) as quantity,
                CASE WHEN SUM(o.quantity) = 0 THEN 0 ELSE SUM(o.quantity * o.price) / SUM(o.quantity) END as avgPrice,
                SUM(o.quantity * o.price + o.fee) as cost
         FROM orders o
         JOIN securities s ON s.id = o.securityId
         GROUP BY s.symbol, s.name
         HAVING ABS(SUM(o.quantity)) > 0.0001
         ORDER BY s.symbol`
      );
      setRows(data);
    })();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={rows}
        keyExtractor={(item) => item.symbol}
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
            <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.symbol} • {item.name}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={{ color: '#6b7280' }}>الكمية: {item.quantity.toFixed(4)}</Text>
              <Text style={{ color: '#0f766e', fontWeight: '700' }}>متوسط السعر: {item.avgPrice.toFixed(2)}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, alignItems: 'center', marginTop: 64 }}>
            <Text style={{ color: '#6b7280' }}>لا توجد مراكز حالياً</Text>
          </View>
        )}
      />
    </View>
  );
}