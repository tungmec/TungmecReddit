import { useState } from 'react'
import './App.css';
import { Header } from './component/Header';

function App() {
  const [searchText, setSearchText] = useState('');
  const [tryText, setTryText] = useState('');

  const handleChange =(e) => {
   
    setSearchText(e.target.value);
    setTryText('');

  }

  const handleSearch = (e) => {
   
    setTryText(searchText);
  }

  return (
    <>
      <div className='App'>
          <Header  value={searchText} textChange={handleChange} onSearch={handleSearch} />
          <div className='d1'>
            <h1>Start: {searchText} </h1>
          </div>
          <div className='d2'>
            <h1>End: {tryText} </h1>
          </div>
          
          
      </div>
    
    </>
  )
}

export default App
