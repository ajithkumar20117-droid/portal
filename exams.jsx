<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exam Portal | StudentConnect</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: "Segoe UI", Arial, sans-serif;
        }

        body {
            background: #f5f7fb;
            color: #172033;
        }

        /* NAVBAR */
        .navbar {
            height: 72px;
            background: #ffffff;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 40px;
            border-bottom: 1px solid #e8ebf2;
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 22px;
            font-weight: 700;
            color: #2563eb;
        }

        .logo-icon {
            width: 40px;
            height: 40px;
            border-radius: 12px;
            background: #2563eb;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
        }

        .nav-right {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .notification {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #f1f5f9;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 19px;
        }

        .profile {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .profile-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(135deg, #2563eb, #7c3aed);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        /* MAIN */
        .container {
            max-width: 1250px;
            margin: auto;
            padding: 35px 25px 60px;
        }

        .back-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            text-decoration: none;
            color: #64748b;
            font-size: 14px;
            margin-bottom: 20px;
        }

        .back-btn:hover {
            color: #2563eb;
        }

        /* HERO */
        .hero {
            background: linear-gradient(135deg, #1d4ed8, #4f46e5);
            border-radius: 24px;
            padding: 38px;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            overflow: hidden;
            position: relative;
            margin-bottom: 30px;
        }

        .hero::after {
            content: "";
            position: absolute;
            width: 280px;
            height: 280px;
            border-radius: 50%;
            background: rgba(255,255,255,0.08);
            right: -80px;
            top: -100px;
        }

        .hero-content {
            position: relative;
            z-index: 2;
        }

        .hero h1 {
            font-size: 34px;
            margin-bottom: 10px;
        }

        .hero p {
            max-width: 600px;
            color: #dbeafe;
            line-height: 1.6;
        }

        .exam-icon {
            width: 120px;
            height: 120px;
            background: rgba(255,255,255,0.14);
            border: 1px solid rgba(255,255,255,0.2);
            border-radius: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 55px;
            position: relative;
            z-index: 2;
        }

        /* SECTION TITLE */
        .section-title {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 35px 0 18px;
        }

        .section-title h2 {
            font-size: 22px;
        }

        .section-title span {
            color: #64748b;
            font-size: 14px;
        }

        /* STATS */
        .stats {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
        }

        .stat-card {
            background: white;
            border: 1px solid #e8ebf2;
            border-radius: 18px;
            padding: 22px;
            display: flex;
            align-items: center;
            gap: 15px;
            transition: 0.25s;
        }

        .stat-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
        }

        .stat-icon {
            width: 50px;
            height: 50px;
            border-radius: 14px;
            background: #eff6ff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 23px;
        }

        .stat-number {
            font-size: 24px;
            font-weight: 700;
        }

        .stat-label {
            color: #64748b;
            font-size: 13px;
            margin-top: 3px;
        }

        /* EXAM CARDS */
        .exam-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 22px;
        }

        .exam-card {
            background: white;
            border: 1px solid #e7eaf0;
            border-radius: 20px;
            padding: 24px;
            transition: 0.25s;
        }

        .exam-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 15px 35px rgba(15, 23, 42, 0.1);
        }

        .exam-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 18px;
        }

        .subject-icon {
            width: 52px;
            height: 52px;
            border-radius: 15px;
            background: #eef2ff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 25px;
        }

        .status {
            padding: 6px 11px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 700;
        }

        .upcoming {
            background: #dcfce7;
            color: #15803d;
        }

        .soon {
            background: #fef3c7;
            color: #b45309;
        }

        .exam-card h3 {
            font-size: 19px;
            margin-bottom: 7px;
        }

        .exam-card p {
            color: #64748b;
            font-size: 13px;
            margin-bottom: 18px;
        }

        .exam-info {
            border-top: 1px solid #eef0f4;
            padding-top: 15px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
        }

        .info-item {
            font-size: 12px;
            color: #64748b;
        }

        .info-item strong {
            display: block;
            color: #1e293b;
            font-size: 13px;
            margin-top: 3px;
        }

        .start-btn {
            width: 100%;
            border: none;
            margin-top: 20px;
            padding: 12px;
            border-radius: 12px;
            background: #2563eb;
            color: white;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: 0.2s;
        }

        .start-btn:hover {
            background: #1d4ed8;
            transform: translateY(-1px);
        }

        .disabled-btn {
            background: #e2e8f0;
            color: #64748b;
            cursor: not-allowed;
        }

        .disabled-btn:hover {
            background: #e2e8f0;
            transform: none;
        }

        /* SCHEDULE */
        .schedule {
            background: white;
            border: 1px solid #e8ebf2;
            border-radius: 20px;
            overflow: hidden;
        }

        .schedule-row {
            display: grid;
            grid-template-columns: 100px 1fr 180px 130px;
            align-items: center;
            padding: 18px 24px;
            border-bottom: 1px solid #edf0f4;
        }

        .schedule-row:last-child {
            border-bottom: none;
        }

        .schedule-row.header {
            background: #f8fafc;
            color: #64748b;
            font-size: 12px;
            font-weight: 600;
        }

        .date {
            font-weight: 700;
            color: #2563eb;
        }

        .schedule-subject {
            font-weight: 600;
        }

        .schedule-time {
            color: #64748b;
            font-size: 13px;
        }

        .online {
            color: #16a34a;
            font-size: 12px;
            font-weight: 600;
        }

        /* TIMER */
        .timer-box {
            margin-top: 30px;
            background: white;
            border: 1px solid #e8ebf2;
            border-radius: 20px;
            padding: 25px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .timer-title h3 {
            font-size: 18px;
            margin-bottom: 5px;
        }

        .timer-title p {
            color: #64748b;
            font-size: 13px;
        }

        .timer {
            display: flex;
            gap: 10px;
        }

        .time-box {
            min-width: 65px;
            text-align: center;
            background: #f1f5f9;
            border-radius: 12px;
            padding: 10px;
        }

        .time-box strong {
            display: block;
            font-size: 21px;
        }

        .time-box span {
            font-size: 10px;
            color: #64748b;
        }

        /* INSTRUCTIONS */
        .instructions {
            background: #fff;
            border: 1px solid #e8ebf2;
            border-radius: 20px;
            padding: 25px;
            margin-top: 30px;
        }

        .instructions h3 {
            margin-bottom: 18px;
        }

        .instructions ul {
            list-style: none;
        }

        .instructions li {
            padding: 9px 0;
            color: #64748b;
            font-size: 14px;
        }

        .instructions li::before {
            content: "✓";
            color: #16a34a;
            font-weight: bold;
            margin-right: 10px;
        }

        /* FOOTER */
        footer {
            text-align: center;
            color: #94a3b8;
            font-size: 12px;
            padding: 30px 0 0;
        }

        /* MODAL */
        .modal {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.6);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            z-index: 500;
        }

        .modal.active {
            display: flex;
        }

        .modal-content {
            background: white;
            width: 100%;
            max-width: 470px;
            border-radius: 22px;
            padding: 30px;
            animation: pop 0.2s ease;
        }

        @keyframes pop {
            from {
                transform: scale(0.9);
                opacity: 0;
            }

            to {
                transform: scale(1);
                opacity: 1;
            }
        }

        .modal-content h2 {
            margin-bottom: 10px;
        }

        .modal-content p {
            color: #64748b;
            line-height: 1.6;
            font-size: 14px;
        }

        .modal-actions {
            display: flex;
            gap: 10px;
            margin-top: 25px;
        }

        .modal-actions button {
            flex: 1;
            padding: 12px;
            border-radius: 10px;
            border: none;
            cursor: pointer;
            font-weight: 600;
        }

        .cancel-btn {
            background: #f1f5f9;
            color: #475569;
        }

        .confirm-btn {
            background: #2563eb;
            color: white;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
            .stats {
                grid-template-columns: repeat(2, 1fr);
            }

            .exam-grid {
                grid-template-columns: repeat(2, 1fr);
            }

            .schedule-row {
                grid-template-columns: 80px 1fr 130px;
            }

            .schedule-row > div:last-child {
                display: none;
            }
        }

        @media (max-width: 650px) {
            .navbar {
                padding: 0 18px;
            }

            .container {
                padding: 25px 15px 50px;
            }

            .hero {
                padding: 28px;
            }

            .hero h1 {
                font-size: 26px;
            }

            .exam-icon {
                display: none;
            }

            .stats,
            .exam-grid {
                grid-template-columns: 1fr;
            }

            .timer-box {
                flex-direction: column;
                align-items: flex-start;
                gap: 20px;
            }

            .timer {
                width: 100%;
            }

            .time-box {
                flex: 1;
            }

            .schedule {
                overflow-x: auto;
            }

            .schedule-row {
                min-width: 500px;
            }

            .profile span {
                display: none;
            }
        }
    </style>
