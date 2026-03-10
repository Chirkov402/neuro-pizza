import { useState } from 'react';
import { useSelector } from 'react-redux';
import AppTimer from '../appTimer/AppTimer';

import './appFooter.css';

const AppFooter = () => {
    const [isOnline, setIsOnline] = useState(true);
    const discount = useSelector((state) => state.discount.value);

    return (
        <footer className="footer">
            <div className="footer__status-bar">
                <div className="footer__status-item">
                    <div className="footer__status-label">СТАТУС СИСТЕМЫ</div>
                    <div className="footer__status-value">{isOnline ? 'ОНЛАЙН' : 'ОФЛАЙН'}</div>
                </div>
                <AppTimer isOnline={isOnline} setIsOnline={setIsOnline} />
                <div className="footer__status-item">
                    <div className="footer__status-label">РАЗМЕР ВАШЕЙ СКИДКИ</div>
                    <div className="footer__status-value">{discount}%</div>
                </div>
            </div>
        </footer>
    )
}

export default AppFooter;