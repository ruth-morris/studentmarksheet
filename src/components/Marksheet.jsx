import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Marksheet({ student, semesterData }) {

  const navigate = useNavigate();

  const [selectedSemester, setSelectedSemester] = useState("");

  const [result, setResult] = useState({
    total: 0,
    maxMarks: 0,
    minMarks: 0,
    percentage: 0,
    credits: 0,
    passedSubjects: 0,
    failedSubjects: 0,
    overallResult: "FAIL"
  });

  // Select first semester automatically
  useEffect(() => {

    if (
      semesterData.length > 0 &&
      selectedSemester === ""
    ) {
      setSelectedSemester(
        semesterData[0].semester
      );
    }

  }, [semesterData, selectedSemester]);


  // Calculate result whenever semester changes
  useEffect(() => {

    if (selectedSemester === "") {
      return;
    }

    const currentSemester = semesterData.find(
      (item) =>
        item.semester === Number(selectedSemester)
    );

    if (!currentSemester) {
      return;
    }

    let total = 0;
    let maxMarks = 0;
    let minMarks = 0;
    let credits = 0;

    let passedSubjects = 0;
    let failedSubjects = 0;

    currentSemester.subjects.forEach((subject) => {

      const subjectTotal =
        Number(subject.internal) +
        Number(subject.external);

      total += subjectTotal;

      // Internal 40 + External 60
      maxMarks += 100;

      // Passing mark = 40
      minMarks += 40;

      credits += Number(subject.credits);

      if (subjectTotal >= 40) {
        passedSubjects++;
      } else {
        failedSubjects++;
      }

    });

    const percentage =
      maxMarks > 0
        ? (total / maxMarks) * 100
        : 0;

    const overallResult =
      failedSubjects === 0 &&
      currentSemester.subjects.length > 0
        ? "PASS"
        : "FAIL";

    setResult({
      total,
      maxMarks,
      minMarks,
      percentage,
      credits,
      passedSubjects,
      failedSubjects,
      overallResult
    });

  }, [selectedSemester, semesterData]);


  const getGrade = (total) => {

    if (total >= 90) {
      return {
        grade: "A+",
        point: 10
      };
    }

    if (total >= 80) {
      return {
        grade: "A",
        point: 9
      };
    }

    if (total >= 70) {
      return {
        grade: "B+",
        point: 8
      };
    }

    if (total >= 60) {
      return {
        grade: "B",
        point: 7
      };
    }

    if (total >= 50) {
      return {
        grade: "C",
        point: 6
      };
    }

    if (total >= 40) {
      return {
        grade: "D",
        point: 5
      };
    }

    return {
      grade: "F",
      point: 0
    };
  };


  const currentSemester = semesterData.find(
    (item) =>
      item.semester === Number(selectedSemester)
  );


  return (
    <div className="marksheet-page">

      <div className="marksheet">

        {/* Header */}

        <div className="marksheet-header">

          <h1>MARKSHEET</h1>

          <p>
            BSc Computer Science
          </p>

          <p>
            Semester Examination
          </p>

        </div>


        {/* Student Information */}

        <div className="student-info">

          <div>
            <strong>Student Name</strong>
            <span>{student.name}</span>
          </div>

          <div>
            <strong>SAP ID</strong>
            <span>{student.sapId}</span>
          </div>

          <div>
            <strong>Program</strong>
            <span>{student.program}</span>
          </div>

          <div>
            <strong>Email</strong>
            <span>{student.email}</span>
          </div>

        </div>


        {/* Semester Selector */}

        <div className="semester-selector">

          <label>
            Select Semester
          </label>

          <select
            value={selectedSemester}
            onChange={(e) =>
              setSelectedSemester(e.target.value)
            }
          >

            {semesterData.map((item) => (

              <option
                key={item.semester}
                value={item.semester}
              >
                Semester {item.semester}
              </option>

            ))}

          </select>

        </div>


        {/* Marks Table */}

        {currentSemester && (

          <>

            <h2 className="semester-title">
              Semester {currentSemester.semester}
            </h2>

            <div className="table-container">

              <table>

                <thead>

                  <tr>
                    <th>Code</th>
                    <th>Subject</th>
                    <th>Credits</th>
                    <th>Internal</th>
                    <th>External</th>
                    <th>Total</th>
                    <th>Grade</th>
                    <th>Grade Point</th>
                    <th>Result</th>
                  </tr>

                </thead>

                <tbody>

                  {currentSemester.subjects.map(
                    (subject, index) => {

                      const total =
                        Number(subject.internal) +
                        Number(subject.external);

                      const gradeData =
                        getGrade(total);

                      const pass =
                        total >= 40;

                      return (

                        <tr key={index}>

                          <td>
                            {subject.code}
                          </td>

                          <td>
                            {subject.name}
                          </td>

                          <td>
                            {subject.credits}
                          </td>

                          <td>
                            {subject.internal}
                          </td>

                          <td>
                            {subject.external}
                          </td>

                          <td>
                            {total}
                          </td>

                          <td>
                            {gradeData.grade}
                          </td>

                          <td>
                            {gradeData.point}
                          </td>

                          <td
                            className={
                              pass
                                ? "pass"
                                : "fail"
                            }
                          >
                            {pass
                              ? "PASS"
                              : "FAIL"}
                          </td>

                        </tr>

                      );

                    }
                  )}

                </tbody>

              </table>

            </div>


          </>

        )}


        

        

      </div>

    </div>
  );
}

export default Marksheet;