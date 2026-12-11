import './App.css'
import { useState } from 'react'

function App() {
  let [page, setPage] = useState("MainPage");
  const handleSubmit = (e) => {
    e.preventDefault();
    const suggestion = e.target[0].value;
    sendSuggestion(suggestion);}
  function sendSuggestion(suggestion){
    fetch(`http://localhost:3000/suggestions/${suggestion}`, {method: 'GET', headers: {'Content-Type': 'application/json'}});}
  function sendEmergency(){
    fetch(``)
  }
  return (
    <>
      <header>
        <h1 className="michroma-regular">Umai Care App</h1>
      </header>
      <div className="App">
        {(page == "MainPage") ? <section className="MainPage Home">
          <img src={`${import.meta.env.BASE_URL}BG4.jpg`} alt="Background" draggable={false}  className="SpaceEquinoxBackground"/>
          <nav className="MainPageNav hover">
            <h1 className="michroma-regular">Emergency</h1>
            <nav id="MainPageNavButtons">
              <button style={{'height':'100px'}} className="michroma-regular" onClick={() => sendEmergency()}>SOS</button>
            </nav>
          </nav>
        </section> : 
        (page == "About") ? <section className="MainPage About">
          <img src={`${import.meta.env.BASE_URL}BG2.jpg`} alt="Background" draggable={false} className="SpaceEquinoxBackground"/>
          <nav className="MainPageNav hover">
            <h1 className="michroma-regular">About us:</h1>
            <nav>
              <p>Our handbuilt smart watch assists cosmonauts' health maintenance on the space mission and after it - in the process of rehabilitation. The first model features modern accelerometer, gyroscope, magnetometer sensors, wifi and bluetooth chips, as well as haptic motors, microphones and speakers. Together, they enable our users to keep the rehabilitational process as efficient as possible during and after space missions.</p>
              <img src={`${import.meta.env.BASE_URL}Watch.png`} alt="SpaceEquinox Watch" draggable={false}/>
            </nav>
            <nav id="MainPageNavButtons">
              <button className="michroma-regular" onClick={() => setPage("MainPage")}>Home</button>
              <button className="michroma-regular" onClick={() => setPage("Contact")}>Contact</button>
            </nav>
          </nav>
        </section> : 
        (page == "Contact") ? <section className="MainPage Contact">
          <img src={`${import.meta.env.BASE_URL}BG3.webp`} alt="Background" draggable={false}  className="SpaceEquinoxBackground"/>
          <nav className="MainPageNav hover">
            <h1 className="michroma-regular">Our Contacts:</h1>
            <p>Our email: spaceequinoxwatch@gmail.com</p>
            <nav style={{"box-shadow": "1px 1px 5px rgba(59, 75, 255, 0.5)"}}>
              <form onSubmit={handleSubmit} style={{"width": "100%", "display": "flex", "justify-content": "space-around"}}>
                <input type="text" placeholder="Enter your suggestions..." style={{"width": "70%"}} name="suggestion"/>
                <input type="submit" value="Submit" className="michroma-regular" style={{"width": "20%", "cursor":"pointer"}}/>
              </form>
            </nav>
            <nav id="MainPageNavButtons">
              <button className="michroma-regular" onClick={() => setPage("MainPage")}>Home</button>
              <button className="michroma-regular" onClick={() => setPage("About")}>About</button>
            </nav>
          </nav>
        </section> : null}
      </div>
      <footer>
        <p>Kazakhstan, 2026</p>
      </footer>
    </>
  )
}

export default App
