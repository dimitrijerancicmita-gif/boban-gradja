const year = new Date().getFullYear();

function Footer(){
    return(
       <>
        <hr id="topFooterHR"></hr>
        <div className="footer">
            <div className="left">
                <h4 id="prviH4">BOBAN D GRADJA D.O.O.</h4>
                <p>Već desetak godina uspevamo da budemo lider u prodaji rezane građe i krovopokrivačkog materijala. Pored maloprodaje bavimo se snabdevanjem velikog broja stovarišta na teritoriji cele Srbije.</p>
                <p>Budite sigurni da posedujemo proizvode najboljeg mogućeg kvaliteta, zato ne oklevajte i pozovite nas!</p>
            </div>

            <div className="mid">
                <h4>KONTAKT INFORMACIJE</h4>
                
                <div className="icon-info">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                    <p>Ljubomira Djikica 42, Radinac 11311 Smederevo, Srbija</p>
                </div>

                <div className="icon-info">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone-icon lucide-phone"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
                    <p>Mobilni: +381 (63) 497 748</p>
                </div>

                <div className="icon-info">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail-icon lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                    <a href="mailto:info@bobangradja.rs">info@bobangradja.rs</a>
                </div>

                <div className="icon-info">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone-call-icon lucide-phone-call"><path d="M13 2a9 9 0 0 1 9 9"/><path d="M13 6a5 5 0 0 1 5 5"/><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
                    <p>Telefon: +381 (26) 415 05 21</p>
                </div>
            </div>

            <div className="right">
                <h4>RADNO VREME</h4>
                <p>Ponedeljak - Petak:      07:00 - 17:00</p>
                <hr></hr>
                <p>Subota:                  07:00 - 17:00</p>
                <hr></hr>
                <p>Nedelja:                 NERADAN DAN</p>
                <hr id="lasthr-footer"></hr>
            </div>
        </div>
       </>
    );
}

export default Footer;