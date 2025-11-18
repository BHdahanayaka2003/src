// server.js (Corrected & Enhanced)

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs'); // Import bcrypt for password hashing

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
console.log("Setting up middleware...");
app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));
app.use(bodyParser.urlencoded({ limit: '5mb', extended: true }));
console.log("Middleware setup complete.");

// --- MongoDB Connection ---
const MONGO_URI = 'mongodb://localhost:27017/LmsData';

console.log(`Attempting to connect to MongoDB at ${MONGO_URI}...`);
mongoose.connect(MONGO_URI) // NOTE: useNewUrlParser and useUnifiedTopology are deprecated and no longer needed.
.then(() => console.log('✅ Successfully connected to MongoDB.'))
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  process.exit(1);
});

// --- Mongoose Schemas and Models (ENHANCED) ---

// --- Lecturer Schema ---
const lecturerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  nationalId: String,
  school: String,
  university: String,
  workExperience: Array,
  education: Array,
  specializations: [String],
  profileImageUrl: String,
  isActive: Boolean,
  lecturerId: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Mongoose pre-save hook to hash password before saving
lecturerSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

const Lecturer = mongoose.model('Lecturer', lecturerSchema, 'lecturers');


// --- Student Schema ---
const studentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  nationalId: String,
  dateOfBirth: String,
  address: String,
  emergencyContact: String,
  school: String,
  university: String,
  enrolledCourses: [String],
  academicYear: String,
  gpa: String,
  profileImageUrl: String,
  isActive: Boolean,
  guardianInfo: Object,
  medicalInfo: Object,
  studentId: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Mongoose pre-save hook to hash password before saving
studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

const Student = mongoose.model('Student', studentSchema, 'students');


// --- API Routes ---

// GET all lecturers
app.get('/api/lecturers', async (req, res) => {
  console.log("GET /api/lecturers - Received request to fetch all lecturers.");
  try {
    // Exclude password from the result set for security
    const lecturers = await Lecturer.find().sort({ createdAt: -1 }).select('-password');
    console.log(`GET /api/lecturers - Found ${lecturers.length} lecturers.`);
    res.status(200).json(lecturers);
  } catch (error) {
    console.error('❌ Error fetching lecturers:', error);
    res.status(500).json({ message: 'Failed to fetch lecturers', error: error.message });
  }
});

// ADD a new lecturer
app.post('/api/lecturers', async (req, res) => {
  console.log("POST /api/lecturers - Received request to add a new lecturer.");
  try {
    const lecturerData = req.body;
    lecturerData.updatedAt = new Date();

    // The password will be automatically hashed by the pre-save hook
    const newLecturer = new Lecturer(lecturerData);
    await newLecturer.save();

    // Do not send the hashed password back in the response
    const lecturerResponse = newLecturer.toObject();
    delete lecturerResponse.password;

    console.log(`POST /api/lecturers - Successfully saved lecturer: ${newLecturer.fullName}`);
    res.status(201).json({ message: 'Lecturer added successfully!', data: lecturerResponse });
  } catch (error) {
    console.error('❌ Error adding lecturer:', error);
    if (error.code === 11000) {
        return res.status(409).json({ message: 'A lecturer with this email or ID already exists.', error: error.message });
    }
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Failed to add lecturer', error: error.message });
  }
});

// GET all students
app.get('/api/students', async (req, res) => {
    console.log("GET /api/students - Received request to fetch all students.");
    try {
        // Exclude password from the result set
        const students = await Student.find().sort({ createdAt: -1 }).select('-password');
        console.log(`GET /api/students - Found ${students.length} students.`);
        res.status(200).json(students);
    } catch (error) {
        console.error('❌ Error fetching students:', error);
        res.status(500).json({ message: 'Failed to fetch students', error: error.message });
    }
});

// ADD a new student
app.post('/api/students', async (req, res) => {
    console.log("POST /api/students - Received request to add a new student.");
    try {
        const studentData = req.body;
        studentData.updatedAt = new Date();

        const newStudent = new Student(studentData);
        await newStudent.save();

        const studentResponse = newStudent.toObject();
        delete studentResponse.password;
        
        console.log(`POST /api/students - Successfully saved student: ${newStudent.fullName}`);
        res.status(201).json({ message: 'Student added successfully!', data: studentResponse });
    } catch (error) {
        console.error('❌ Error adding student:', error);
        if (error.code === 11000) {
            return res.status(409).json({ message: 'A student with this email or ID already exists.', error: error.message });
        }
        if (error.name === 'ValidationError') {
          return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Failed to add student', error: error.message });
    }
});

// Placeholder for courses
app.get('/api/courses', async (req, res) => {
    console.log("GET /api/courses - Received request to fetch courses.");
    res.status(200).json([]);
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});