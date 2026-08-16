const db = require("../config/db");


// ======================================
// Get courses for logged-in student
// ======================================

const getMyCourses = async (req, res) => {

    try {

        // user_id comes from JWT
        const userId = req.user.user_id;


        const [courses] = await db.query(
            `
            SELECT
                e.enrollment_id,
                s.student_id,

                c.class_id,
                c.class_name,
                c.academic_year,

                co.course_id,
                co.course_code,
                co.course_name,
                co.description,
                co.credits,

                t.teacher_id,
                u.full_name AS teacher_name

            FROM students s

            INNER JOIN enrollments e
                ON s.student_id = e.student_id

            INNER JOIN classes c
                ON e.class_id = c.class_id

            INNER JOIN courses co
                ON c.course_id = co.course_id

            LEFT JOIN teachers t
                ON c.teacher_id = t.teacher_id

            LEFT JOIN users u
                ON t.user_id = u.user_id

            WHERE s.user_id = ?

            ORDER BY co.course_name
            `,
            [userId]
        );


        res.status(200).json({
            success: true,
            count: courses.length,
            courses: courses
        });


    } catch (error) {

        console.error(
            "Get courses error:",
            error
        );


        res.status(500).json({
            success: false,
            message: "Unable to fetch courses"
        });

    }
};


module.exports = {
    getMyCourses
};