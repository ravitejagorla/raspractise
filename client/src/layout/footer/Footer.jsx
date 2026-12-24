import footerStyles from './Footer.module.css';

export const Footer = () => {
    return (
        <footer className={footerStyles.Footer}>
            <div className="mx-auto max-w-7xl px-6 py-8">
                <div className={`${footerStyles.copyright} mt-6 pt-6 text-center`}>
                    <p>© {new Date().getFullYear()} My App. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};