import useAuth from '../../hooks/useAuth';
import AppUserCart from '../appUserCart/AppUserCart';

const AppProfileMain = () => {

    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
    };

    if (!user) {
        return (
            <section className="main__section-profile">
                <div className="form">
                    <h2 className="profile__section-h2">Вы не авторизованы</h2>
                    <a href="/login" className="btn btn__secondary">Войти</a>
                    <a href="/registration" className="btn btn__secondary">Зарегистрироваться</a>
                </div>
            </section>
        );
    }

    return (
        <section className="main__section-profile">
            <div className="profile__section">
                <h2 className="profile__section-h2">Добро пожаловать, {user.name}!</h2>
                <p className="profile__section-p">Email: {user.email}</p>
                <AppUserCart/>
                <button 
                    className="btn btn__secondary btn__profile" 
                    onClick={handleLogout}
                >
                    Выйти
                </button>
            </div>
        </section>
    );
};

export default AppProfileMain;