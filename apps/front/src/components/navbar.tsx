import cartShop from '../assets/icons/cart-shop.svg'

function navbar(){

    return(
        <nav>
            <div className="navbar">
                <div className="Hydra">
                <label className="Hydra-name"><a href='/welcome'>Hydra</a></label>
                <a href="#" className='about' >About Us</a>
                </div>
                <div className="navbar-links">
                    <a href="/termos" className='link'>Termos</a>
                    <a href="#" className='link'>Uniformes</a>
                    <a href="#" className='link'>Estetoscopios</a>
                </div>
                <div className='navbar-buttons'>
                    <a href='#' className='link'>¿Cómo reservar?</a>
                    <label  className='purchase-button'><a href='#'><img src={cartShop} alt='Comprar'className='cart-icon'/></a></label>
                </div>
            </div>
        </nav>
    )
}

export default navbar;