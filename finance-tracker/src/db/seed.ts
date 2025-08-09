import { all, run, get } from './sqlite';

export async function seedIfEmpty(): Promise<void> {
  const [{ count: accountsCount }] = await all<{ count: number }>(
    'SELECT COUNT(1) as count FROM accounts'
  );
  if (accountsCount === 0) {
    const now = Date.now();
    await run(
      'INSERT INTO accounts (id, name, type, currency, createdAt) VALUES (?,?,?,?,?)',
      [1, 'محفظة نقدية', 'cash', 'SAR', now]
    );
    await run(
      'INSERT INTO accounts (id, name, type, currency, createdAt) VALUES (?,?,?,?,?)',
      [2, 'وسيط - بروكريج', 'brokerage', 'USD', now]
    );

    await run(
      'INSERT INTO transactions (id, accountId, date, amount, category, description, type, tag, createdAt) VALUES (?,?,?,?,?,?,?,?,?)',
      [1, 1, now - 86400000, -120.5, 'مطاعم', 'غداء عمل', 'expense', 'خارجي', now]
    );
    await run(
      'INSERT INTO transactions (id, accountId, date, amount, category, description, type, tag, createdAt) VALUES (?,?,?,?,?,?,?,?,?)',
      [2, 1, now - 3 * 86400000, 15000, 'راتب', 'راتب شهر', 'income', 'وظيفة', now]
    );

    await run(
      'INSERT INTO securities (id, symbol, name, type, currency) VALUES (?,?,?,?,?)',
      [1, 'AAPL', 'Apple Inc.', 'stock', 'USD']
    );
    await run(
      'INSERT INTO orders (id, securityId, accountId, date, quantity, price, fee) VALUES (?,?,?,?,?,?,?)',
      [1, 1, 2, now - 5 * 86400000, 10, 190, 1.5]
    );
  }
}