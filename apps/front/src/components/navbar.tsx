import cartShop from '../assets/icons/cart-shop.svg'

function navbar(){

    return(
        <nav>
            <div className="navbar">
                <div className="Hydra-name">Hydra</div>
                <div className="navbar-links">
                    <a href="#" className='link'>Termos</a>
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