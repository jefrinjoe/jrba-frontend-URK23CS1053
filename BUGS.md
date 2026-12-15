# Bugs fixed in cart.js

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | getCartTotal | Total shows "₹NaN" | price was stored as text | Converted it with Number() | Console showed NaN when I logged the total |