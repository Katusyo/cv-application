import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function Person () {
  const [person, setPerson] = useState({
    firstName: "Cloud",
    lastName: "Strife"
    email: "example@gmail.com"
    phoneNumber: "123-456-78910"
  });
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>General Information</h1>
          <p>
            Name, email, and phone number
          </p>
        </div>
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

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Educational Experience</h2>
          <p>School names, title of study, and date of study</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Practical Experience</h2>
          <p>Company names, position titles, responsibilities, and date at the company</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                Submit CV
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Save CV
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                Edit CV
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Delete CV
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
