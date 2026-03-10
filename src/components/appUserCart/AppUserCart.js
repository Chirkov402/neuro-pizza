import useCart from '../../hooks/useCart';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from 'react-modal';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BaseService from '../../services/BaseService';
import useAuth from '../../hooks/useAuth';

import './appUserCart.css';
import '../appCards/AppCards.css'

const OrderSchema = Yup.object().shape({
	phone: Yup.string()
		.matches(/^\+?[0-9\s\-\(\)]+$/, 'Некорректный номер телефона')
		.min(10, 'Номер телефона слишком короткий')
		.required('Обязательное поле'),
	address: Yup.string()
		.min(10, 'Адрес должен содержать минимум 10 символов')
		.required('Обязательное поле'),
	notes: Yup.string()
		.max(500, 'Слишком длинное сообщение')
});

const AppUserCart = () => {
  	const { cartItems, totalAmount, updateQuantity, clearCart } = useCart()
	const [modalIsOpen, setModalIsOpen] = useState(false);
	const {createOrder} = BaseService();
	const { user, logout } = useAuth();
	const [orderResult, setOrderResult] = useState(null);
	const [serverError, setServerError] = useState('');

	const openModal = () => {
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
		setServerError('');
		setOrderResult(null);
    };

	//функция отправки данных на сервер
	const postSubmit = async (values, { setSubmitting, resetForm }) => {
		setSubmitting(true);

		try {
			const orderValues = {
				...values,
				name: user.name,
				email: user.email,
				order: cartItems,
				price: totalAmount.toFixed(2)
			}

			const result = await createOrder(orderValues);

			setOrderResult({
				success: true,
				orderId: result.id,
				totalAmount: totalAmount,
				customerName: user.name
			});

		} catch (error) {
			if (!error.response?.data?.message) {
				setServerError('Произошла ошибка на стороне сервера. Пожалуйста, попробуйте позднее.');
			}
		} finally {
			setSubmitting(false);
		}
	};

	const initialValues = {
		phone: '',
		address: '',
		notes: ''
	};
	
	if (cartItems.length === 0) {
		return (
			<div className="user__cart">
				<div className="cart__header">
					<h2 className="user__cart-h2">Моя корзина</h2>
				</div>
				<p className="user__cart-empty">Корзина пуста</p>
				<div className="main__article-button">
					<Link to="/delivery" className="btn btn__secondary btn__profile">Купить сейчас</Link>
				</div>
			</div>
		)
	}

	return (
		<div className="user__cart">
			<div className="cart__header">
				<h2 className="user__cart-h2">Моя корзина</h2>
			</div>
			
			<div className="cart__items">
				{cartItems.map(item => (
				<div key={item.id} className="cart__item">
					<img src={item.url} alt={item.name} className="cart__items-image" />
					<div className="cart__items-info">
					<h4 className="cart__items-name">{item.name}</h4>
					<p className="cart__items-description">{item.description}</p>
					<div className="cart__items-price">
						{item.priceWithDiscount}$ × {item.quantity} = 
						<span className="cart__items-total"> {(item.priceWithDiscount * item.quantity).toFixed(2)}$</span>
					</div>
					</div>
					<div className="cart__items-controls">
					<div className="cart__items-quantity">
						<button 
						className="btn btn__secondary" 
						onClick={() => updateQuantity(item.id, item.quantity - 1)}
						>
						-
						</button>
						<span className="quantity">{item.quantity}</span>
						<button 
						className="btn btn__secondary" 
						onClick={() => updateQuantity(item.id, item.quantity + 1)}
						>
						+
						</button>
					</div>
					</div>
				</div>
				))}
			</div>
			
			<div className="cart__footer">
				<div className="cart__total">
				<h3 className="user__cart-empty">Итого с учетом скидки: {totalAmount.toFixed(2)}$</h3>
				</div>
				<button className="btn btn__secondary btn__order" onClick={openModal}>
				Оформить заказ
				</button>
			</div>
			<Modal 
				className="modal__card" 
				overlayClassName="modal__overlay" 
				isOpen={modalIsOpen} 
				onRequestClose={closeModal}
				>
				{orderResult?.success ? (
					<div className="modal__card-success">
						<h3 className="modal__card-h3">Заказ успешно оформлен!</h3>
						<p className="modal__card-p">Номер заказа: {orderResult.orderId}</p>
						<p className="modal__card-p">Сумма: {orderResult.totalAmount}$</p>
						<p className="modal__card-p">Для {orderResult.customerName}</p>
						<button className="btn btn__secondary" onClick={clearCart}>Закрыть</button>
					</div>
				) : (
					<>
						<h2 className="modal__card-h2">Оформление заказа</h2>

						<div className="modal__card-info">
							<h3 className="modal__card-h3">Ваш заказ:</h3>
							{cartItems.map(item => (
							<div key={item.id} className="modal__card-cart">
								<span>{item.name} × {item.quantity}</span>
								<span>{(item.priceWithDiscount * item.quantity).toFixed(2)}$</span>
							</div>
							))}
							<div className="modal__card-total">
							<strong>Итого: {totalAmount.toFixed(2)}$</strong>
							</div>
						</div>

						<Formik
							initialValues={initialValues}
							validationSchema={OrderSchema}
							onSubmit={postSubmit}
						>
							{({ isSubmitting, errors, touched }) => (
								<Form className="form__content">
									
									<div className="form__content-group">
									<label htmlFor="phone" className="form__content-label">
										Номер телефона *
									</label>
									<Field
										type="tel"
										id="phone"
										name="phone"
										className={`form__content-input ${errors.phone && touched.phone ? 'error' : ''}`}
										placeholder="+7 (999) 999-99-99"
									/>
									<ErrorMessage name="phone" component="div" className="error-message" />
									</div>

									<div className="form-group">
									<label htmlFor="address" className="form__content-label">
										Адрес доставки *
									</label>
									<Field
										as="textarea"
										id="address"
										name="address"
										rows="3"
										className={`form__content-input ${errors.address && touched.address ? 'error' : ''}`}
										placeholder="Город, улица, дом, квартира"
									/>
									<ErrorMessage name="address" component="div" className="error-message" />
									</div>

									<div className="form-group">
									<label htmlFor="notes" className="form__content-label">
										Примечания к заказу
									</label>
									<Field
										as="textarea"
										id="notes"
										name="notes"
										rows="3"
										className="form__content-input"
										placeholder="Дополнительные пожелания..."
									/>
									<ErrorMessage name="notes" component="div" className="error-message" />
										{serverError && (
											<div className="form__input-error form__input-error--visible">
												{serverError}
											</div>
										)}
									</div>

									<div className="form__actions">
									<button
										type="button"
										className="btn btn__secondary"
										onClick={closeModal}
										disabled={isSubmitting}
									>
										Отмена
									</button>
									<button
										type="submit"
										className="btn btn__secondary"
										disabled={isSubmitting}
									>
										{isSubmitting ? 'Оформляем...' : 'Подтвердить заказ'}
									</button>
									</div>
								</Form>
							)}
						</Formik>
					</>
				)}
			</Modal>
		</div>
  )
}

export default AppUserCart;