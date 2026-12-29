import racoon from '../assets/images/not_found.png'
import '../style/notfound.css'

function Notfound({ limpiarFiltros }:{ limpiarFiltros: () => void }){
    return(
        <div className="empty">
                        <p>De momento no hay termos que coincidan con los filtros seleccionados.</p>
                        <img src={racoon} alt="NotFoundProduct" className='empty-image'/> 
                        <button
                            type="button"
                            className="clear-btn"
                            onClick={limpiarFiltros}
                        >
                            Limpiar filtros
                        </button>
                    </div>
    )
}

export default Notfound