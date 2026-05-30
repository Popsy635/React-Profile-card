import { Describe } from "./Describe";
import "./App.css";
import { Card } from "./Card";
import dp1 from "./assets/dp1.jpeg";
import dp2 from "./assets/dp2.jpeg";
import dp3 from "./assets/dp3.jpeg";
import dp5 from "./assets/dp5.jpeg";



const people = [
  { name: "Zion", age: 35, title: "Teacher", imageUrl: dp1 },
  { name: "Joe", age: 20, title: "Reader", imageUrl: dp2 },
  { name: "Popsy", age: 25, title: "Writer", imageUrl: dp3 },
  { name: "Benny", age: 30, title: "Footballer", imageUrl: dp5 },
];

const nameOne = people.map((value, idx) => (
  <Card
    imageUrl={value.imageUrl}
    name={value.name}
    age={value.age}
    title={value.title}
    key={idx}
  />
));


function App() {
  return (
    <>
      <header className="grid grid-cols-2 gap-4">
        {nameOne}

      </header>
    </>
  );
}

export default App;