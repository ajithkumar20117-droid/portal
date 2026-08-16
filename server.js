const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const path = require("path");
require("dotenv").config();

const app = express();


// ======================================================
// MIDDLEWARE
// ======================================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// ======================================================
// FRONTEND
// ======================================================

// Serve all files inside the frontend folder
app.use(express.static(path.join(__dirname, "frontend")));


// ======================================================
// MYSQL CONNECTION
// ======================================================

const pool = mysql.createPool({

  host: process.env.DB_HOST,

  user: process.env.DB_USER,

  password: process.env.DB_PASSWORD,

  database: process.env.DB_NAME,

  port: Number(process.env.DB_PORT) || 3306,

  waitForConnections: true,

  connectionLimit: 10,

  queueLimit: 0

});


// ======================================================
// HOME / FRONTEND
// ======================================================

app.get("/", (req, res) => {

  res.sendFile(
    path.join(__dirname, "frontend", "index.html")
  );

});


// ======================================================
// TEST MYSQL CONNECTION
// ======================================================

app.get("/api/test-db", async (req, res) => {

  try {

    const [rows] = await pool.query(
      "SELECT DATABASE() AS database_name"
    );

    res.json({

      success: true,

      database: rows[0].database_name

    });

  } catch (error) {

    console.error("Database test error:", error);

    res.status(500).json({

      success: false,

      message: "Database connection failed"

    });

  }

});


// ======================================================
// STUDENT PROFILE
// ======================================================

app.get("/api/student/profile/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;

    const [rows] = await pool.execute(

      `
      SELECT

        u.user_id,
        u.full_name,
        u.email,
        u.role,
        u.phone,
        u.profile_image,

        s.student_id,
        s.register_number,
        s.year,
        s.semester,

        d.department_id,
        d.department_name

      FROM users u

      INNER JOIN students s
        ON u.user_id = s.user_id

      LEFT JOIN departments d
        ON s.department_id = d.department_id

      WHERE u.user_id = ?
      `,

      [userId]

    );


    if (rows.length === 0) {

      return res.status(404).json({

        success: false,

        message: "Student not found"

      });

    }


    res.json({

      success: true,

      student: rows[0]

    });


  } catch (error) {

    console.error("Profile error:", error);

    res.status(500).json({

      success: false,

      message: "Database error"

    });

  }

});


// ======================================================
// STUDENT DASHBOARD
// ======================================================

app.get("/api/student/dashboard/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;


    // --------------------------------------------------
    // STUDENT INFORMATION
    // --------------------------------------------------

    const [studentRows] = await pool.execute(

      `
      SELECT

        u.user_id,
        u.full_name,
        u.email,
        u.role,

        s.student_id,
        s.register_number,
        s.year,
        s.semester,

        d.department_name

      FROM users u

      INNER JOIN students s
        ON u.user_id = s.user_id

      LEFT JOIN departments d
        ON s.department_id = d.department_id

      WHERE u.user_id = ?
      `,

      [userId]

    );


    if (studentRows.length === 0) {

      return res.status(404).json({

        success: false,

        message: "Student not found"

      });

    }


    const student = studentRows[0];


    // --------------------------------------------------
    // COURSES
    // --------------------------------------------------

    const [courseRows] = await pool.execute(

      `
      SELECT COUNT(*) AS total_courses

      FROM enrollments e

      INNER JOIN classes c
        ON e.class_id = c.class_id

      WHERE e.student_id = ?
      `,

      [student.student_id]

    );


    // --------------------------------------------------
    // ASSIGNMENTS
    // --------------------------------------------------

    const [assignmentRows] = await pool.execute(

      `
      SELECT COUNT(*) AS total_assignments

      FROM assignments a

      INNER JOIN classes c
        ON a.class_id = c.class_id

      INNER JOIN enrollments e
        ON e.class_id = c.class_id

      WHERE e.student_id = ?
      `,

      [student.student_id]

    );


    // --------------------------------------------------
    // ATTENDANCE
    // --------------------------------------------------

    const [attendanceRows] = await pool.execute(

      `
      SELECT

        COUNT(*) AS total_classes,

        SUM(

          CASE

            WHEN status = 'present'

            THEN 1

            ELSE 0

          END

        ) AS present_classes

      FROM attendance

      WHERE student_id = ?
      `,

      [student.student_id]

    );


    let attendancePercentage = 0;


    if (

      attendanceRows[0].total_classes &&

      Number(attendanceRows[0].total_classes) > 0

    ) {

      attendancePercentage =

        Math.round(

          (

            Number(
              attendanceRows[0].present_classes
            ) /

            Number(
              attendanceRows[0].total_classes
            )

          ) * 100

        );

    }


    // --------------------------------------------------
    // RESPONSE
    // --------------------------------------------------

    res.json({

      success: true,

      student: student,

      statistics: {

        courses: Number(
          courseRows[0].total_courses
        ),

        assignments: Number(
          assignmentRows[0].total_assignments
        ),

        attendance: attendancePercentage,

        performance: null

      }

    });


  } catch (error) {

    console.error("Dashboard error:", error);

    res.status(500).json({

      success: false,

      message: "Unable to load dashboard"

    });

  }

});


// ======================================================
// STUDENT COURSES
// ======================================================

