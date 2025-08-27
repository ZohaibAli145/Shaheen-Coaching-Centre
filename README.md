# Shaheen Coaching Centre Website

A professional, modern website for Shaheen Coaching Centre featuring Pakistani styling, comprehensive class information, and complete management system.

## Features

### Frontend
- **Modern Design**: Professional UI with Tailwind CSS and Pakistani cultural elements
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Carousel**: Showcasing classroom environments and teaching methods
- **Founders Section**: Highlighting Sir Zohaib Ali, Sir Abdullah Bangash, and Sir Salman Leo
- **Comprehensive Classes**: Coverage for Classes 1-12, all groups, Karachi Board
- **Authentication**: Login and signup modals with form validation
- **Student Enrollment**: Detailed enrollment form with all necessary fields

### Backend Ready
- **Database Schema**: Complete MySQL database structure
- **User Management**: Students, teachers, and admin roles
- **Class Management**: Scheduling, attendance, and fee tracking
- **Results System**: Grade tracking and performance analysis

## File Structure

```
Shaheen website/
├── index.html              # Main website (basic version)
├── complete.html           # Complete website with all sections
├── script.js              # JavaScript functionality
├── sections.html           # Additional sections
├── modals.html            # Login/signup/enrollment modals
├── admin-dashboard.html    # Admin management interface
├── database.js            # Database schema and connection
└── README.md              # This file
```

## Classes Offered

### Primary Level (Classes 1-5)
- English, Urdu, Mathematics
- Science, Social Studies, Islamiat

### Middle Level (Classes 6-8)
- English, Urdu, Mathematics
- Physics, Chemistry, Biology
- Computer Science

### Secondary Level (Classes 9-10)
- Science Group, Arts Group, Commerce Group
- All core subjects, Board exam preparation

### Higher Secondary (Classes 11-12)
- Pre-Engineering, Pre-Medical
- Commerce, Arts
- Entry test preparation (NEET, ECAT)

## Special Programs
- Weekend classes
- Home tuition
- Online classes
- Monthly tests and mock exams
- Performance analysis and parent meetings

## Technical Stack

- **Frontend**: HTML5, Tailwind CSS, JavaScript
- **Icons**: Font Awesome 6.0
- **Fonts**: Google Fonts (Poppins)
- **Backend**: Node.js with MySQL (ready for implementation)
- **Authentication**: bcrypt for password hashing

## Setup Instructions

### Frontend Only
1. Open `index.html` in any modern web browser
2. All functionality works without a server

### Full Stack Setup
1. Install Node.js and MySQL
2. Create database: `shaheen_coaching`
3. Run database initialization from `database.js`
4. Install dependencies:
   ```bash
   npm install mysql2 bcrypt express
   ```
5. Configure database connection in `database.js`
6. Start the server

## Database Schema

### Tables
- **users**: Authentication and user roles
- **students**: Student enrollment and information
- **teachers**: Teacher profiles and assignments
- **classes**: Class schedules and details
- **attendance**: Daily attendance tracking
- **fees**: Fee management and payments
- **results**: Exam results and grades

## Admin Dashboard Features

- **Overview**: Statistics and recent activities
- **Student Management**: Enrollment, profiles, status tracking
- **Teacher Management**: Staff profiles and assignments
- **Class Management**: Scheduling and capacity management
- **Attendance Tracking**: Daily attendance monitoring
- **Fee Management**: Payment tracking and overdue alerts
- **Results Management**: Grade entry and performance analysis

## Pakistani Cultural Elements

- **Color Scheme**: Green and white theme reflecting Pakistani flag
- **Typography**: Clean, professional fonts suitable for educational content
- **Content**: Urdu language support, Islamiat subject inclusion
- **Board Alignment**: Specifically designed for Karachi Board curriculum

## Contact Information

- **Location**: Karachi, Pakistan
- **Email**: info@shaheencoaching.edu.pk
- **Phone**: +92-XXX-XXXXXXX
- **Hours**: Monday-Saturday, 8:00 AM - 8:00 PM

## Founders

- **Sir Zohaib Ali**: Founder & Principal (Mathematics & Physics)
- **Sir Abdullah Bangash**: Co-Founder & Academic Director (Chemistry & Biology)
- **Sir Salman Leo**: Co-Founder & Head of Sciences (Computer Science & English)

## Future Enhancements

- Online payment integration
- Video conferencing for online classes
- Mobile app development
- Advanced analytics and reporting
- Parent portal for progress tracking
- SMS notifications for attendance and fees

## License

© 2024 Shaheen Coaching Centre. All rights reserved.

---

**Note**: This website is designed specifically for Pakistani educational standards and Karachi Board curriculum. All features are optimized for local requirements and cultural preferences.
