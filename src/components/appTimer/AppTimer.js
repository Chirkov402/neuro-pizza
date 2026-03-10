import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux'; 
import { setDiscount } from '../appDiscount/AppDiscount';

import '../appFooter/appFooter.css';

const AppTimer = ({isOnline, setIsOnline}) => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    const dispatch = useDispatch();
    //функция расчитывает размер скидки
    function calculateDiscount (hours, minutes, seconds) {
        const totalSeconds = 24 * 60 * 60,
            remainingSeconds = hours * 3600 + minutes * 60 + seconds,
            timePercentage = remainingSeconds / totalSeconds,
            minDiscount = 25,
            maxBonusTime = 30;
        
        const timeBonus = Math.round((1 - timePercentage) * maxBonusTime);
        const totalDiscount = Math.min(minDiscount + timeBonus, 55);
        
        return totalDiscount;
    }
    //функция вычисляет остаток рабочего времени
    function calculateTimeLeft () {
        const now = new Date(),
            closeTime = new Date();

        closeTime.setHours(24, 0, 0, 0);

        const difference = closeTime - now;

        if (now > closeTime) {
            setIsOnline(false);
        }

        return {
            hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((difference % (1000 * 60)) / 1000)
        };

    }

    useEffect(() => {
        const updateTimer = () => {
            const newTimeLeft = calculateTimeLeft();
            setTimeLeft(newTimeLeft);

            if (newTimeLeft.hours === 0 && newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
                setIsOnline(false);
            } else if (!isOnline) {
                setIsOnline(true);
            }

            const newDiscount = calculateDiscount(
                newTimeLeft.hours, 
                newTimeLeft.minutes, 
                newTimeLeft.seconds
            );
            dispatch(setDiscount(newDiscount));
        };

        const timer = setInterval(updateTimer, 1000);
        
        updateTimer();
        
        return () => clearInterval(timer);
    }, [isOnline, dispatch])


    function checkStatus (char) {
        return  isOnline == true ? String(char).padStart(2, '0') : '00';
    }

    return(
            <div className="footer__status-item">
                <div className="footer__status-label">Время до закрытия</div>
                <div className="footer__status-value">
                    <span id='hours'>{ checkStatus(timeLeft.hours) }ч.</span>
                    <span id='minutes'>{ checkStatus(timeLeft.minutes) }м.</span>
                    <span id='seconds'>{ checkStatus(timeLeft.seconds) }с.</span>
                </div>
        </div>   
    )   
}

export default AppTimer;