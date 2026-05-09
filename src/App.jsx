import IdentityCard from "./components/IdentityCard";
import StatusBar from "./components/StatusBar";
import Tracker from "./components/Tracker";

function App() {
  return (
    <div className="app">
      <h1>Digital Identity Dashboard</h1>

      <IdentityCard
        name="Suman Malik"
        title="Electrical Engineering Student"
        tagline="Learning React"
      />

      <StatusBar />

      <Tracker />
    </div>
  );
}

export default App;