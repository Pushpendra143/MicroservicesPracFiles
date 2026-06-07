const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = "mongodb://localhost:27017/";
const DB_NAME = "student";
const COLLECTION_NAME = "cba";

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve static files

let db;

// Connect to MongoDB
async function connectToMongoDB() {
    try {
        const client = new MongoClient(MONGO_URL);
        await client.connect();
        db = client.db(DB_NAME);
        console.log('✅ Connected to MongoDB successfully');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
}

// Initialize sample data
async function initializeSampleData() {
    try {
        const collection = db.collection(COLLECTION_NAME);
        const count = await collection.countDocuments();
        
        if (count === 0) {
            const students = [
                { name: "Pushpa", age: 17, address: "Delhi", phone: "9876543210", email: "Pushpa@gmail.com" },
        { name: "Jiya", age: 15, address: "Mumbai", phone: "9876543280", email: "jiya@gmail.com" },
        { name: "Saumya", age: 18, address: "Kolkata", phone: "9988776655", email: "saumya@gmail.com" },
        { name: "Sneha", age: 14, address: "Chennai", phone: "6789012345", email: "sneha@gmail.com" },
        { name: "Arjun", age: 20, address: "Pune", phone: "9988223344", email: "arjun@gmail.com" },
        { name: "Swayam", age: 16, address: "Hyderabad", phone: "9988223344", email: "swayam@gmail.com" },
        { name: "Vikas", age: 19, address: "Jaipur", phone: "9900990099", email: "vikas@gmail.com" },
        { name: "Neha", age: 13, address: "Bangalore", phone: "9060969", email: "neha@gmail.com" },
        { name: "Kiran", age: 21, address: "Lucknow", phone: "9123994560", email: "kiran@gmail.com" },
        { name: "Riya", age: 17, address: "Patna", phone: "7894561230", email: "riya@gmail.com" }
            ];
            
            await collection.insertMany(students);
            console.log('✅ Sample data inserted successfully');
        }
    } catch (error) {
        console.error('❌ Error initializing sample data:', error);
    }
}

// Routes

// GET - Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// GET - Get all students
app.get('/students', async (req, res) => {
    try {
        const collection = db.collection(COLLECTION_NAME);
        const students = await collection.find({}).toArray();
        res.json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

// POST - Add new student
app.post('/students', async (req, res) => {
    try {
        const { name, age, address, phone, email } = req.body;
        
        // Validation
        if (!name || !age || !address || !phone || !email) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const student = { name, age: parseInt(age), address, phone, email };
        const collection = db.collection(COLLECTION_NAME);
        
        const result = await collection.insertOne(student);
        
        res.status(201).json({ 
            message: 'Student added successfully', 
            insertedId: result.insertedId 
        });
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ error: 'Failed to add student' });
    }
});

// GET - Find students with age greater than specified value
app.get('/students/age-greater-than/:age', async (req, res) => {
    try {
        const age = parseInt(req.params.age);
        const collection = db.collection(COLLECTION_NAME);
        
        const students = await collection.find({ age: { $gt: age } }).toArray();
        
        res.json(students);
        console.log(`Found ${students.length} students with age > ${age}`);
    } catch (error) {
        console.error('Error finding students:', error);
        res.status(500).json({ error: 'Failed to find students' });
    }
});

// DELETE - Delete students with phone containing specified digit
app.delete('/students/phone-contains/:digit', async (req, res) => {
    try {
        const digit = req.params.digit;
        const collection = db.collection(COLLECTION_NAME);
        
        // Using regex to find phones containing the digit
        const result = await collection.deleteMany({ 
            phone: { $regex: digit } 
        });
        
        res.json({ 
            message: `Deleted ${result.deletedCount} students with phone containing ${digit}`,
            deletedCount: result.deletedCount 
        });
        
        console.log(`Deleted ${result.deletedCount} students with phone containing ${digit}`);
    } catch (error) {
        console.error('Error deleting students:', error);
        res.status(500).json({ error: 'Failed to delete students' });
    }
});

// PUT - Update student by ID
app.put('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, age, address, phone, email } = req.body;
        
        const collection = db.collection(COLLECTION_NAME);
        const result = await collection.updateOne(
            { _id: new MongoClient.ObjectId(id) },
            { $set: { name, age: parseInt(age), address, phone, email } }
        );
        
        if (result.matchedCount === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        
        res.json({ 
            message: 'Student updated successfully',
            modifiedCount: result.modifiedCount 
        });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ error: 'Failed to update student' });
    }
});

// DELETE - Delete student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const collection = db.collection(COLLECTION_NAME);
        
        const result = await collection.deleteOne({ 
            _id: new MongoClient.ObjectId(id) 
        });
        
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        
        res.json({ 
            message: 'Student deleted successfully',
            deletedCount: result.deletedCount 
        });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ error: 'Failed to delete student' });
    }
});

// GET - Search students by name
app.get('/students/search/:name', async (req, res) => {
    try {
        const name = req.params.name;
        const collection = db.collection(COLLECTION_NAME);
        
        // Case-insensitive search
        const students = await collection.find({ 
            name: { $regex: name, $options: 'i' } 
        }).toArray();
        
        res.json(students);
    } catch (error) {
        console.error('Error searching students:', error);
        res.status(500).json({ error: 'Failed to search students' });
    }
});

// POST - Insert multiple students (bulk insert)
app.post('/students/bulk', async (req, res) => {
    try {
        const students = req.body;
        
        if (!Array.isArray(students) || students.length === 0) {
            return res.status(400).json({ error: 'Please provide an array of students' });
        }
        
        // Validate each student
        for (const student of students) {
            if (!student.name || !student.age || !student.address || !student.phone || !student.email) {
                return res.status(400).json({ error: 'All fields are required for each student' });
            }
            student.age = parseInt(student.age);
        }
        
        const collection = db.collection(COLLECTION_NAME);
        const result = await collection.insertMany(students);
        
        res.status(201).json({ 
            message: `${result.insertedCount} students added successfully`,
            insertedCount: result.insertedCount,
            insertedIds: result.insertedIds 
        });
    } catch (error) {
        console.error('Error bulk inserting students:', error);
        res.status(500).json({ error: 'Failed to add students' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
async function startServer() {
    await connectToMongoDB();
    await initializeSampleData();
    
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log('📋 Available endpoints:');
        console.log('  GET    /                                    - Frontend');
        console.log('  GET    /students                           - Get all students');
        console.log('  POST   /students                           - Add new student');
        console.log('  PUT    /students/:id                       - Update student');
        console.log('  DELETE /students/:id                       - Delete student');
        console.log('  GET    /students/age-greater-than/:age     - Find students by age');
        console.log('  DELETE /students/phone-contains/:digit     - Delete by phone digit');
        console.log('  GET    /students/search/:name              - Search by name');
        console.log('  POST   /students/bulk                      - Bulk insert students');
    });
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('🔄 SIGTERM received, shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🔄 SIGINT received, shutting down gracefully...');
    process.exit(0);
});

// Start the application
startServer().catch(console.error);