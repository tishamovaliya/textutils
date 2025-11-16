import './App.css';
import About from './Component/About';
import Navbar from './Component/Navbar';
import Textform from './Component/Textform';
import React, {useState} from 'react';

function App() {
  const [mode, setMode] = useState('light'); 

  const togglemode = () => {
    if (mode === 'light'){
    setMode('dark');
    document.body.style.backgroundColor = 'rgb(33 37 41)';
    document.body.style.color = 'white';
  }
  else{
    setMode('light');
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'rgb(33 37 41)';
  }
}

  return (
    <><div className={`text-${mode === 'light' ? 'dark' : 'light'}`}>
      <Navbar title="Textutils" about= "About" mode={mode} togglemode={togglemode}/>
      </div>
      <div className="container my3">
      <Textform heading="Enter the text to analyze below!" mode={mode}/> 
      </div>
      {/* <About/> */}
    </>
  );
}

export default App;
