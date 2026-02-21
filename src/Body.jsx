import React from 'react';
import Box from './box.jsx';
import Partneri from './Partneri.jsx'

function Body() {
  return (
    <>
      <div className="body">
        <div className='top'>
          <h1>REZANA GRAĐA I KROVOPOKRIVAČKI MATERIJAL</h1>
          <p>BOBAN D GRADJA D.O.O. - Smederevo</p>           
          <div className="linija"></div>
        </div>

        <div className="box-container">
          <Box naslov="GREDE" slika="https://bobangradja.rs/wp-content/uploads/2015/02/Rezana-camova-gradja-povoljno-600x300.jpg" link="#" text="Građu režemo u Republici Srpskoj. Kupujemo samo trupce najboljeg kvaliteta. Trupci ne smeju da budu prozukli i da imaju žižak."/>
          <Box naslov="ŠTAFLE" slika="https://bobangradja.rs/wp-content/uploads/2015/02/image-c868bbb7067dc48a64b68d42b6e119a9710d6f5d3e7b4706c0ba1e5966b39310-V-600x300.jpg" link="#" text="Štafle su dimenzija 5×5 i 8×5 a dužine 3m, 4m i 5m. Režu se kao i letva na višelisnatom paraču zbog čega se dobijaju precizne mere i glatka površina štafle."/>
          <Box naslov="LETVE" slika="https://bobangradja.rs/wp-content/uploads/2015/02/20151211_082733-1024x576.jpg" link="#" text="Dimenzije letvi su 5×3 i dužine 2m, 3m, 4m i 5m. Dimenzija podletve je 1,5×5 i dužina 3 i 4m. Letvu režemo u dve klase."/>
          <Box naslov="DASKE 24MM" slika="https://bobangradja.rs/wp-content/uploads/2015/02/daska2.jpg" link="#" text="U ponudi imamo više vrsta: građevinska, prizmirana i stolarska suva bez čvora (ČPČ). Za detaljne informacije o daskama kliknite na sliku."/>
          <Box naslov="FOSNE 48MM" slika="https://bobangradja.rs/wp-content/uploads/2015/02/fosna.jpg" link="#" text="U ponudi imamo više vrsta fosni: građevinska, fosna I klasa i fosna (ČPČ). Za detaljne informacije o fosnama kliknite na sliku."/>
          <Box naslov="BRODSKI POD I LAMPERIJA" slika="https://bobangradja.rs/wp-content/uploads/2015/02/brodskipod-1.jpg" link="#" text="Lamperija 8mm debljine i 9cm širine, lamperija 12mm debljine i 9cm širine ... Za detaljne informacije o proizvodu kliknite na sliku."/>
          <Box naslov="OSB TABLE" slika="https://bobangradja.rs/wp-content/uploads/2015/02/11-big-600x300.jpg" link="#" text="Direktni smo uvoznici OSB tabli, zbog čega smo u mogućnosti da i u maloprodaji imamo najpovoljnije cene na tržištu."/>
          <Box naslov="KROVNE FOLIJE" slika="https://bobangradja.rs/wp-content/uploads/2015/02/tn__MG_0211-600x300.jpg" link="#" text="Folije se koriste da zaštite krovnu konstrukciju od kiše, snega i prašine. Uvozimo 2 vrste folija: poljsku od 95g i austrijsku od 125g."/>
          <Box naslov="TEGOLA" slika="https://bobangradja.rs/wp-content/uploads/2015/02/tegola-mozaika-1_enl-600x300.jpg" link="#" text="Tegolu uvozimo iz Italije iz firme Canadese. To je inače najkvalitetnija i najprodavanija tegola. Uvozimo samo petoslojnu tegolu u I klasi.."/>
          <Box naslov="CREP" slika="https://bobangradja.rs/wp-content/uploads/2015/02/crep-2.jpg" link="#" text="Imamo u ponudi sve vrste crepa različitih proizvođača."/>
          <Box naslov="KROVNI PROZORI" slika="https://bobangradja.rs/wp-content/uploads/2015/02/bottom_bedroom_115946-01-xxl-1280x458.jpg" link="#" text="Kod nas imate veliki izbor Velux krovnih prozora."/>
        </div>

        <Partneri/>
      </div>
    </>
  );
}
export default Body;
