import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

import './appProfileRegistration.css';
import '../appProfileMain/appProfileMain.css'
import BaseService from '../../services/BaseService';
import { useNavigate } from 'react-router-dom';

const AppProfileRegistration = () => {
    const {createUser} = BaseService();
    const navigate = useNavigate();

    //валидация для формы
    const validateSchema = Yup.object().shape({
        name: Yup.string()
            .min(2, 'Минимум 2 буквы')
            .max(15, 'Максимум 15 букв')
            .required('Обязательное поле'),
        email: Yup.string().email('Неверный email').required('Обязательное поле'),
        password: Yup.string()
            .min(5, 'Минимум 5 буквы')
            .max(15, 'Максимум 15 букв')
            .required('Обязательное поле'),
    });

    //функция для отправки данных на сервер
    const postSubmit = async (values, { setSubmitting, resetForm }) => {
        setSubmitting(true);

        try {
            await createUser(values);
            resetForm();
            navigate('/profile');
        } catch (error) {
            console.error('Ошибка при создании пользователя:', error); // изменить
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="main__section-profile">
            <Formik
                initialValues={{
                    name: '',
                    email: '',
                    password: '',
                }}
                validationSchema={validateSchema}
                    onSubmit={postSubmit}
            >
                {({ errors, touched }) => (
                    <Form className="form" action="">
                        
                        <div className="form__field-group">
                            <label className="form__label" htmlFor="name">Имя</label>
                            <Field className="form__input" type="text" name="name" />          
                                <div className={`form__input-error ${errors.name && touched.name ? 'form__input-error--visible' : ''}`}>
                                    {errors.name && touched.name ? errors.name : ''}
                                </div>
                        </div>

                        <div className="form__field-group">
                            <label className="form__label" htmlFor="email">Почта</label>
                            <Field className="form__input" type="text" name="email" />
                            <div className={`form__input-error ${errors.email && touched.email ? 'form__input-error--visible' : ''}`}>
                                {errors.email && touched.email ? errors.email : ''}
                            </div>
                        </div>

                        <div className="form__field-group">
                            <label className="form__label" htmlFor="password">Пароль</label>
                            <Field className="form__input" type="password" name="password" />
                            <div className={`form__input-error ${errors.password && touched.password ? 'form__input-error--visible' : ''}`}>
                                {errors.password && touched.password ? errors.password : ''}
                            </div>
                        </div>

                        <button className="btn btn__secondary" type='submit'>Зарегистрироваться</button>
                    </Form>
                )}
            </Formik>
        </section>
    )
}

export default AppProfileRegistration;