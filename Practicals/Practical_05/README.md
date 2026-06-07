# User Management System

A complete CRUD (Create, Read, Update, Delete) user management system with a beautiful, modern frontend and a Node.js backend.

## Features

- ✨ **Modern UI/UX**: Beautiful, responsive design with smooth animations
- 🔐 **User Management**: Add, view, edit, and delete users
- 📱 **Responsive Design**: Works perfectly on all devices
- ⚡ **Real-time Updates**: Instant feedback and data synchronization
- 🎨 **Beautiful Styling**: Modern gradient design with hover effects
- 🔒 **Form Validation**: Client-side validation for better user experience
- 📝 **Toast Notifications**: Success and error messages
- 🎭 **Modal Dialogs**: Clean edit interface

## Project Structure

```
P5/
├── index.js              # Backend server (Node.js/Express)
├── users.json            # User data storage
├── public/               # Frontend files
│   ├── index.html        # Main HTML file
│   ├── style.css         # Modern CSS styling
│   ├── script.js         # Frontend JavaScript
│   └── package.json      # Frontend dependencies
└── README.md             # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Modern web browser

## Installation & Setup

### 1. Install Backend Dependencies

```bash
cd P5
npm install
```

### 2. Start the Backend Server

```bash
node index.js
```

The server will start on `http://localhost:3000`

### 3. Open the Frontend

Open `P5/public/index.html` in your web browser, or serve it using a local server:

```bash
cd P5/public
python3 -m http.server 8000
```

Then visit `http://localhost:8000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/user/add` | Add a new user |
| `GET` | `/user/list` | Get all users |
| `PATCH` | `/user/update/:username` | Update user by username |
| `DELETE` | `/user/delete/:username` | Delete user by username |

## Usage

### Adding a User
1. Fill in the form with user details (Full Name, Age, Username, Password)
2. Click "Add User" button
3. User will be added and appear in the list

### Editing a User
1. Click the "Edit" button on any user card
2. Modify the details in the modal
3. Click "Update User" to save changes

### Deleting a User
1. Click the "Delete" button on any user card
2. Confirm the deletion
3. User will be removed from the system

### Refreshing Data
- Click the "Refresh" button to reload the user list
- Data automatically refreshes after add/edit/delete operations

## Features in Detail

### Frontend Features
- **Responsive Grid Layout**: Adapts to different screen sizes
- **Card-based Design**: Clean, organized user interface
- **Modal Dialogs**: Non-intrusive edit forms
- **Toast Notifications**: User feedback for all operations
- **Loading States**: Visual feedback during API calls
- **Form Validation**: Client-side validation with error messages
- **Hover Effects**: Interactive elements with smooth transitions
- **Font Awesome Icons**: Professional iconography

### Backend Features
- **RESTful API**: Standard HTTP methods for CRUD operations
- **Data Persistence**: JSON file-based storage
- **Error Handling**: Comprehensive error responses
- **Input Validation**: Server-side validation
- **Duplicate Prevention**: Username uniqueness checking

## Styling Features

- **Modern Gradients**: Beautiful color schemes
- **Smooth Animations**: CSS transitions and keyframes
- **Box Shadows**: Depth and modern feel
- **Responsive Design**: Mobile-first approach
- **Hover Effects**: Interactive feedback
- **Typography**: Clean, readable fonts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Common Issues

1. **Server not starting**: Make sure port 3000 is not in use
2. **CORS errors**: The backend is configured to handle CORS
3. **Data not loading**: Check if the backend server is running
4. **Form not submitting**: Ensure all required fields are filled

### Port Conflicts

If port 3000 is busy, you can change it in `index.js`:

```javascript
app.listen(3001, () => {
    console.log('Server runs on port 3001')
})
```

Then update the API_BASE_URL in `script.js`:

```javascript
const API_BASE_URL = 'http://localhost:3001';
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the MIT License.

## Screenshots

The system features:
- Clean, modern interface
- Responsive design
- Beautiful animations
- Professional styling
- Intuitive user experience

---

**Enjoy using your User Management System! 🎉**
