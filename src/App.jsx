import './App.css';
import FooterComponent from './components/FooterComponent';
import HeaderComponent from './components/HeaderComponent';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import EmployeeComponent from './components/EmployeeComponent';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className='app-container'>
    <BrowserRouter>
      <HeaderComponent />
      <div className='content'>
      <Routes>
        {/* // http://localhost:5177/ */}
        <Route path="/" element={<ListEmployeeComponent />} />

        {/* // http://localhost:5177/employees */}
         <Route path="/employees" element={<ListEmployeeComponent />} />
         {/* // http://localhost:5177/add-employee */}
        <Route path='/add-employee' element = { <EmployeeComponent/>}></Route>

          {/* // http://localhost:5177/edit-employee/1 */}
          <Route path='/edit-employee/:id' element = { <EmployeeComponent/>}></Route>

      </Routes>
      </div>

      <FooterComponent />
    </BrowserRouter>
    </div>
  );
}

export default App;
