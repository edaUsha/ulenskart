# Lenskart Clone — React + Vite prototype

A frontend-only, Lenskart-inspired eyewear shop, refactored from a single-file HTML demo into a modular React app.
No backend: product data lives in `src/data`, and cart, wishlist, coupon and the simulated login session are saved in `localStorage`.

<img width="864" height="1152" alt="Gemini_Generated_Image_e9e2dcb28be3373f" src="https://github.com/user-attachments/assets/f47bd4da-065b-4ca8-8c33-8101adfef14a" />

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Requires Node 18+.

## Stack
React 18, Vite, JavaScript, Tailwind CSS 3, React Router DOM 6, Lucide React, Context API, localStorage.

## Routes
| Path | Page |
|---|---|
| `/` | Home |
| `/products` | Catalogue (`?category=`, `?gender=`, `?shape=` presets) |
| `/product/:id` | Product details |
| `/lens-selection` | Lens customisation (3 steps) |
| `/cart` | Cart & bill |
| `/checkout` | Address → payment → order success |
| `*` | Not found |

Auth, wishlist and stores open as modals.

## Structure
See `src/`: `components/{layout,home,products,product-details,cart,checkout,modals}`, `pages`, `context` (App, Cart, Wishlist, Auth), `data` (products, categories, filters, lensPackages), `utils` (priceCalculator, productFilters, plus small `checkoutConfig` and `useLocalStorage` helpers).

## Things worth knowing
- **Product data, prices, colours, lens packages and coupon (`LENS500`, ₹500 off) are carried over unchanged** from the original HTML.
- **Cart starts with one pre-configured item**, as in the original. Delete it to start empty.
- **Virtual try-on removed** (all Try On / 3D Try buttons, nav link, footer link and modal) per project scope.
- **Computer Glasses is not included**: the original HTML has no such category or products.
- **Filters**: only groups backed by real product fields are shown (Price, Gender, Shape & Style, Age, Frame Size, Brand). The original also listed Frame Color, Frame Type, Material, Weight, Collection, Occasion and Country of Origin, but they had no data and filtered nothing.
- **Sorting**: Recommended, Popularity (Bestsellers), New Arrivals, Price low→high, Price high→low.
- **Added to meet the brief** (not in the original HTML): announcement bar, promo section (copy from the Gold Max card and coupon box), pincode delivery check (simulated estimate), product specifications table, Add to Cart / Buy Now (frame only), registration option, form validation, checkout phone/email fields, 404 page.
- **Payment is simulated.** No card or bank details are collected. The demo OTP is `4821`. Passwords/OTPs are never stored.
- Direct URLs such as `/product/3` work in `npm run dev` and `npm run preview`. For static hosting, configure a fallback to `index.html`.

## Resetting saved data
Clear site data in your browser, or run in the console: `localStorage.clear()`.
