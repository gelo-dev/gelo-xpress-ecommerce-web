export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-shell footer-inner">
                <a className="font-bold" href="#home">GeloXpress</a>
                <nav aria-label="Footer navigation">
                    <a href="#categories">Categories</a>
                    <a href="#promotions">Promotions</a>
                    <a href="#contact">Contact</a>
                </nav>
                <small>© {new Date().getFullYear()} GeloXpress</small>
            </div>
        </footer>
    )
}
