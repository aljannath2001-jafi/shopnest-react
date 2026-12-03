# ShopNest – Full-Stack E-Commerce Application

## Project Overview

ShopNest is a responsive e-commerce demo application that allows users to browse products, explore categories, search products, manage their shopping cart and place demo orders.

The application integrates a React frontend with a Node.js and Express REST API.

## Features

- Responsive and modern user interface
- Product catalogue with 12 products
- Product search and category filtering
- Dynamic product details
- Shopping cart using React Context API
- Quantity updates and product removal
- Automatic subtotal, tax and total calculation
- Checkout with customer details
- Order confirmation with unique order ID
- Contact form with backend integration
- Loading indicators and error handling
- Custom 404 page

## Technologies Used

**Frontend:** React, Vite, JavaScript, HTML5, CSS3, React Router DOM, Context API, Axios and Lucide React.

**Backend:** Node.js, Express.js, REST API, JSON, CORS and dotenv.

**Deployment:** Netlify and Render.

**Version Control:** Git and GitHub.

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Retrieve all products |
| GET | /api/products/:id | Retrieve product details |
| POST | /api/orders | Submit a demo order |
| POST | /api/contact | Submit a contact message |

## Running Locally

Install frontend dependencies using `npm install`.

Create a `.env` file in the project root and configure `VITE_PRODUCTS_API_URL=http://localhost:5001/api/products`.

Start the frontend using `npm run dev`.

Inside the backend directory, install dependencies using `npm install`, create a `.env` file containing `PORT=5001`, and start the server using `npm start`.

## Project Links

- GitHub: https://github.com/aljannath2001-jafi/shopnest-react
- Backend API: https://shopnest-react-p1w0.onrender.com/api/products

## Limitations

This application is developed for educational and portfolio purposes. Orders and contact messages are stored temporarily in server memory. Real payment processing and permanent database storage are not implemented.

## Future Enhancements

- MySQL database integration
- User authentication
- Admin dashboard
- Online payment integration
- Order history and tracking

## Developer

Jannath Firthouse A

Developed as part of the Entri Full Stack Development Program.