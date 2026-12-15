# Bugs fixed in cart.js

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | getCartTotal | After adding 1 item, the total stays at ₹0.00. | The loop runs one time too many because it uses `i <= cart.length`. | Changed `i <= cart.length` to `i < cart.length`. | The Console showed the error "Cannot read properties of undefined (reading 'price')" at line 22, and with hints from AI I found that the loop was accessing an item outside the cart array. |
| 2 | addToCart | Adding a different product does not update the cart. It stays at 1 item and ₹120.00. | Used `=` instead of `===` when comparing product IDs. | Changed `item.id = product.id` to `item.id === product.id`. | Tested adding different products and inspected the addToCart() function to identify the incorrect comparison, with hints from AI. |
| 3 | addToCart | After clicking Add to Cart twice, the quantity stays at 1 and total stays at ₹120. | The code uses `existing.qty + 1` without assigning the result. | Changed `existing.qty + 1` to `existing.qty += 1`. | Tested adding the same product twice and checked `cart[0].qty` in the Console, with a hint from AI. |