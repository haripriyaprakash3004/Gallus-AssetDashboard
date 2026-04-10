import { HashRouter as Router } from 'react-router-dom';
import Dashboard from './Components/Dashboard.jsx';
import "./App.css";

function App() {
  return (
    <Router>
      <Dashboard />
    </Router>
  );
}

export default App;