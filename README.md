# BiteExpress

BiteExpress is a restaurant web application built with React, Node.js and MySQL. You can browse the menu, add dishes to a cart, and manage the menu items. The menu and cart are saved in a database.

## Live Links

- **Website:** https://0alisabbah-hash.github.io/BiteExpress/
- **Backend:** https://biteexpress-production.up.railway.app/api/menu
- **Repository:** https://github.com/0alisabbah-hash/BiteExpress

## Features

- Home, Menu, Cart, About, Contact and Track Order pages
- Add dishes to the cart, remove them and see the total
- Manage Menu page to add, edit and delete dishes
- Order tracking is only a front-end demo for now

## Technologies Used

- React and React Router
- Axios
- CSS
- Node.js and Express
- MySQL
- GitHub Pages (frontend) and Railway (backend and database)

## Screenshots

### Home

![Home](frontend2027/screenshots/home.png)

### Menu

![Menu](frontend2027/screenshots/menu.png)

### Cart

![Cart](frontend2027/screenshots/cart.png)

### Manage Menu

![Manage Menu](frontend2027/screenshots/manage.png)

### About

![About](frontend2027/screenshots/about.png)

### Track Order

![Track Order](frontend2027/screenshots/tracking.png)

### Contact

![Contact](frontend2027/screenshots/contact.png)

## How to Run Locally

Clone the project first:

```bash
git clone https://github.com/0alisabbah-hash/BiteExpress.git
```

### Database

Start MySQL (I used XAMPP), open phpMyAdmin and run this:

```sql
CREATE DATABASE biteexpress;
USE biteexpress;

CREATE TABLE menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  price DECIMAL(6,2) NOT NULL,
  img VARCHAR(255) NOT NULL,
  description VARCHAR(200) NOT NULL
);

CREATE TABLE cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  menu_item_id INT NOT NULL,
  FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);
```

### Backend

```bash
cd BiteExpress/backend
npm install
npm start
```

The server runs on http://localhost:5000.

### Frontend

In a second terminal:

```bash
cd BiteExpress/frontend2027
npm install
npm start
```

The frontend is set to use the online backend. To use the local backend, replace `https://biteexpress-production.up.railway.app` with `http://localhost:5000` in `App.js`, `Menu.jsx`, `Cart.jsx` and `ManageMenu.jsx`.

## Future Improvements

- Login and user accounts
- A separate cart for each user
- Real order placing and tracking

## Credits

The Manage Menu page and the server routes are based on the examples from our CSCI426 class.

## Author

Ali Sabbah
42330256
