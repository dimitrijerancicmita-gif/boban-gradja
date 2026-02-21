
function box ({slika, text, naslov, link}){
    return(
        <>
            <div className="box">
                <img src={slika} alt="slika" />
                <h2>{naslov}</h2>
                <p>{text}</p>
                <a href={link}>DETALJNIJE</a>
            </div>
        </>
    );
}

export default box