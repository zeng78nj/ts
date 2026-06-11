#!/usr/bin/env python3
"""ts — Unix timestamp converter"""
import sys
from datetime import datetime, timezone

def ts_to_date(ts):
    try:
        ts_val = float(ts)
        if ts_val > 1e12:  # milliseconds
            ts_val /= 1000
        dt = datetime.fromtimestamp(ts_val, tz=timezone.utc)
        local = dt.astimezone()
        return local.strftime('%Y-%m-%d %H:%M:%S %Z')
    except:
        return None

def date_to_ts(s):
    for fmt in [
        '%Y-%m-%d %H:%M:%S', '%Y-%m-%d', '%Y/%m/%d %H:%M:%S', '%Y/%m/%d',
        '%Y年%m月%d日', '%m/%d/%Y', '%d/%m/%Y'
    ]:
        try:
            dt = datetime.strptime(s.strip(), fmt)
            return int(dt.replace(tzinfo=timezone.utc).timestamp())
        except:
            pass
    return None

def main():
    args = sys.argv[1:]
    
    if not args and sys.stdin.isatty():
        # Show current time
        now = datetime.now()
        print(f"Current: {now.strftime('%Y-%m-%d %H:%M:%S %Z')}")
        print(f"Unix:    {int(now.timestamp())}")
        return
    
    input_text = args[0] if args else sys.stdin.read().strip()
    
    # Try as timestamp first
    result = ts_to_date(input_text)
    if result:
        print(result)
        return
    
    # Try as date string
    result = date_to_ts(input_text)
    if result:
        print(result)
        return
    
    print(f"Error: cannot parse '{input_text}'")
    sys.exit(1)

if __name__ == '__main__':
    main()
