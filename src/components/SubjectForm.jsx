import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SubjectForm({ semesterData, setSemesterData }) {
  const navigate = useNavigate();

  const [semester, setSemester] = useState("");

  const [subject, setSubject] = useState({
    code: "",
    name: "",
    credits: "",
    internal: "",
    external: ""
  });

  const [subjects, setSubjects] = useState([]);

  const handleChange = (e) => {
    setSubject({
      ...subject,
      [e.target.name]: e.target.value
    });
  };

  const addSubject = () => {

    if (
      !semester ||
      !subject.code ||
      !subject.name ||
      subject.credits === "" ||
      subject.internal === "" ||
      subject.external === ""
    ) {
      alert("Please fill all subject details.");
      return;
    }

    const internal = Number(subject.internal);
    const external = Number(subject.external);

    if (internal < 0 || internal > 40) {
      alert("Internal marks should be between 0 and 40.");
      return;
    }

    if (external < 0 || external > 60) {
      alert("External marks should be between 0 and 60.");
      return;
    }

    const newSubject = {
      code: subject.code,
      name: subject.name,
      credits: Number(subject.credits),
      internal: internal,
      external: external
    };

    setSubjects([...subjects, newSubject]);

    setSubject({
      code: "",
      name: "",
      credits: "",
      internal: "",
      external: ""
    });
  };

  const removeSubject = (index) => {
    const updatedSubjects = subjects.filter(
      (_, i) => i !== index
    );

    setSubjects(updatedSubjects);
  };

  const saveSemester = () => {

    if (!semester) {
      alert("Please select a semester.");
      return;
    }

    if (subjects.length === 0) {
      alert("Please add at least one subject.");
      return;
    }

    const newSemester = {
      semester: Number(semester),
      subjects: subjects
    };

    // Check if semester already exists
    const existingSemester = semesterData.find(
      (item) => item.semester === Number(semester)
    );

    if (existingSemester) {

      const updatedData = semesterData.map((item) => {
        if (item.semester === Number(semester)) {
          return newSemester;
        }

        return item;
      });

      setSemesterData(updatedData);

    } else {

      setSemesterData([
        ...semesterData,
        newSemester
      ]);

    }

    setSubjects([]);

    alert(`Semester ${semester} saved successfully!`);
  };

  const generateMarksheet = () => {

    if (semesterData.length === 0) {
      alert("Please enter and save at least one semester.");
      return;
    }

    navigate("/marksheet");
  };

  return (
    <div className="page">

      <div className="card large-card">

        <h1>Enter Subject Details</h1>

        <p className="subtitle">
          Enter marks and subject information
        </p>

        {/* Semester */}

        <div className="form-group">

          <label>Select Semester</label>

          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option value="">
              -- Select Semester --
            </option>

            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
          </select>

        </div>

        <hr />

        <h2>Add Subject</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Subject Code</label>

            <input
              type="text"
              name="code"
              placeholder="Example: CS101"
              value={subject.code}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Subject Name</label>

            <input
              type="text"
              name="name"
              placeholder="Example: DBMS"
              value={subject.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Credits</label>

            <input
              type="number"
              name="credits"
              placeholder="Example: 4"
              value={subject.credits}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Internal Marks</label>

            <input
              type="number"
              name="internal"
              placeholder="Maximum 40"
              value={subject.internal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>External Marks</label>

            <input
              type="number"
              name="external"
              placeholder="Maximum 60"
              value={subject.external}
              onChange={handleChange}
            />
          </div>

        </div>

        <button
          className="add-btn"
          onClick={addSubject}
        >
          + Add Subject
        </button>

        {/* Subjects added */}

        {subjects.length > 0 && (

          <div className="subjects-section">

            <h2>
              Semester {semester} Subjects
            </h2>

            {subjects.map((item, index) => (

              <div
                className="subject-preview"
                key={index}
              >

                <div>
                  <strong>
                    {item.code}
                  </strong>

                  <p>{item.name}</p>
                </div>

                <div>
                  <span>
                    Credits: {item.credits}
                  </span>
                </div>

                <div>
                  <span>
                    Internal: {item.internal}
                  </span>

                  <span>
                    External: {item.external}
                  </span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => removeSubject(index)}
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

        )}

        {/* Save semester */}

        <button
          className="secondary-btn"
          onClick={saveSemester}
        >
          Save Semester
        </button>

        {/* Previously saved semesters */}

        {semesterData.length > 0 && (

          <div className="saved-section">

            <h2>Saved Semesters</h2>

            {semesterData.map((item) => (

              <div
                className="saved-semester"
                key={item.semester}
              >
                <span>
                  Semester {item.semester}
                </span>

                <span>
                  {item.subjects.length} Subjects
                </span>
              </div>

            ))}

          </div>

        )}

        <button
          className="primary-btn"
          onClick={generateMarksheet}
        >
          Generate Marksheet
        </button>

      </div>

    </div>
  );
}

export default SubjectForm;