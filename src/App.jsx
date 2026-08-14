import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import StudentInfo from "./components/StudentInfo";
import SubjectForm from "./components/SubjectForm";
import Marksheet from "./components/Marksheet";

function App() {
  // Student details are HARD-CODED
  const student = {
    sapId: "600012345",
    name: "Ruth Morris",
    email: "ruthmorris@gmail.com",
    phone: "9876543210",
    program: "BSc Computer Science"
  };

  // Stores all semester data 
  const [semesterData, setSemesterData] = useState([]);

  return (
    <Routes>
      <Route
        path="/"
        element={<StudentInfo student={student} />}
      />

      <Route
        path="/subjects"
        element={
          <SubjectForm
            semesterData={semesterData}
            setSemesterData={setSemesterData}
          />
        }
      />

      <Route
        path="/marksheet"
        element={
          <Marksheet
            student={student}
            semesterData={semesterData}
          />
        }
      />
    </Routes>
  );
}

export default App;