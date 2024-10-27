import logo from './letterhead.svg';
import './App.css';
import Home from './home';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Home/>
      </header>
    </div>
  );
}

export default App;
