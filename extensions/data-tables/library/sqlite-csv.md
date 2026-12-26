# SQL on a CSV file with SQLite

```
sqlite3 :memory: -cmd ".mode csv" -cmd ".import sales.csv sales" -cmd ".mode box" \
  "SELECT region, COUNT(*) AS n, ROUND(SUM(amount), 2) AS total FROM sales GROUP BY region ORDER BY total DESC;"
```

Imported columns are text. Turn them into numbers in the query: `CAST(REPLACE(amount, ',', '') AS REAL)`.

Useful questions:

- Duplicates: `SELECT id, COUNT(*) FROM t GROUP BY id HAVING COUNT(*) > 1;`
- Empty: `SELECT SUM(TRIM(name) = '') FROM t;`
- By month, from dates like 2026-03-14: `GROUP BY SUBSTR(date, 1, 7)`
- A running total: `SUM(amount) OVER (ORDER BY date)`

Write a result to a file: `.mode csv`, `.headers on`, `.once result.csv`, then the query.
