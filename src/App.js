import Square from "./Square";
import Input from "./Input";
import { useState } from "react";

function App() {
  const [colorvalue, setcolorvalue] = useState('');
  const [isDarkText, setIsDarkText] = useState(true);
  return (
    <div className="App">
      <Square
        colorvalue={colorvalue}
        isDarkText={isDarkText}
      />
      <Input
        colorvalue={colorvalue}
        setcolorvalue={setcolorvalue}
        isDarkText={isDarkText}
        setIsDarkText={setIsDarkText}
      />
    </div>
  );
}

export default App;
