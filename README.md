# Sonal Jewellers – Website

Premium static website for **Sonal Jewellers**, a B2B jewellery manufacturer
(raw material → finished gold, silver and diamond jewellery for jewellers).

Plain HTML / CSS / JavaScript – no build step, no backend.

## Run

Open `frontend/index.html` directly in a browser, or serve the folder:

```bash
cd frontend
npx serve .
```

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About Us |
| `collections.html` | Collections hub |
| `gold-jewellery.html` / `silver-jewellery.html` / `diamond-jewellery.html` | Category grids per collection |
| `category.html?c=gold&cat=Earrings` | Designs in a category (optionally `&sub=Jhumka`) |
| `product.html?id=gold-temple-jhumka` | Product details |
| `services.html` | Manufacturing services |
| `process.html` | How an order works |
| `gallery.html` | Gallery |
| `for-jewellers.html` | B2B information |
| `contact.html` | Contact details |
| `faq.html` | FAQ |

## Where to edit content

- **Contact details, categories, products** → `frontend/js/data.js`
  (`SITE`, `COLLECTIONS`, `PRODUCTS`)
- **Images** → `frontend/public/images/` (folder structure matches the collections)
- **About story** → `frontend/about.html`
- **Design / colours** → `frontend/css/style.css` (CSS variables at the top)

## Notes

- Prices are intentionally not shown – every product says "price on request".
- The `backend/`, `php/`, `python/` and `database/` folders are kept for future
  features (admin panel, invoices, reports) but are not used by this static site.
