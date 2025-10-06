import logo from "./logo.svg";
import "./App.css";

import GestionDron from './GestionDron.jsx';

function App() {


  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <a className="App-link" target="_blank" rel="noopener noreferrer" />


    <GestionDron />
      </header>
    </div>
  );
}

export default App;
