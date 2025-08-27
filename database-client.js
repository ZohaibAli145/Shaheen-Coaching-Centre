// Client-side Database Simulation for Shaheen Coaching Centre
// This provides a robust localStorage-based data management system

class ShaheenDatabase {
    constructor() {
        this.tables = {
            users: 'shaheenUsers',
            students: 'shaheenStudents',
            enrollments: 'shaheenEnrollments',
            teachers: 'shaheenTeachers',
            classes: 'shaheenClasses',
            attendance: 'shaheenAttendance',
            fees: 'shaheenFees',
            results: 'shaheenResults'
        };
        this.initializeDatabase();
    }

    // Initialize database with default data
    initializeDatabase() {
        // Create tables if they don't exist
        Object.values(this.tables).forEach(tableName => {
            if (!localStorage.getItem(tableName)) {
                localStorage.setItem(tableName, JSON.stringify([]));
            }
        });

        // Add default admin user if not exists
        const users = this.getAll('users');
        const adminExists = users.some(user => user.email === 'admin@shaheencoaching.edu.pk');
        
        if (!adminExists) {
            this.insert('users', {
                id: this.generateId(),
                fullName: 'Administrator',
                email: 'admin@shaheencoaching.edu.pk',
                phone: '+92-300-1234567',
                password: 'admin123',
                role: 'admin',
                createdAt: new Date().toISOString(),
                status: 'active'
            });
        }

        // Add sample teachers if not exists
        const teachers = this.getAll('teachers');
        if (teachers.length === 0) {
            this.addSampleTeachers();
        }

        // Add sample classes if not exists
        const classes = this.getAll('classes');
        if (classes.length === 0) {
            this.addSampleClasses();
        }
    }

