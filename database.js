// Database Schema and Connection Setup for Shaheen Coaching Centre

// Student Registration Schema
const studentSchema = {
    id: 'auto_increment',
    student_name: 'varchar(100)',
    father_name: 'varchar(100)',
    date_of_birth: 'date',
    gender: 'enum(male, female)',
    class: 'varchar(10)',
    group: 'varchar(50)',
    student_phone: 'varchar(15)',
    parent_phone: 'varchar(15)',
    email: 'varchar(100)',
    address: 'text',
    previous_school: 'varchar(100)',
    last_grade: 'varchar(20)',
    subjects_of_interest: 'json',
    preferred_timing: 'varchar(50)',
    class_type: 'varchar(50)',
    enrollment_date: 'timestamp',
    status: 'enum(pending, approved, enrolled, inactive)'
};

// User Authentication Schema
const userSchema = {
    id: 'auto_increment',
    full_name: 'varchar(100)',
    email: 'varchar(100) unique',
    phone: 'varchar(15)',
    password: 'varchar(255)',
    role: 'enum(student, teacher, admin)',
    created_at: 'timestamp',
    last_login: 'timestamp',
    status: 'enum(active, inactive)'
};

// Teachers Schema
const teacherSchema = {
    id: 'auto_increment',
    user_id: 'foreign_key',
    specialization: 'varchar(100)',
    experience_years: 'int',
    qualification: 'varchar(200)',
    subjects: 'json',
    classes_assigned: 'json',
    salary: 'decimal(10,2)',
    joining_date: 'date',
    status: 'enum(active, inactive)'
};

// Classes Schema
const classSchema = {
    id: 'auto_increment',
    class_name: 'varchar(50)',
    subject: 'varchar(50)',
    teacher_id: 'foreign_key',
    timing: 'varchar(50)',
    room_number: 'varchar(20)',
    max_students: 'int',
    current_students: 'int',
    fee: 'decimal(8,2)',
    status: 'enum(active, inactive)'
};

// Attendance Schema
const attendanceSchema = {
    id: 'auto_increment',
    student_id: 'foreign_key',
    class_id: 'foreign_key',
    date: 'date',
    status: 'enum(present, absent, late)',
    remarks: 'text'
};

// Fees Schema
const feeSchema = {
    id: 'auto_increment',
    student_id: 'foreign_key',
    amount: 'decimal(8,2)',
    month: 'varchar(20)',
    year: 'int',
    due_date: 'date',
    paid_date: 'date',
    status: 'enum(pending, paid, overdue)',
    payment_method: 'varchar(50)'
};

// Results Schema
const resultSchema = {
    id: 'auto_increment',
    student_id: 'foreign_key',
    class_id: 'foreign_key',
    exam_type: 'varchar(50)',
    subject: 'varchar(50)',
    marks_obtained: 'int',
    total_marks: 'int',
    grade: 'varchar(5)',
    exam_date: 'date',
    remarks: 'text'
};

// Sample Database Connection (Node.js with MySQL)
const mysql = require('mysql2');

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'shaheen_coaching'
};

const connection = mysql.createConnection(dbConfig);

