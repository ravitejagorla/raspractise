import { NavLink } from 'react-router-dom';
import headerStyles from './Header.module.css';

export const Header = () => {
    return (
        <header className={headerStyles.Header}>
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <NavLink to="/" className={headerStyles.logo}>My App</NavLink>

                <nav>
                    <ul className="flex items-center gap-8">
                        <li><NavLink to="/" className={({ isActive }) => isActive ? `${headerStyles.navLink} ${headerStyles.active}` : headerStyles.navLink}>Home</NavLink></li>
                        <li><NavLink to="/about" className={headerStyles.navLink}>About</NavLink></li>
                        <li><NavLink to="/contact" className={headerStyles.navLink}>Contact</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};