    // Generate unique ID
    generateId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }

    // Generic CRUD operations
    getAll(tableName) {
        const key = this.tables[tableName];
        return JSON.parse(localStorage.getItem(key) || '[]');
    }

    getById(tableName, id) {
        const data = this.getAll(tableName);
        return data.find(item => item.id === id);
    }

    getByField(tableName, field, value) {
        const data = this.getAll(tableName);
        return data.filter(item => item[field] === value);
    }

    insert(tableName, record) {
        const data = this.getAll(tableName);
        record.id = record.id || this.generateId();
        record.createdAt = record.createdAt || new Date().toISOString();
        data.push(record);
        localStorage.setItem(this.tables[tableName], JSON.stringify(data));
        return record;
    }

    update(tableName, id, updates) {
        const data = this.getAll(tableName);
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
            data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
            localStorage.setItem(this.tables[tableName], JSON.stringify(data));
            return data[index];
        }
        return null;
    }

    delete(tableName, id) {
        const data = this.getAll(tableName);
        const filteredData = data.filter(item => item.id !== id);
        localStorage.setItem(this.tables[tableName], JSON.stringify(filteredData));
        return filteredData.length < data.length;
    }

    // Specialized methods for user management
    createUser(userData) {
        // Check if email already exists
        const existingUsers = this.getAll('users');
        if (existingUsers.some(user => user.email === userData.email)) {
            throw new Error('Email already exists');
        }

        const user = {
            id: this.generateId(),
            fullName: userData.fullName,
            email: userData.email,
            phone: userData.phone,
            password: userData.password, // In production, this should be hashed
            role: userData.role || 'student',
            status: 'active',
            createdAt: new Date().toISOString(),
            lastLogin: null
        };

        return this.insert('users', user);
    }

    authenticateUser(email, password) {
        const users = this.getAll('users');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Update last login
            this.update('users', user.id, { lastLogin: new Date().toISOString() });
            return { ...user, password: undefined }; // Don't return password
        }
        return null;
    }

    // Specialized methods for student enrollment
    enrollStudent(enrollmentData) {
        const enrollment = {
            id: this.generateId(),
            studentName: enrollmentData.studentName,
            fatherName: enrollmentData.fatherName,
            dateOfBirth: enrollmentData.dateOfBirth,
            gender: enrollmentData.gender,
            class: enrollmentData.class,
            group: enrollmentData.group,
            studentPhone: enrollmentData.studentPhone,
            parentPhone: enrollmentData.parentPhone,
            email: enrollmentData.email,
            address: enrollmentData.address,
            status: 'pending',
            submittedAt: new Date().toISOString()
        };

        return this.insert('enrollments', enrollment);
    }

    // Get enrollment statistics
    getEnrollmentStats() {
        const enrollments = this.getAll('enrollments');
        const students = this.getAll('students');
        
        return {
            totalEnrollments: enrollments.length,
            pendingEnrollments: enrollments.filter(e => e.status === 'pending').length,
            approvedEnrollments: enrollments.filter(e => e.status === 'approved').length,
            totalStudents: students.length,
            activeStudents: students.filter(s => s.status === 'active').length
        };
    }

    // Add sample data
    addSampleTeachers() {
        const sampleTeachers = [
            {
                id: this.generateId(),
                name: 'Sir Zohaib Ali',
                specialization: 'Mathematics & Physics',
                experience: 8,
                qualification: 'M.Sc Mathematics, B.Ed',
                subjects: ['Mathematics', 'Physics'],
                classes: ['9', '10', '11', '12'],
                status: 'active'
            },
            {
                id: this.generateId(),
                name: 'Sir Abdullah Bangash',
                specialization: 'Chemistry & Biology',
                experience: 6,
                qualification: 'M.Sc Chemistry, B.Ed',
                subjects: ['Chemistry', 'Biology'],
                classes: ['9', '10', '11', '12'],
                status: 'active'
            },
            {
                id: this.generateId(),
                name: 'Sir Salman Leo',
                specialization: 'English & Urdu',
                experience: 7,
                qualification: 'M.A English Literature, B.Ed',
                subjects: ['English', 'Urdu'],
                classes: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
                status: 'active'
            }
        ];

        sampleTeachers.forEach(teacher => {
            this.insert('teachers', teacher);
        });
    }

    addSampleClasses() {
        const sampleClasses = [
            {
                id: this.generateId(),
                className: 'Class 9 - Science Group',
                subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
                timing: '8:00 AM - 12:00 PM',
                fee: 5000,
                maxStudents: 30,
                currentStudents: 0,
                status: 'active'
            },
            {
                id: this.generateId(),
                className: 'Class 10 - Science Group',
                subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
                timing: '1:00 PM - 5:00 PM',
                fee: 5500,
                maxStudents: 30,
                currentStudents: 0,
                status: 'active'
            },
            {
                id: this.generateId(),
                className: 'Class 11 - Pre-Engineering',
                subjects: ['Mathematics', 'Physics', 'Chemistry'],
                timing: '8:00 AM - 12:00 PM',
                fee: 6000,
                maxStudents: 25,
                currentStudents: 0,
                status: 'active'
            },
            {
                id: this.generateId(),
                className: 'Class 12 - Pre-Medical',
                subjects: ['Biology', 'Chemistry', 'Physics'],
                timing: '1:00 PM - 5:00 PM',
                fee: 6500,
                maxStudents: 25,
                currentStudents: 0,
                status: 'active'
            }
        ];

        sampleClasses.forEach(classData => {
            this.insert('classes', classData);
        });
    }

    // Export data for backup
    exportData() {
        const data = {};
        Object.entries(this.tables).forEach(([key, tableName]) => {
            data[key] = this.getAll(key);
        });
        return data;
    }

    // Import data from backup
    importData(data) {
        Object.entries(data).forEach(([key, records]) => {
            if (this.tables[key]) {
                localStorage.setItem(this.tables[key], JSON.stringify(records));
            }
        });
    }

    // Clear all data (for testing)
    clearAllData() {
        Object.values(this.tables).forEach(tableName => {
            localStorage.removeItem(tableName);
        });
        this.initializeDatabase();
    }
}

// Create global database instance
window.shaheenDB = new ShaheenDatabase();

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShaheenDatabase;
}
