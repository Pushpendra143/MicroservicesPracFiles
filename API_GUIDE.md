# How to use Postman with this API

Yes, you can absolutely use Postman to check and perform all operations!

Here are the details you need for each operation.

## Base URL
`http://localhost:5000`

---

## 1. Get All Users (Read)
View all the users currently saved in the system.

- **Method**: `GET`
- **URL**: `http://localhost:5000/user/list`
- **Body**: None

---

## 2. Add a New User (Create)
Add a new record to the file.

- **Method**: `POST`
- **URL**: `http://localhost:5000/user/add`
- **Body**: Select **raw** and **JSON**.
```json
{
    "id": "101",
    "name": "Alice Smith",
    "occupation": "Engineer",
    "password": "secretpass"
}
```

---

## 3. Update a User (Update)
Change details for an existing user (e.g., ID 101).

- **Method**: `PATCH`
- **URL**: `http://localhost:5000/user/update/101`
- **Body**: Select **raw** and **JSON**.
```json
{
    "id": "101",
    "name": "Alice Cooper",
    "occupation": "Rockstar",
    "password": "newpassword"
}
```

---

## 4. Delete a User (Delete)
Remove a user by their ID (e.g., ID 101).

- **Method**: `DELETE`
- **URL**: `http://localhost:5000/user/delete/101`
- **Body**: None
