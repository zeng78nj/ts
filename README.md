# ts — Unix Timestamp Converter

Convert between Unix timestamps and human-readable dates. No more `date -d @...`.

## Usage

```bash
# Current timestamp
ts

# Timestamp to date
ts 1718100000

# Date to timestamp
ts "2026-06-11"
ts "2026-06-11 15:30:00"

# From pipe
echo 1718100000 | ts
```

## Features
- Bidirectional conversion (timestamp ↔ date)
- Auto-detect input format
- Supports ISO 8601, Chinese date formats
- Millisecond timestamp support
- Timezone-aware
