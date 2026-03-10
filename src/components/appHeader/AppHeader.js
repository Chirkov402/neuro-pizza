import { Link, NavLink } from 'react-router-dom';

import './appHeader.css';

const AppHeader = () => {
    return (
        <header className='app-header'>
            <div className="header__logo">
                <Link className="header__logo-h1" to="/">Нейро</Link>
                <div className="header__logo-pizza">PIZZA</div>
            </div>

            <nav className="header__nav">
                <ul className="header__ul">
                    <li className="header__ul-li"><NavLink style={({ isActive }) => ({color: isActive ? '#00ff41' : 'inherit'})} className="header__ul-a" to="/">Главная</NavLink></li>
                    <li className="header__ul-li"><NavLink style={({ isActive }) => ({color: isActive ? '#00ff41' : 'inherit'})} className="header__ul-a" to="/delivery">Заказать</NavLink></li>
                    <li className="header__ul-li"><NavLink style={({ isActive }) => ({color: isActive ? '#00ff41' : 'inherit'})} className="header__ul-a" to="/profile">Профиль</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}

export default AppHeader;