app.get("/api/student/courses/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;


    const [rows] = await pool.execute(

      `
      SELECT

        c.course_id,
        c.course_code,
        c.course_name,
        c.description,
        c.credits,

        cl.class_id,
        cl.class_name,
        cl.academic_year

      FROM users u

      INNER JOIN students s
        ON u.user_id = s.user_id

      INNER JOIN enrollments e
        ON s.student_id = e.student_id

      INNER JOIN classes cl
        ON e.class_id = cl.class_id

      INNER JOIN courses c
        ON cl.course_id = c.course_id

      WHERE u.user_id = ?

      ORDER BY c.course_code
      `,

      [userId]

    );


    res.json({

      success: true,

      courses: rows

    });


  } catch (error) {

    console.error("Courses error:", error);

    res.status(500).json({

      success: false,

      message: "Unable to load courses"

    });

  }

});


// ======================================================
// STUDENT ASSIGNMENTS
// ======================================================

app.get("/api/student/assignments/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;


    const [rows] = await pool.execute(

      `
      SELECT

        a.assignment_id,
        a.title,
        a.description,
        a.due_date,
        a.max_marks,

        c.course_code,
        c.course_name,

        sub.submission_id,
        sub.submitted_at,
        sub.marks,
        sub.feedback

      FROM users u

      INNER JOIN students s
        ON u.user_id = s.user_id

      INNER JOIN enrollments e
        ON s.student_id = e.student_id

      INNER JOIN classes cl
        ON e.class_id = cl.class_id

      INNER JOIN courses c
        ON cl.course_id = c.course_id

      INNER JOIN assignments a
        ON cl.class_id = a.class_id

      LEFT JOIN submissions sub
        ON a.assignment_id = sub.assignment_id

        AND sub.student_id = s.student_id

      WHERE u.user_id = ?

      ORDER BY a.due_date ASC
      `,

      [userId]

    );


    res.json({

      success: true,

      assignments: rows

    });


  } catch (error) {

    console.error("Assignments error:", error);

    res.status(500).json({

      success: false,

      message: "Unable to load assignments"

    });

  }

});


// ======================================================
// STUDENT ATTENDANCE
// ======================================================

app.get("/api/student/attendance/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;


    const [rows] = await pool.execute(

      `
      SELECT

        a.attendance_id,
        a.attendance_date,
        a.status,

        c.course_id,
        c.course_code,
        c.course_name

      FROM users u

      INNER JOIN students s
        ON u.user_id = s.user_id

      INNER JOIN attendance a
        ON s.student_id = a.student_id

      INNER JOIN classes cl
        ON a.class_id = cl.class_id

      INNER JOIN courses c
        ON cl.course_id = c.course_id

      WHERE u.user_id = ?

      ORDER BY a.attendance_date DESC
      `,

      [userId]

    );


    res.json({

      success: true,

      attendance: rows

    });


  } catch (error) {

    console.error("Attendance error:", error);

    res.status(500).json({

      success: false,

      message: "Unable to load attendance"

    });

  }

});


// ======================================================
// REGISTER
// ======================================================

app.post("/api/auth/register", async (req, res) => {

  try {

    const {

      full_name,

      email,

      password,

      role,

      phone

    } = req.body;


    if (

      !full_name ||

      !email ||

      !password ||

      !role

    ) {

      return res.status(400).json({

        success: false,

        message:
          "Full name, email, password and role are required"

      });

    }


    // --------------------------------------------------
    // CHECK EMAIL
    // --------------------------------------------------

    const [existing] = await pool.execute(

      "SELECT user_id FROM users WHERE email = ?",

      [email]

    );


    if (existing.length > 0) {

      return res.status(409).json({

        success: false,

        message: "Email already registered"

      });

    }


    // --------------------------------------------------
    // HASH PASSWORD
    // --------------------------------------------------

    const passwordHash = await bcrypt.hash(

      password,

      10

    );


    // --------------------------------------------------
    // INSERT USER
    // --------------------------------------------------

    const [result] = await pool.execute(

      `
      INSERT INTO users

      (

        full_name,
        email,
        password_hash,
        role,
        phone

      )

      VALUES (?, ?, ?, ?, ?)
      `,

      [

        full_name,

        email,

        passwordHash,

        role,

        phone || null

      ]

    );


    res.status(201).json({

      success: true,

      message: "Registration successful",

      user_id: result.insertId

    });


  } catch (error) {

    console.error("Registration error:", error);

    res.status(500).json({

      success: false,

      message: "Registration failed"

    });

  }

});


// ======================================================
// LOGIN
// ======================================================

app.post("/api/auth/login", async (req, res) => {

  try {

    const {

      email,

      password

    } = req.body;


    if (!email || !password) {

      return res.status(400).json({

        success: false,

        message: "Email and password are required"

      });

    }


    const [rows] = await pool.execute(

      `
      SELECT

        user_id,
        full_name,
        email,
        password_hash,
        role

      FROM users

      WHERE email = ?

      LIMIT 1
      `,

      [email]

    );


    if (rows.length === 0) {

      return res.status(401).json({

        success: false,

        message: "Invalid email or password"

      });

    }


    const user = rows[0];


    // --------------------------------------------------
    // PASSWORD CHECK
    // --------------------------------------------------

    const passwordMatch = await bcrypt.compare(

      password,

      user.password_hash

    );


    if (!passwordMatch) {

      return res.status(401).json({

        success: false,

        message: "Invalid email or password"

      });

    }


    // Never send password hash to frontend
    delete user.password_hash;


    res.json({

      success: true,

      message: "Login successful",

      user: user

    });


  } catch (error) {

    console.error("Login error:", error);

    res.status(500).json({

      success: false,

      message: "Login failed"

    });

  }

});


// ======================================================
// 404 HANDLER
// ======================================================

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message: "API route not found",

    path: req.originalUrl

  });

});


// ======================================================
// VERCEL EXPORT
// ======================================================

module.exports = app;