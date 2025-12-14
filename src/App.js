import logo from './logo.svg';
import './App.css';
import {useState} from "react";

function App() {
  const [title, setTitle] = useState('Wall-E');
      function handleChange(event) {
        setTitle(event.target.value);
        console.log(event.target.value);
    }
     
    const movies = [
    {title: "Wall-E"},
    {title: "Pulp Fiction"},
    {title: "Matrix"},
    {title: "1670"},];
             
    let message = "";
    if (title.length<5) {
                message = "jest za krotki";
            }
            else if (title.length<10) {
              message = "jest ekstra"
}           
            else {

              message = "jest za dlugi"

                        }   

;                         
    return (

        <div>

            <h1>My favourite movies to watch</h1>
            <ul>{movies.map((movie) => <li key={movie.title}>{movie.title}</li>)}</ul>
            <h2>My favourite movie for today is {title}</h2>
            {title.length > 0 && <div>{message}</div>}
            <div>{message}</div>
            <input type="text" value={title} onChange={handleChange}/>
            <button onClick={() => alert(title)}>Pokaż tytuł filmu</button></div>
              
);
}

export default App;
