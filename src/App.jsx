import { useState } from 'react'
import './App.css'


function App() {
  const [person, setPerson] = useState({
    firstName: "Cloud",
    lastName: "Strife",
    email: "example@gmail.com",
    phoneNumber: "123-456-78910"
  });

  const [school, setSchool] = useState({
    schoolName: "Midgar University",
    schoolMajor: "Swordsman",
    startYear: "2015",
    endYear: "2019"
  });

  const [company, setCompany] = useState({
    companyName: "Shinra",
    companyJob: "Soldier",
    jobDetails: "",
    startYear: "2021",
    endYear: "2026"
  });

  return (
    <>
      <section id="center">
        <h1>General Information</h1>

        <label>
          First Name:
          <input
            type="text"
            value={person.firstName}
            onChange={(e) =>
              setPerson((prevPerson) => ({
                ...prevPerson,
                firstName: e.target.value
              }))
            }
          />
        </label>

        <label>
          Last Name:
          <input
            type="text"
            value={person.lastName}
            onChange={(e) =>
              setPerson((prevPerson) => ({
                ...prevPerson,
                lastName: e.target.value
              }))
            }
          />
        </label>

        <label>
          E-mail:
          <input
            type="email"
            value={person.email}
            onChange={(e) =>
              setPerson((prevPerson) => ({
                ...prevPerson,
                email: e.target.value
              }))
            }
          />
        </label>

        <label>
          Phone Number:
          <input
            type="tel"
            value={person.phoneNumber}
            onChange={(e) =>
              setPerson((prevPerson) => ({
                ...prevPerson,
                phoneNumber: e.target.value
              }))
            }
          />
        </label>
      </section>

      <section id="preview">
        <h1>{person.firstName} {person.lastName}</h1>
        <p>{person.email}</p>
        <p>{person.phoneNumber}</p>

        <h2>{school.schoolName}</h2>
        <p>{school.schoolMajor}</p>
        <p>{school.startYear} - {school.endYear}</p>

        <h2>{company.companyName}</h2>
        <p>{company.companyJob}</p>
        <p>{company.jobDetails}</p>
        <p>{company.startYear} - {company.endYear}</p>
      </section>

      <section id="next-steps">
        <h1>Educational Experience</h1>

        <label>
          School:
          <input
            type="text"
            value={school.schoolName}
            onChange={(e) =>
              setSchool((prevSchool) => ({
                ...prevSchool,
                schoolName: e.target.value
              }))
            }
          />
        </label>

        <label>
          Major:
          <input
            type="text"
            value={school.schoolMajor}
            onChange={(e) =>
              setSchool((prevSchool) => ({
                ...prevSchool,
                schoolMajor: e.target.value
              }))
            }
          />
        </label>

        <label>
          Start of Study:
          <input
            type="number"
            value={school.startYear}
            onChange={(e) =>
              setSchool((prevSchool) => ({
                ...prevSchool,
                startYear: e.target.value
              }))
            }
          />
        </label>

        <label>
          End of Study:
          <input
            type="number"
            value={school.endYear}
            onChange={(e) =>
              setSchool((prevSchool) => ({
                ...prevSchool,
                endYear: e.target.value
              }))
            }
          />
        </label>
      </section>

      <section id="social">
        <h1>Practical Experience</h1>

        <label>
          Company name:
          <input
            type="text"
            value={company.companyName}
            onChange={(e) =>
              setCompany((prevCompany) => ({
                ...prevCompany,
                companyName: e.target.value
              }))
            }
          />
        </label>

        <label>
          Job Title:
          <input
            type="text"
            value={company.companyJob}
            onChange={(e) =>
              setCompany((prevCompany) => ({
                ...prevCompany,
                companyJob: e.target.value
              }))
            }
          />
        </label>

        <label>
          Job Description:
          <textarea
            type="text"
            value={company.jobDetails}
            onChange={(e) =>
              setCompany((prevCompany) => ({
                ...prevCompany,
                jobDetails: e.target.value
              }))
            }
          />
        </label>

        <label>
          Start Year:
          <input
            type="number"
            value={company.startYear}
            onChange={(e) =>
              setCompany((prevCompany) => ({
                ...prevCompany,
                startYear: e.target.value
              }))
            }
          />
        </label>

        <label>
          End Year:
          <input
            type="number"
            value={company.endYear}
            onChange={(e) =>
              setCompany((prevCompany) => ({
                ...prevCompany,
                endYear: e.target.value
              }))
            }
          />
        </label>
      </section>
    </>
  );
}

export default App
