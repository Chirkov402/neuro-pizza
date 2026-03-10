import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import BaseService from '../../services/BaseService';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';

import './appInfo.css';
import '../../index.css';

const AppInfo = () => {

    const [cards, setCards] = useState([]);

    const {loading, error, getAllCardsAbout} = BaseService();

    useEffect(() => {
        const aboutCards = async () => {
            const data = await getAllCardsAbout();
            setCards(data);
        };

        aboutCards();
    }, []);

    const errorMessage = error ? <ErrorMessage/> : null;
    const spinner = loading ? <Spinner/> : null;
    const content = !(loading || error) ? <View cards={cards} /> : null;
 
    return (
        <div>
            <section className="main__article">
                <p className="main__article-h2">НейроPIZZA уже здесь!</p>
                <p className="main_article-p">Ваша пицца — это не просто заказ, это точный цифровой запрос. Наша нейросеть в реальном времени анализирует сотни параметров: от идеального баланса теста до маршрута курьера, чтобы каждая коробка, доставленная к вашей двери, была результатом безупречного вычисления. Мы заменили случайность алгоритмами, а ожидание — мгновенной доставкой.</p>
                <p className="main_article-p">Просто откройте приложение. Интуитивный интерфейс, предсказывающий ваши желания, превратит выбор в импульс. Ваш персональный вкусовой профиль помогает нам генерировать уникальные комбинации, которые идеально резонируют с вашими предпочтениями. Это не просто еда — это следующий бит вашего удовольствия, загруженный в реальность.</p>
                <div className="main__article-content">
                    <div className="main__article-button">
                        <Link to="/delivery" className="btn btn__secondary">Купить сейчас</Link>
                    </div>
                </div>
            </section>
            <section className="main__section">
                <h2 className="main__h2">Почему выбирают именно нас?</h2>
                {errorMessage}
                {spinner}
                {content}
            </section>
        </div>
    )
}

const View = ({cards}) => {
    return (
        <>
            {cards.map(card => (
                <div className="main__section-card" key={card.id}>
                    <p>{card.text}</p>
                </div>
            ))}
        </>
    )
}

export default AppInfo;