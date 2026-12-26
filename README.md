# Product CRUD API

A simple product API built with Express.js for my assignment.
Data is stored in memory, so it goes back to the default two products when you restart the server.

## How to run

```
npm install
npm start
```

The server runs on http://localhost:3000

## Endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| POST | /products | Create a product |
| GET | /products | Get all products |
| GET | /products/:id | Get one product |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |

## Sample body (for POST)

```json
{
  "name": "School Bag",
  "price": 8000,
  "description": "Black backpack"
}
```

`name` and `price` are required. For PUT, send only the fields you want to change.

You can test the endpoints with Postman or Thunder Client (set the body to JSON).

## Things I could add later

- A real database
- Better validation