</head>

<body>

    <!-- NAVBAR -->
    <nav class="navbar">

        <div class="logo">
            <div class="logo-icon">🎓</div>
            StudentConnect
        </div>

        <div class="nav-right">
            <div class="notification">🔔</div>

            <div class="profile">
                <div class="profile-avatar">A</div>
                <span>Student</span>
            </div>
        </div>

    </nav>


    <!-- MAIN CONTENT -->
    <main class="container">

        <a href="../dashboard.html" class="back-btn">
            ← Back to Dashboard
        </a>


        <!-- HERO -->
        <section class="hero">

            <div class="hero-content">
                <h1>Examination Portal</h1>

                <p>
                    View your upcoming examinations, check schedules,
                    monitor exam timings and access your online assessments
                    from one place.
                </p>
            </div>

            <div class="exam-icon">
                📝
            </div>

        </section>


        <!-- STATS -->
        <div class="stats">

            <div class="stat-card">
                <div class="stat-icon">📚</div>

                <div>
                    <div class="stat-number">6</div>
                    <div class="stat-label">Total Exams</div>
                </div>
            </div>


            <div class="stat-card">
                <div class="stat-icon">⏳</div>

                <div>
                    <div class="stat-number">3</div>
                    <div class="stat-label">Upcoming</div>
                </div>
            </div>


            <div class="stat-card">
                <div class="stat-icon">✅</div>

                <div>
                    <div class="stat-number">2</div>
                    <div class="stat-label">Completed</div>
                </div>
            </div>


            <div class="stat-card">
                <div class="stat-icon">🏆</div>

                <div>
                    <div class="stat-number">82%</div>
                    <div class="stat-label">Average Score</div>
                </div>
            </div>

        </div>


        <!-- UPCOMING EXAMS -->
        <div class="section-title">

            <h2>Upcoming Exams</h2>

            <span>Prepare before the deadline</span>

        </div>


        <div class="exam-grid">

            <!-- EXAM 1 -->
            <div class="exam-card">

                <div class="exam-top">

                    <div class="subject-icon">
                        ⚡
                    </div>

                    <span class="status soon">
                        Starting Soon
                    </span>

                </div>

                <h3>Analog Electronics</h3>

                <p>
                    Internal Assessment - II
                </p>

                <div class="exam-info">

                    <div class="info-item">
                        Date
                        <strong>20 Aug 2026</strong>
                    </div>

                    <div class="info-item">
                        Duration
                        <strong>60 Minutes</strong>
                    </div>

                    <div class="info-item">
                        Questions
                        <strong>40 Questions</strong>
                    </div>

                    <div class="info-item">
                        Marks
                        <strong>100 Marks</strong>
                    </div>

                </div>

                <button
                    class="start-btn"
                    onclick="openExam('Analog Electronics')">
                    View Exam
                </button>

            </div>


            <!-- EXAM 2 -->
            <div class="exam-card">

                <div class="exam-top">

                    <div class="subject-icon">
                        💻
                    </div>

                    <span class="status upcoming">
                        Upcoming
                    </span>

                </div>

                <h3>Data Structures</h3>

                <p>
                    Internal Assessment - II
                </p>

                <div class="exam-info">

                    <div class="info-item">
                        Date
                        <strong>24 Aug 2026</strong>
                    </div>

                    <div class="info-item">
                        Duration
                        <strong>90 Minutes</strong>
                    </div>

                    <div class="info-item">
                        Questions
                        <strong>50 Questions</strong>
                    </div>

                    <div class="info-item">
                        Marks
                        <strong>100 Marks</strong>
                    </div>

                </div>

                <button
                    class="start-btn"
                    onclick="openExam('Data Structures')">
                    View Exam
                </button>

            </div>


            <!-- EXAM 3 -->
            <div class="exam-card">

                <div class="exam-top">

                    <div class="subject-icon">
                        🔌
                    </div>

                    <span class="status upcoming">
                        Upcoming
                    </span>

                </div>

                <h3>Digital Electronics</h3>

                <p>
                    Internal Assessment - II
                </p>

                <div class="exam-info">

                    <div class="info-item">
                        Date
                        <strong>27 Aug 2026</strong>
                    </div>

                    <div class="info-item">
                        Duration
                        <strong>60 Minutes</strong>
                    </div>

                    <div class="info-item">
                        Questions
                        <strong>40 Questions</strong>
                    </div>

                    <div class="info-item">
                        Marks
                        <strong>100 Marks</strong>
                    </div>

                </div>

                <button
                    class="start-btn"
                    onclick="openExam('Digital Electronics')">
                    View Exam
                </button>

            </div>

        </div>


        <!-- COUNTDOWN -->
        <div class="timer-box">

            <div class="timer-title">

                <h3>Next Examination</h3>

                <p>
                    Analog Electronics examination begins soon.
                </p>

            </div>


            <div class="timer">

                <div class="time-box">
                    <strong id="days">00</strong>
                    <span>DAYS</span>
                </div>

                <div class="time-box">
                    <strong id="hours">00</strong>
                    <span>HOURS</span>
                </div>

                <div class="time-box">
                    <strong id="minutes">00</strong>
                    <span>MINUTES</span>
                </div>

                <div class="time-box">
                    <strong id="seconds">00</strong>
                    <span>SECONDS</span>
                </div>

            </div>

        </div>


        <!-- EXAM SCHEDULE -->
        <div class="section-title">

            <h2>Exam Schedule</h2>

            <span>August 2026</span>

        </div>


        <div class="schedule">

            <div class="schedule-row header">

                <div>Date</div>
                <div>Subject</div>
                <div>Time</div>
                <div>Mode</div>

            </div>


            <div class="schedule-row">

                <div class="date">20 Aug</div>

                <div class="schedule-subject">
                    Analog Electronics
                </div>

                <div class="schedule-time">
                    10:00 AM - 11:00 AM
                </div>

                <div class="online">
                    Online
                </div>

            </div>


            <div class="schedule-row">

                <div class="date">24 Aug</div>

                <div class="schedule-subject">
                    Data Structures
                </div>

                <div class="schedule-time">
                    09:30 AM - 11:00 AM
                </div>

                <div class="online">
                    Online
                </div>

            </div>


            <div class="schedule-row">

                <div class="date">27 Aug</div>

                <div class="schedule-subject">
                    Digital Electronics
                </div>

                <div class="schedule-time">
                    10:00 AM - 11:00 AM
                </div>

                <div class="online">
                    Online
                </div>

            </div>


            <div class="schedule-row">

                <div class="date">30 Aug</div>

                <div class="schedule-subject">
                    Microprocessors
                </div>

                <div class="schedule-time">
                    02:00 PM - 03:00 PM
                </div>

                <div class="online">
                    Online
                </div>

            </div>

        </div>


        <!-- INSTRUCTIONS -->
        <div class="instructions">

            <h3>Exam Instructions</h3>

            <ul>

                <li>Make sure you have a stable internet connection.</li>

                <li>Read every question carefully before answering.</li>

                <li>Do not refresh the examination page during the exam.</li>

                <li>Submit your examination before the timer reaches zero.</li>

                <li>Once submitted, answers cannot be changed.</li>

                <li>Keep your student ID available if required.</li>

            </ul>

        </div>


        <footer>
            © 2026 StudentConnect · Examination Management System
        </footer>

    </main>


    <!-- MODAL -->
    <div class="modal" id="examModal">

        <div class="modal-content">

            <h2 id="modalTitle">
                Start Examination
            </h2>

            <p>
                You are about to open this examination.
                Make sure you are ready before continuing.
            </p>

            <div class="modal-actions">

                <button
                    class="cancel-btn"
                    onclick="closeExam()">
                    Cancel
                </button>

                <button
                    class="confirm-btn"
                    onclick="startExam()">
                    Start Exam
                </button>

            </div>

        </div>

    </div>


    <script>

        /* =========================
           EXAM MODAL
        ========================= */

        let selectedExam = "";

        function openExam(examName) {

            selectedExam = examName;

            document.getElementById("modalTitle").innerText =
                "Start " + examName;

            document
                .getElementById("examModal")
                .classList.add("active");
        }


        function closeExam() {

            document
                .getElementById("examModal")
                .classList.remove("active");
        }


        function startExam() {

            /*
                Change this URL later to your actual
                question/exam page.
            */

            alert(
                "Opening " +
                selectedExam +
                " examination..."
            );

            closeExam();
        }


        /* =========================
           COUNTDOWN TIMER
        ========================= */

        const examDate =
            new Date("August 20, 2026 10:00:00").getTime();


        function updateTimer() {

            const now = new Date().getTime();

            const difference = examDate - now;


            if (difference <= 0) {

                document.getElementById("days").innerText = "00";
                document.getElementById("hours").innerText = "00";
                document.getElementById("minutes").innerText = "00";
                document.getElementById("seconds").innerText = "00";

                return;
            }


            const days =
                Math.floor(
                    difference /
                    (1000 * 60 * 60 * 24)
                );


            const hours =
                Math.floor(
                    (difference %
                        (1000 * 60 * 60 * 24)) /
                    (1000 * 60 * 60)
                );


            const minutes =
                Math.floor(
                    (difference %
                        (1000 * 60 * 60)) /
                    (1000 * 60)
                );


            const seconds =
                Math.floor(
                    (difference %
                        (1000 * 60)) /
                    1000
                );


            document.getElementById("days").innerText =
                String(days).padStart(2, "0");

            document.getElementById("hours").innerText =
                String(hours).padStart(2, "0");

            document.getElementById("minutes").innerText =
                String(minutes).padStart(2, "0");

            document.getElementById("seconds").innerText =
                String(seconds).padStart(2, "0");
        }


        updateTimer();

        setInterval(updateTimer, 1000);


        /* CLOSE MODAL WHEN CLICKING OUTSIDE */

        document
            .getElementById("examModal")
            .addEventListener("click", function(event) {

                if (event.target === this) {
                    closeExam();
                }

            });

    </script>

</body>
</html>