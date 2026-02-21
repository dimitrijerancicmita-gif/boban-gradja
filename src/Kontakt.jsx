import Partneri from './Partneri.jsx'


function Kontakt(){
    return(
        <>
            <div className="kontakt">
                    <div className="top-kontakt">
                        <h1>Pozovite nas, očekujemo vas!</h1>
                        <p>Boban D. Gradja d.o.o | Stovariste rezane gradje</p>
                        <div className="linija"></div>
                    </div>
                <div className="wrap-top-kontakt">
                    <div className="body-kontakt">
                        <h2>BOBAN D. GRAĐA D.O.O.</h2>
                        <p>Ljubomira Đikića 42, Radinac 11311 Smederevo, Srbija </p>
                        <p>11311 Smederevo, Srbija</p>

                        <p><b>PIB:</b> 105145820</p>
                        <p><b>MB:</b> 20321644</p>

                        <p>E-mail: <a href="mailto:info@bobangradja.rs">info@bobangradja.rs</a></p>
                        <p>E-mail: <a href="mailto:bobangradja@gmail.com">bobangradja@gmail.com</a></p>
                    </div>
               
                    <div className="box-kontakt">
                        <p>Kolarski put 109, Kolari</p>
                        <div className="contact-phones">
                            <p>Telefon: <a href="tel:+381264150520">+381 (26) 415 05 20</a></p>
                            <p>Kancelarija: <a href="tel:+381641275231">+381 (64) 12 75 231</a></p>
                            <p>Bojana Perić: <a href="tel:+38163497796">+381 (63) 49 77 96</a></p>
                            <p>Mila Drašković: <a href="tel:+381694977480">+381 (69) 49 77 480</a></p>
                            <p>Zoran Pantelić: <a href="tel:+38163497766">+381 (63) 49 77 66</a></p>
                            <p>Đurđica: <a href="tel:+381692293927">+381 (69) 22 93 927</a></p>
                        </div>
                    </div>
                </div>

                <Partneri/>
            </div>
        </>
    )
}

export default Kontakt