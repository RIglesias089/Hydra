import '../style/especiality.css'

function Especiality(){
    return(
        <section>
            <div className='especiality-container'>
                <button type="button" className="especiality-card">
                    <img src="" alt="" className="especiality-image" />
                    <p className="especiality-title">Termos</p>
                </button>
                <button type="button" className="especiality-card">
                    <img src="" alt="" className="especiality-image" />
                    <p className="especiality-title">Uniformes</p>
                </button>
                <button type="button" className="especiality-card">
                    <img src="" alt="" className="especiality-image" />
                    <p className="especiality-title">Estetoscopios</p>
                </button>
            </div>
        </section>
    )
}

export default Especiality;