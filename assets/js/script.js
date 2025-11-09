
    /* ------------------------
       SAMPLE DATA (client-side)
       You can replace / expand this JSON with real data later.
       Each student:
         reg_no, name, session, branch, semesters: array of { semNo, subjects: [ {code, name, credit, marks_obtained, max_marks} ] }
    ------------------------ */
    const studentsDB = [
      {
        reg_no: "20502004778",
        name: "Jemi Akter",
        session: "2020-21",
        branch: "CSE",
        semesters: [
          {
            semNo: 1,
            subjects: [
              { code: "CSE101", name: "Intro to Programming", credit: 3, marks_obtained: 85, max_marks: 100 },
              { code: "CSE102", name: "Calculus I", credit: 3, marks_obtained: 74, max_marks: 100 },
              { code: "CSE103", name: "Physics", credit: 2, marks_obtained: 66, max_marks: 100 },
              { code: "CSE104", name: "English", credit: 2, marks_obtained: 81, max_marks: 100 }
            ]
          },
          {
            semNo: 2,
            subjects: [
              { code: "CSE105", name: "Data Structures", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE106", name: "Linear Algebra", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE107", name: "Chemistry", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE108", name: "Digital Systems Design", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 3,
            subjects: [
              { code: "CSE109", name: "Statistics and Probability", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE110", name: "Database Management Systems", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE201", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE202", name: "Digital Logic", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 4,
            subjects: [
              { code: "CSE203", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE204", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE205", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE206", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 5,
            subjects: [
              { code: "CSE207", name: "Object-Oriented Programming", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE208", name: "Artificial Intelligence ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE209", name: "Data Structure", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE210", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 6,
            subjects: [
              { code: "CSE211", name: "Computer Networking", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE212", name: "Embedded System Programming ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE213", name: "Software Engineering", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE214", name: "Theory of Computation", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 7,
            subjects: [
              { code: "CSE215", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE216", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE217", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE218", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 8,
            subjects: [
              { code: "CSE219", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE220", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE221", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE222", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
        ]
      },

      {
        reg_no: "20502004680",
        name: "khodeja Aktar",
        session: "2020-21",
        branch: "CSE",
        semesters: [
          {
            semNo: 1,
            subjects: [
              { code: "CSE101", name: "Intro to Programming", credit: 3, marks_obtained: 85, max_marks: 100 },
              { code: "CSE102", name: "Calculus I", credit: 3, marks_obtained: 74, max_marks: 100 },
              { code: "CSE103", name: "Physics", credit: 2, marks_obtained: 66, max_marks: 100 },
              { code: "CSE104", name: "English", credit: 2, marks_obtained: 81, max_marks: 100 }
            ]
          },
          {
            semNo: 2,
            subjects: [
              { code: "CSE105", name: "Data Structures", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE106", name: "Linear Algebra", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE107", name: "Chemistry", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE108", name: "Digital Systems Design", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 3,
            subjects: [
              { code: "CSE109", name: "Statistics and Probability", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE110", name: "Database Management Systems", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE201", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE202", name: "Digital Logic", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 4,
            subjects: [
              { code: "CSE203", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE204", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE205", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE206", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 5,
            subjects: [
              { code: "CSE207", name: "Object-Oriented Programming", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE208", name: "Artificial Intelligence ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE209", name: "Data Structure", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE210", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 6,
            subjects: [
              { code: "CSE211", name: "Computer Networking", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE212", name: "Embedded System Programming ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE213", name: "Software Engineering", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE214", name: "Theory of Computation", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 7,
            subjects: [
              { code: "CSE215", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE216", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE217", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE218", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 8,
            subjects: [
              { code: "CSE219", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE220", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE221", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE222", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
        ]
      },
      {
        reg_no: "20502004780",
        name: "Israt Jerin Easha",
        session: "2020-21",
        branch: "CSE",
        semesters: [
          {
            semNo: 1,
            subjects: [
              { code: "CSE101", name: "Intro to Programming", credit: 3, marks_obtained: 85, max_marks: 100 },
              { code: "CSE102", name: "Calculus I", credit: 3, marks_obtained: 74, max_marks: 100 },
              { code: "CSE103", name: "Physics", credit: 2, marks_obtained: 66, max_marks: 100 },
              { code: "CSE104", name: "English", credit: 2, marks_obtained: 81, max_marks: 100 }
            ]
          },
          {
            semNo: 2,
            subjects: [
              { code: "CSE105", name: "Data Structures", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE106", name: "Linear Algebra", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE107", name: "Chemistry", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE108", name: "Digital Systems Design", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 3,
            subjects: [
              { code: "CSE109", name: "Statistics and Probability", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE110", name: "Database Management Systems", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE201", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE202", name: "Digital Logic", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 4,
            subjects: [
              { code: "CSE203", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE204", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE205", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE206", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 5,
            subjects: [
              { code: "CSE207", name: "Object-Oriented Programming", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE208", name: "Artificial Intelligence ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE209", name: "Data Structure", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE210", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 6,
            subjects: [
              { code: "CSE211", name: "Computer Networking", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE212", name: "Embedded System Programming ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE213", name: "Software Engineering", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE214", name: "Theory of Computation", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 7,
            subjects: [
              { code: "CSE215", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE216", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE217", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE218", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 8,
            subjects: [
              { code: "CSE219", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE220", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE221", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE222", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
        ]
      },
      {
        reg_no: "20502004781",
        name: "Sabbir Rahman",
        session: "2020-21",
        branch: "CSE",
        semesters: [
          {
            semNo: 1,
            subjects: [
              { code: "CSE101", name: "Intro to Programming", credit: 3, marks_obtained: 85, max_marks: 100 },
              { code: "CSE102", name: "Calculus I", credit: 3, marks_obtained: 74, max_marks: 100 },
              { code: "CSE103", name: "Physics", credit: 2, marks_obtained: 66, max_marks: 100 },
              { code: "CSE104", name: "English", credit: 2, marks_obtained: 81, max_marks: 100 }
            ]
          },
          {
            semNo: 2,
            subjects: [
              { code: "CSE105", name: "Data Structures", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE106", name: "Linear Algebra", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE107", name: "Chemistry", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE108", name: "Digital Systems Design", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 3,
            subjects: [
              { code: "CSE109", name: "Statistics and Probability", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE110", name: "Database Management Systems", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE201", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE202", name: "Digital Logic", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 4,
            subjects: [
              { code: "CSE203", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE204", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE205", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE206", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 5,
            subjects: [
              { code: "CSE207", name: "Object-Oriented Programming", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE208", name: "Artificial Intelligence ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE209", name: "Data Structure", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE210", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 6,
            subjects: [
              { code: "CSE211", name: "Computer Networking", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE212", name: "Embedded System Programming ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE213", name: "Software Engineering", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE214", name: "Theory of Computation", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 7,
            subjects: [
              { code: "CSE215", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE216", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE217", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE218", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 8,
            subjects: [
              { code: "CSE219", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE220", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE221", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE222", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
        ]
      },
      {
        reg_no: "20502004693",
        name: "Mst Lucky Aktar",
        session: "2020-21",
        branch: "CSE",
        semesters: [
          {
            semNo: 1,
            subjects: [
              { code: "CSE101", name: "Intro to Programming", credit: 3, marks_obtained: 85, max_marks: 100 },
              { code: "CSE102", name: "Calculus I", credit: 3, marks_obtained: 74, max_marks: 100 },
              { code: "CSE103", name: "Physics", credit: 2, marks_obtained: 66, max_marks: 100 },
              { code: "CSE104", name: "English", credit: 2, marks_obtained: 81, max_marks: 100 }
            ]
          },
          {
            semNo: 2,
            subjects: [
              { code: "CSE105", name: "Data Structures", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE106", name: "Linear Algebra", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE107", name: "Chemistry", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE108", name: "Digital Systems Design", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 3,
            subjects: [
              { code: "CSE109", name: "Statistics and Probability", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE110", name: "Database Management Systems", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE201", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE202", name: "Digital Logic", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 4,
            subjects: [
              { code: "CSE203", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE204", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE205", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE206", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 5,
            subjects: [
              { code: "CSE207", name: "Object-Oriented Programming", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE208", name: "Artificial Intelligence ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE209", name: "Data Structure", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE210", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 6,
            subjects: [
              { code: "CSE211", name: "Computer Networking", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE212", name: "Embedded System Programming ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE213", name: "Software Engineering", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE214", name: "Theory of Computation", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 7,
            subjects: [
              { code: "CSE215", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE216", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE217", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE218", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
          {
            semNo: 8,
            subjects: [
              { code: "CSE219", name: "SComputer Systems", credit: 3, marks_obtained: 78, max_marks: 100 },
              { code: "CSE220", name: "Database ", credit: 3, marks_obtained: 68, max_marks: 100 },
              { code: "CSE221", name: "Physics", credit: 2, marks_obtained: 59, max_marks: 100 },
              { code: "CSE222", name: "Algorithms", credit: 2, marks_obtained: 72, max_marks: 100 }
            ]
          },
        ]
      },
    ];

    /* ------------------------
       Grade point rules (simple example)
       - This demo maps percentage to grade points:
         >= 85% => 4.0
         70 - 84 => 3.0
         60 - 69 => 2.0
         50 - 59 => 1.0
         < 50  => 0.0 (fail)
       You can modify these as required.
    ------------------------ */
    function pctToGradePoint(pct) {
      // Work carefully with arithmetic (digit-by-digit if needed) - but here it's straightforward numeric comparison.
      if (pct >= 85) return 4.0;
      if (pct >= 70) return 3.0;
      if (pct >= 60) return 2.0;
      if (pct >= 50) return 1.0;
      return 0.0;
    }

    /* calculate semester GPA (credit-weighted) */
    function calcSemesterGPA(sem) {
      // sem.subjects: array with credit, marks_obtained, max_marks
      let totalCredits = 0;
      let weightedPoints = 0;
      // iterate each subject
      for (const sub of sem.subjects) {
        const credit = Number(sub.credit) || 0;
        const marks = Number(sub.marks_obtained) || 0;
        const maxM = Number(sub.max_marks) || 100;
        const pct = (marks / maxM) * 100;
        const gp = pctToGradePoint(pct);
        totalCredits += credit;
        weightedPoints += gp * credit;
      }
      const gpa = totalCredits ? (weightedPoints / totalCredits) : 0;
      // round to two decimals
      return { gpa: Math.round(gpa * 100) / 100, totalCredits };
    }

    /* CGPA across semesters */
    function calcCGPA(semesters) {
      let totalCredits = 0;
      let totalWeighted = 0;
      for (const sem of semesters) {
        const res = calcSemesterGPA(sem);
        totalCredits += res.totalCredits;
        totalWeighted += res.gpa * res.totalCredits;
      }
      const cgpa = totalCredits ? (totalWeighted / totalCredits) : 0;
      return { cgpa: Math.round(cgpa * 100) / 100, totalCredits };
    }

    const addSec = document.getElementById('addStudentSection');
    const remSec = document.getElementById('removeStudentSection');
    const dashSec = document.getElementById('dashboardSection');

    const showSection = (sec) => {
      addSec.classList.add('d-none');
      remSec.classList.add('d-none');
      dashSec.classList.add('d-none');
      sec.classList.remove('d-none');
    };

    document.getElementById('btnAddStudent').addEventListener('click', () => showSection(addSec));
    document.getElementById('btnRemoveStudent').addEventListener('click', () => showSection(remSec));
    document.getElementById('btnDashboard').addEventListener('click', () => showSection(dashSec));

    const students = [];

    // Add Student submit handler
    document.getElementById('studentForm').addEventListener('submit', e => {
      e.preventDefault();
      const s = {
        name: stuName.value,
        email: stuEmail.value,
        gender: stuGender.value,
        reg: stuReg.value,
        session: stuSession.value,
        branch: stuBranch.value,
        sem: stuSemester.value,
        subject: stuSubject.value
      };
      students.push(s);
      alert("Student added successfully!");
      updateStudentTable();
      e.target.reset();
    });

    function updateStudentTable() {
      const tbl = document.getElementById('studentTable');
      tbl.innerHTML = '';
      students.forEach((s, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td>${s.reg}</td>
        <td>${s.name}</td>
        <td>${s.branch}</td>
        <td>${s.sem}</td>
        <td><button class="btn btn-sm btn-danger" onclick="removeStudent(${i})">Remove</button></td>
      `;
        tbl.appendChild(tr);
      });
    }

    window.removeStudent = (index) => {
      if (confirm("Remove this student?")) {
        students.splice(index, 1);
        updateStudentTable();
      }
    };

    /* Utility: populate branch & semester filters based on data */
    function populateFilters() {
      const branchSet = new Set();
      const semSet = new Set();
      for (const s of studentsDB) {
        branchSet.add(s.branch);
        for (const sem of s.semesters) semSet.add(sem.semNo);
      }
      const selB = document.getElementById('selBranch');
      const selS = document.getElementById('selSemester');
      for (const b of Array.from(branchSet).sort()) {
        const opt = document.createElement('option'); opt.value = b; opt.textContent = b; selB.appendChild(opt);
      }
      for (const ss of Array.from(semSet).sort((a, b) => a - b)) {
        const opt = document.createElement('option'); opt.value = ss; opt.textContent = 'Semester ' + ss; selS.appendChild(opt);
      }

      // also fill dashboard cards counts (simple derived)
      document.getElementById('card-students').textContent = studentsDB.length;
      document.getElementById('card-sems').textContent = semSet.size;
      document.getElementById('card-branch').textContent = branchSet.size;
      // count subjects unique codes
      const subjSet = new Set();
      let resultsDeclared = 0;
      for (const s of studentsDB) {
        for (const sem of s.semesters) {
          for (const sub of sem.subjects) subjSet.add(sub.code);
        }
        resultsDeclared += s.semesters.length;
      }
      document.getElementById('card-subj').textContent = subjSet.size;
      document.getElementById('card-results').textContent = resultsDeclared;
    }

    /* Render result for a student (optionally filtered by semester) */
    function renderStudentResult(student, filterSemester = "") {
      const container = document.getElementById('resultArea');
      container.innerHTML = '';

      if (!student) {
        container.innerHTML = '<div class="alert alert-warning">No student found — check Reg No / filters.</div>';
        return;
      }

      // student basic
      const studentInfo = document.createElement('div');
      studentInfo.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h4>${student.name} <small class="text-muted">(${student.reg_no})</small></h4>
          <div><strong>Session:</strong> ${student.session} &nbsp; <strong>Branch:</strong> ${student.branch}</div>
        </div>
        <div>
          <button class="btn btn-outline-secondary me-2" id="btnPrint">Print</button>
          <button class="btn btn-outline-primary" id="btnShowAll">Show All Semesters</button>
        </div>
      </div>
      <hr/>
    `;
      container.appendChild(studentInfo);

      // handle semesters (apply filter)
      const semsToShow = filterSemester ? student.semesters.filter(s => String(s.semNo) === String(filterSemester)) : student.semesters;

      if (!semsToShow.length) {
        container.innerHTML += '<div class="alert alert-info">No semesters match the selected filter.</div>';
        return;
      }

      // For each semester render a table with subjects and semester GPA
      for (const sem of semsToShow) {
        const semBox = document.createElement('div');
        semBox.className = "mb-4 p-3 border rounded bg-white";
        const { gpa } = calcSemesterGPA(sem);
        const tbl = document.createElement('table');
        tbl.className = "table table-sm table-bordered";
        tbl.innerHTML = `
        <thead class="table-light">
          <tr>
            <th colspan="4">Semester ${sem.semNo} &nbsp; <small class="text-muted">Semester GPA: <span id="gpa-${student.reg_no}-${sem.semNo}">${gpa}</span></small></th>
          </tr>
          <tr>
            <th>Code</th><th>Subject</th><th>Marks</th><th>Credit & Grade</th>
          </tr>
        </thead>
        <tbody>
        </tbody>
      `;
        const tbody = tbl.querySelector('tbody');
        for (const sub of sem.subjects) {
          const pct = (sub.marks_obtained / sub.max_marks) * 100;
          const gp = pctToGradePoint(pct);
          const gradeLabel = gp >= 3.5 ? 'A' : gp >= 3 ? 'B' : gp >= 2 ? 'C' : gp >= 1 ? 'D' : 'F';
          const tr = document.createElement('tr');
          tr.innerHTML = `
          <td>${sub.code}</td>
          <td>${sub.name}</td>
          <td>${sub.marks_obtained} / ${sub.max_marks} <small class="text-muted">(${pct.toFixed(1)}%)</small></td>
          <td><span class="grade-pill">${sub.credit} cr &nbsp; ${gradeLabel} (${gp.toFixed(1)})</span></td>
        `;
          tbody.appendChild(tr);
        }

        semBox.appendChild(tbl);
        container.appendChild(semBox);
      }

      // Show CGPA across displayed semesters
      const cgpaObj = calcCGPA(semsToShow);
      const cgpaDiv = document.createElement('div');
      cgpaDiv.className = "p-3 bg-white border rounded";
      cgpaDiv.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h5>Summary</h5>
          <div><strong>Displayed Semesters:</strong> ${semsToShow.map(s => s.semNo).join(', ')}</div>
          <div><strong>Total Credits (displayed):</strong> ${cgpaObj.totalCredits}</div>
        </div>
        <div style="text-align:right">
          <h3>CGPA: <span id="cgpaVal">${cgpaObj.cgpa}</span></h3>
        </div>
      </div>
    `;
      container.appendChild(cgpaDiv);

      // hook print/show all buttons
      document.getElementById('btnPrint').addEventListener('click', () => window.print());
      document.getElementById('btnShowAll').addEventListener('click', () => renderStudentResult(student, ""));
    }

    /* MAIN: search handler */
    function searchHandler() {
      const branch = document.getElementById('selBranch').value.trim();
      const sem = document.getElementById('selSemester').value.trim();
      const reg = document.getElementById('regNoInput').value.trim();

      // find by reg if provided; otherwise if branch+sem provided show first match
      let found = null;
      if (reg) {
        found = studentsDB.find(s => s.reg_no.toLowerCase() === reg.toLowerCase());
      } else {
        // try branch+sem filter
        found = studentsDB.find(s => {
          if (branch && s.branch !== branch) return false;
          if (sem) {
            return s.semesters.some(ss => String(ss.semNo) === String(sem));
          }
          return true;
        });
      }

      if (!found) {
        document.getElementById('resultArea').innerHTML = '<div class="alert alert-warning">No student found with provided input.</div>';
        return;
      }

      // render found student with semester filter if chosen
      renderStudentResult(found, sem);
    }

    // reset handler
    function resetHandler() {
      document.getElementById('selBranch').value = "";
      document.getElementById('selSemester').value = "";
      document.getElementById('regNoInput').value = "";
      document.getElementById('resultArea').innerHTML = '';
    }

    // DOM ready wiring
    document.getElementById('btnSearch').addEventListener('click', searchHandler);
    document.getElementById('btnReset').addEventListener('click', resetHandler);

    // Autopopulate filters at startup
    populateFilters();

    // Optional: allow Enter key to trigger search when focus in reg input
    document.getElementById('regNoInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); searchHandler(); }
    });

