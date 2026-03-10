import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import BaseService from "../../services/BaseService";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

import '../appProfileRegistration/appProfileRegistration.css';
import '../appProfileMain/appProfileMain.css';

const AppLogin = () => {
    const {getAllUsers} = BaseService();
    const [serverError, setServerError] = useState(null);
    const navigate = useNavigate();

    const validateSchema = Yup.object().shape({
        email: Yup.string()
            .email('Неверный формат email')
            .required('Обязательное поле'),
        password: Yup.string()
            .min(5, 'Минимум 5 символов')
            .required('Обязательное поле'),
    });

    //функция для входа в профиль
    const userLogin = async (values, { setSubmitting }) => {
        setServerError(null);
        
        try {
            const users = await getAllUsers();
            
            const user = users.find(user => 
                user.email === values.email && user.password === values.password
            );

            if (user) {      
                localStorage.setItem('currentUser', JSON.stringify({
                    id: user.id,
                    name: user.name,
                    email: user.email
                }));
                
                navigate('/profile');
            } else {
                setServerError('Неверный email или пароль');
            }
        } catch (error) {
            setServerError('Ошибка сервера. Попробуйте еще раз.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="main__section-profile">
            <Formik
                initialValues={{
                        email: '',
                        password: '',
                    }}
                validationSchema={validateSchema}
                onSubmit={userLogin}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="form" action="">
                        <div className="form__field-group">
                            <label className="form__label" htmlFor="email">Email</label>
                            <Field className="form__input" type="text" name="email" />
                            <div className={`form__input-error ${errors.email && touched.email ? 'form__input-error--visible' : ''}`}>
                                {errors.email && touched.email ? errors.email : ''}
                            </div>
                        </div>

                        <div className="form__field-group">
                            <label className="form__label" htmlFor="">Password</label>
                            <Field className="form__input" type="password" name="password" />
                            <div className={`form__input-error ${errors.password && touched.password ? 'form__input-error--visible' : ''}`}>
                                {errors.password && touched.password ? errors.password : ''}
                            </div>
                        </div>
                        <div className="form__field-group">
                        {serverError && (
                            <div className={`form__input-error ${errors.password || touched.password ? 'form__input-error--visible' : ''}`}>
                                {serverError}
                            </div>
                        )}
                        </div>
                        <button className="btn btn__secondary" type='submit' disabled={isSubmitting}>{isSubmitting ? 'Вход...' : 'Войти'}</button>
                    </Form>
                )}
            </Formik>
        </section>
    )
}

export default AppLogin;