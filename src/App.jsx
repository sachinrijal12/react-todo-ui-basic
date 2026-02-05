import AppName from "./components/appname";
import AddData from "./components/add-data";
import Data1 from "./components/data1";
import Data2 from "./components/data2";
import "./App.css";

function App() {
  return (
    <center className="todo-container">
      <AppName />
      <AddData />
      <div className="todo-container2">
        <Data1 />
        <Data2 />
      </div>
    </center>
  );
}

export default App;
