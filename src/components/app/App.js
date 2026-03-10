import './app.css';

import AppHeader from '../appHeader/AppHeader';
import AppInfo from '../appInfo/AppInfo';
import AppFooter from '../appFooter/AppFooter';
import AppCards from '../appCards/AppCards';
import AppProfileMain from '../appProfileMain/AppProfileMain';
import AppProfileRegistration from '../appProfileRegistration/AppProfileRegistration';
import AppLogin from '../appLogin/AppLogin';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {

    return (
        <Router>
          <div className='app'>
            <AppHeader/>
            <main>
              <Routes>
                <Route path='/' element={<AppInfo/>} />
                <Route path='/delivery' element={<AppCards />} />
                <Route path='/profile' element={<AppProfileMain />} />
                <Route path='/registration' element={<AppProfileRegistration/>} />
                <Route path='/login' element={<AppLogin/>} />
              </Routes>
            </main> 
            <AppFooter/>
          </div>
        </Router>
    );
}

export default App;
