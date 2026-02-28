import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/Bottles/Bottles";

const bottlesPromise = fetch("./bottles.json").then((res) => res.json());
// .then((data) => console.log(data));

function App() {
  // const bottles = [
  //   { id: 1, name: "Pink Nike Bottle", price: 250, color: "Pink" },
  //   { id: 2, name: "Pink Nike Bottle", price: 250, color: "Pink" },
  //   { id: 3, name: "Pink Nike Bottle", price: 250, color: "Pink" },
  //   { id: 4, name: "Pink Nike Bottle", price: 250, color: "Pink" },
  // ];

  return (
    <>
      <h1>Buy Awesome Water Bottles</h1>
      <Suspense fallback={<h3>Bottles are Loading...</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
