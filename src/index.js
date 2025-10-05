import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import ReactDOM from "react-dom/client";
import Counter from "./Components/Counter";
import Person from "./Person";
import Teacher from "./Teacher";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <Counter />
  </React.StrictMode>
);

const teacher = new Teacher("John");
teacher.teach();
teacher.walk();

const person = new Person("Mosh");
person.walk();
