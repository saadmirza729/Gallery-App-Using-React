import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Gallery from "./Components/Gallery";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center  ">
        <h1 className="text-4xl font-bold text-gray-900 my-6">My Gallery</h1>
        <Gallery />
      </div>
    </>
  );
}

export default App;
