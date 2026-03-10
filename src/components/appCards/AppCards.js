import { useState, useEffect } from 'react';
import BaseService from '../../services/BaseService';
import Modal from 'react-modal';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import useCart from '../../hooks/useCart';
import { useSelector } from 'react-redux';

import './AppCards.css';
import '../errorMessage/errorMessage.css';

const AppCards = () => {
    const [cards, setCards] = useState([]);
    const {loading, error, getAllCardsMenu} = BaseService();

    useEffect(() => {
        const menuCards = async () => {
            const data = await getAllCardsMenu();
            setCards(data);
        };

        menuCards();
    }, []);

    const renderItems = (items) => {
        return (
            items.map(item => <AppCard key={item.id} id={item.id} 
                name={item.name} price={item.price} url={item.url} 
                description={item.description} />
            )
        )
    }

    const getCategory = (category) => {
        return cards.filter(item => item.category === category);
    }

    const errorMessage = error ? <ErrorMessage/> : null;
    const spinner = loading ? <Spinner/> : null;
    const content = !(loading || error) ?  
                    <section className="main__section-cards">
                        {renderAppCard('Pizza', renderItems(getCategory('pizza')))}
                        {renderAppCard('Закуски', renderItems(getCategory('snacks')))}
                        {renderAppCard('Напитки', renderItems(getCategory('drinks'))) }
                    </section> 
                    : null;

    return (
        <>
            {errorMessage}
            {spinner}
            {content}
        </>
    )
}

const AppCard = ({id, name, price, url, description}) => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const { addToCart } = useCart();
    const discount = useSelector((state) => state.discount.value);

    const priceDiscount = price - ((price * discount) / 100);


    const openModal = () => {
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
    };
    //функция добавления карточки в корзину
    const handleAddToCart = () => {
        addToCart({
            id,
            name,
            price,
            url,
            discount,
            description
        });
        closeModal(); 
    };
    
    return (
        <>
            <li className="main__section--li" onClick={openModal}>
                <img className="main__section-img" src={url} alt={name} />
                <div className="main__section-name">{name} - {price}$</div>
            </li>
            <Modal className="modal__card" overlayClassName="modal__overlay" isOpen={modalIsOpen} onRequestClose={closeModal}>
                <h2 className="modal__card-h2">{name}</h2>
                <img className="modal__card-img" src={url} alt={name} />
                <p className='modal__card-desc'>{description}</p>
                <p className="modal__card-price">Цена с учетом скидки: {priceDiscount}$</p>
                <div className="modal__card-btn">
                    <button className="btn btn__secondary" onClick={closeModal}>Закрыть</button>
                    <button className="btn btn__secondary" onClick={handleAddToCart}>Добавить в корзину</button>
                </div>
            </Modal>
        </>
    )
}

const renderAppCard = (nameSection, element) => {
    return (
        <>
            <h2 className="main__section-h2">{nameSection}</h2>
            <ul className="main__section--ul">
                {element}
            </ul>
        </>
    )
}

export default AppCards;