// Database initialization functions
function initializeDatabase() {
    const tables = [
        `CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            full_name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            phone VARCHAR(15),
            password VARCHAR(255) NOT NULL,
            role ENUM('student', 'teacher', 'admin') DEFAULT 'student',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            last_login TIMESTAMP,
            status ENUM('active', 'inactive') DEFAULT 'active'
        )`,
        
        `CREATE TABLE IF NOT EXISTS students (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_name VARCHAR(100) NOT NULL,
            father_name VARCHAR(100) NOT NULL,
            date_of_birth DATE,
            gender ENUM('male', 'female'),
            class VARCHAR(10),
            group_name VARCHAR(50),
            student_phone VARCHAR(15),
            parent_phone VARCHAR(15) NOT NULL,
            email VARCHAR(100) NOT NULL,
            address TEXT,
            previous_school VARCHAR(100),
            last_grade VARCHAR(20),
            subjects_of_interest JSON,
            preferred_timing VARCHAR(50),
            class_type VARCHAR(50),
            enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status ENUM('pending', 'approved', 'enrolled', 'inactive') DEFAULT 'pending'
        )`,
        
        `CREATE TABLE IF NOT EXISTS teachers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT,
            specialization VARCHAR(100),
            experience_years INT,
            qualification VARCHAR(200),
            subjects JSON,
            classes_assigned JSON,
            salary DECIMAL(10,2),
            joining_date DATE,
            status ENUM('active', 'inactive') DEFAULT 'active',
            FOREIGN KEY (user_id) REFERENCES users(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS classes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            class_name VARCHAR(50) NOT NULL,
            subject VARCHAR(50) NOT NULL,
            teacher_id INT,
            timing VARCHAR(50),
            room_number VARCHAR(20),
            max_students INT DEFAULT 30,
            current_students INT DEFAULT 0,
            fee DECIMAL(8,2),
            status ENUM('active', 'inactive') DEFAULT 'active',
            FOREIGN KEY (teacher_id) REFERENCES teachers(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS attendance (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT,
            class_id INT,
            date DATE,
            status ENUM('present', 'absent', 'late'),
            remarks TEXT,
            FOREIGN KEY (student_id) REFERENCES students(id),
            FOREIGN KEY (class_id) REFERENCES classes(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS fees (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT,
            amount DECIMAL(8,2),
            month VARCHAR(20),
            year INT,
            due_date DATE,
            paid_date DATE,
            status ENUM('pending', 'paid', 'overdue') DEFAULT 'pending',
            payment_method VARCHAR(50),
            FOREIGN KEY (student_id) REFERENCES students(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS results (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT,
            class_id INT,
            exam_type VARCHAR(50),
            subject VARCHAR(50),
            marks_obtained INT,
            total_marks INT,
            grade VARCHAR(5),
            exam_date DATE,
            remarks TEXT,
            FOREIGN KEY (student_id) REFERENCES students(id),
            FOREIGN KEY (class_id) REFERENCES classes(id)
        )`
    ];
    
    tables.forEach(table => {
        connection.query(table, (err, result) => {
            if (err) {
                console.error('Error creating table:', err);
            } else {
                console.log('Table created successfully');
            }
        });
    });
}

// API Functions for form submissions
function insertStudent(studentData) {
    const query = `INSERT INTO students (
        student_name, father_name, date_of_birth, gender, class, group_name,
        student_phone, parent_phone, email, address, previous_school, last_grade,
        subjects_of_interest, preferred_timing, class_type
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    const values = [
        studentData.student_name,
        studentData.father_name,
        studentData.date_of_birth,
        studentData.gender,
        studentData.class,
        studentData.group_name,
        studentData.student_phone,
        studentData.parent_phone,
        studentData.email,
        studentData.address,
        studentData.previous_school,
        studentData.last_grade,
        JSON.stringify(studentData.subjects_of_interest),
        studentData.preferred_timing,
        studentData.class_type
    ];
    
    return new Promise((resolve, reject) => {
        connection.query(query, values, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

function insertUser(userData) {
    const bcrypt = require('bcrypt');
    const hashedPassword = bcrypt.hashSync(userData.password, 10);
    
    const query = `INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)`;
    const values = [userData.full_name, userData.email, userData.phone, hashedPassword, userData.role || 'student'];
    
    return new Promise((resolve, reject) => {
        connection.query(query, values, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

// Export functions for use in main application
module.exports = {
    connection,
    initializeDatabase,
    insertStudent,
    insertUser,
    studentSchema,
    userSchema,
    teacherSchema,
    classSchema,
    attendanceSchema,
    feeSchema,
    resultSchema
};
