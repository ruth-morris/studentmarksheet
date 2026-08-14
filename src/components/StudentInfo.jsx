import { useNavigate } from "react-router-dom";

function StudentInfo({ student }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="card student-card">

        <h1>Marksheet Builder</h1>
        <p className="subtitle">
          Student Information
        </p>

        <div className="student-details">

          <div className="detail-box">
            <label>Student Name</label>
            <p>{student.name}</p>
          </div>

          <div className="detail-box">
            <label>SAP ID</label>
            <p>{student.sapId}</p>
          </div>

          <div className="detail-box">
            <label>Email</label>
            <p>{student.email}</p>
          </div>

          <div className="detail-box">
            <label>Phone</label>
            <p>{student.phone}</p>
          </div>

          <div className="detail-box full">
            <label>Program</label>
            <p>{student.program}</p>
          </div>

        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/subjects")}
        >
          Enter Marks
        </button>

      </div>
    </div>
  );
}

export default StudentInfo;