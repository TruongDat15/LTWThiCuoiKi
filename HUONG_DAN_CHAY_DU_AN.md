# Huong dan chay du an Order Management

Tai lieu nay huong dan setup va chay toan bo du an gom `backend` va `frontend`.

## 1. Tong quan

- `backend`: Node.js + Express, ket noi MySQL, chay tai `http://localhost:5000`
- `frontend`: React + Vite, goi API qua `http://localhost:5000/api`
- Database: MySQL, database ten `order_management`

## 2. Yeu cau moi truong

Can cai san:

- Node.js va npm
- MySQL Server
- Terminal PowerShell, CMD, Git Bash hoac terminal trong VS Code

Kiem tra nhanh:

```bash
node -v
npm -v
mysql --version
```

Neu lenh `mysql --version` khong chay, co the MySQL chua duoc them vao `PATH`. Ban van co the tao database bang MySQL Workbench, phpMyAdmin hoac terminal cua XAMPP/WAMP.

## 3. Cau truc thu muc

```text
order-management/
  backend/
    db.js
    init.sql
    seed.js
    server.js
    routes/
    package.json
  frontend/
    src/
    public/
    vite.config.js
    package.json
```

## 4. Setup database MySQL

### Cach 1: Dung MySQL CLI

Mo terminal tai thu muc goc du an:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management
```

Dang nhap MySQL:

```bash
mysql -u root -p
```

Tao database:

```sql
CREATE DATABASE IF NOT EXISTS order_management;
EXIT;
```

Tao bang tu file `backend/init.sql`:

```bash
mysql -u root -p order_management < backend/init.sql
```

Neu tai khoan MySQL root khong co mat khau, co the dung:

```bash
mysql -u root order_management < backend/init.sql
```

### Cach 2: Dung MySQL Workbench hoac phpMyAdmin

1. Tao database ten `order_management`.
2. Mo file `backend/init.sql`.
3. Chay toan bo noi dung SQL trong database `order_management`.

## 5. Cau hinh ket noi database

Mo file `backend/db.js` va kiem tra thong tin:

```js
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "order_management",
  waitForConnections: true,
});
```

Neu MySQL cua ban co mat khau, sua dong:

```js
password: "mat_khau_mysql_cua_ban",
```

Neu dung user khac `root`, sua ca `user` va `password` cho dung.

## 6. Cai dependencies

Chay lan luot:

```bash
cd backend
npm install
```

Sau do:

```bash
cd ..\frontend
npm install
```

Neu da co san thu muc `node_modules`, buoc nay co the bo qua, nhung nen chay lai khi moi clone du an hoac khi loi thieu package.

## 7. Nap du lieu mau

Sau khi da tao database va bang, chay seed o backend:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management\backend
node seed.js
```

Luu y: `seed.js` se xoa du lieu cu trong cac bang `OrderItems`, `Orders`, `Products`, `Customers`, sau do them du lieu mau moi.

## 8. Chay backend

Mo terminal thu nhat:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management\backend
node server.js
```

Neu thanh cong, backend se chay tai:

```text
http://localhost:5000
```

Co the test nhanh tren trinh duyet:

```text
http://localhost:5000/api/customers
http://localhost:5000/api/products
http://localhost:5000/api/orders
```

## 9. Chay frontend

Mo terminal thu hai:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management\frontend
npm run dev
```

Vite se hien URL frontend, thuong la:

```text
http://localhost:5173
```

Mo URL nay tren trinh duyet de su dung he thong.

## 10. API backend hien co

Base URL:

```text
http://localhost:5000/api
```

Customers:

- `GET /customers`: lay danh sach khach hang
- `GET /customers/:id`: lay chi tiet khach hang
- `POST /customers`: them khach hang
- `PUT /customers/:id`: cap nhat khach hang
- `DELETE /customers/:id`: xoa khach hang

Products:

- `GET /products`: lay danh sach san pham
- `GET /products/:id`: lay chi tiet san pham
- `POST /products`: them san pham
- `PUT /products/:id`: cap nhat san pham
- `DELETE /products/:id`: xoa san pham

Orders:

- `GET /orders`: lay danh sach don hang
- `GET /orders/:id`: lay chi tiet don hang kem san pham
- `POST /orders`: tao don hang
- `PUT /orders/:id`: cap nhat trang thai don hang va thanh toan
- `DELETE /orders/:id`: xoa don hang

## 11. Thu tu chay day du moi lan lam viec

Moi lan mo lai du an, neu database da setup san, chi can:

Terminal 1:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management\backend
node server.js
```

Terminal 2:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management\frontend
npm run dev
```

Sau do mo:

```text
http://localhost:5173
```

## 12. Loi thuong gap

### Loi ket noi MySQL

Dau hieu:

```text
Access denied for user
Unknown database 'order_management'
ECONNREFUSED
```

Cach xu ly:

- Kiem tra MySQL Server da chay chua.
- Kiem tra database `order_management` da duoc tao chua.
- Kiem tra `user` va `password` trong `backend/db.js`.

### Loi frontend khong lay duoc du lieu

Cach xu ly:

- Dam bao backend dang chay tai `http://localhost:5000`.
- Kiem tra file `frontend/src/api.js` dang de:

```js
baseURL: "http://localhost:5000/api",
```

### Loi port 5000 da duoc su dung

Neu port `5000` bi trung, sua `PORT` trong `backend/server.js`:

```js
const PORT = 5001;
```

Sau do sua frontend `frontend/src/api.js`:

```js
baseURL: "http://localhost:5001/api",
```

### Loi thieu package

Chay lai:

```bash
cd backend
npm install

cd ..\frontend
npm install
```

## 13. Lenh build frontend

Neu can build frontend:

```bash
cd D:\LapTrinhWeb\FullStackQLDH\order-management\frontend
npm run build
```

Neu can xem ban build:

```bash
npm run preview
```

