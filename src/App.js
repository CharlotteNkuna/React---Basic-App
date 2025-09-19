import logo from './logo.svg';
import './App.css';
import Profile from './components/Profile';
import Welcome from './components/Welcome';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to React</h1>
        <Profile></Profile>
        <Welcome></Welcome>
      </header>
    </div>
  );
}

export default App;
