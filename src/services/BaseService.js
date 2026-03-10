import useHttp from "../hooks/useHttp";

const BaseService = () => {
    const {loading, error, request, post} = useHttp();

    const _apiBase = 'http://localhost:8000';

    //функция отправлять запрос на сервер
    // const postResource = async (url, data) => {
    //     let res = await fetch(url, {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify(data)
    //     });

    //     if (!res.ok) {
    //         throw new Error(`Could not post ${url}, status: ${res.status}`);
    //     }

    //     return await res.json();
    // }

    //получаем все карты для About
    const getAllCardsAbout = async () => {
        const res = await request(`${_apiBase}/cardsAbout/`);
        return res.map(_transformCardAbout);
    }

    //получаем все карты для меню
    const getAllCardsMenu = async () => {
        const res = await request(`${_apiBase}/cardsMenu/`);
        return res.map(_transformCardMenu);
    }

    //функция получать всех пользователей
    const getAllUsers = async () => {
        const res = await request(`${_apiBase}/users/`);
        return res.map(_transformUser);
    }

    //функция создания пользователя
    const createUser = async (userData) => {
        const res = await post(`${_apiBase}/users/`, {
            ...userData,
            createdAt: new Date().toISOString()
        });
        return _transformUser(res);
    }

    //функция создания заказа
    const createOrder = async (orderData) => {
        const res = await post(`${_apiBase}/orders/`, {
            ...orderData,
            createdAt: new Date().toISOString()
        });
        return _transformOrder(res);
    }

    const _transformCardAbout = (char) => {
        return {
            id: char.id,
            text: char.text
        }
    }

    const _transformCardMenu = (char) => {
        return {
            id: char.id,
            category: char.category,
            name: char.name,
            price: char.price,
            url: char.url,
            description: char.description
        }
    }

    const _transformUser = (user) => {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            password: user.password,
            createdAt: user.createdAt
        }
    }

    const _transformOrder = (order) => {
        return {
            id: order.id,
            phone: order.phone,
            address: order.address,
            notes: order.notes,
            email: order.email,
            name: order.name,
            createdAt: order.createdAt,
            order: order.order,
            price: order.price
        }
    }

    return {request, loading, error, post ,getAllCardsAbout, getAllCardsMenu, createUser, getAllUsers, createOrder};
}

export default BaseService;