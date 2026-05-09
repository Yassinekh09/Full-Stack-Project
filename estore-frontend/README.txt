E-Store Frontend - Angular

1) Open this folder with VS Code.
2) Open terminal in VS Code.
3) Run: npm install
4) Run: ng serve -o

Default backend URL:
src/environments/environment.ts
apiUrl = http://localhost:8080/api

Implemented frontend parts based on the cahier de charge:
- Home page
- Register page
- Login page
- Product list with search and category filter
- Product detail page
- Add to cart
- Cart management
- Checkout / order validation
- Order history
- Profile page
- Product reviews (MongoDB part)
- Auth guard + auth interceptor

Expected backend endpoints used by this frontend:
POST   /api/auth/register
POST   /api/auth/login
GET    /api/products
GET    /api/products/{id}
GET    /api/categories
GET    /api/cart/{userId}
POST   /api/cart/add
PUT    /api/cart/update
DELETE /api/cart/remove/{itemId}
POST   /api/orders
GET    /api/orders/user/{userId}
GET    /api/users/{userId}/profile
PUT    /api/users/{userId}/profile
GET    /api/reviews/product/{productId}
POST   /api/reviews

Important:
- If your backend returns names slightly different from my interfaces, adapt the models or service mapping.
- If JWT is not ready yet, login can still store a simple returned user object in localStorage.
