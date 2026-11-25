import { reel_Factions } from "../data/Factions";
import { All_Capacite } from "../data/sortilege";
import { type Perso } from "../types/Personages";
import { colorChange } from "./utilis/Current_text_color";
import { Get_bg_color, Get_border_color, Get_text_color } from "./utilis/light-dark_mode";
import type { Capacite } from "../types/sorts";

type All_Props = {
  All_Perso: Perso[];
};

type Single = {
    gamer: Perso
}

export const Capicite_show = ({passif}: {passif: Capacite[]}) => {
    // si il n'y a pas de capacité
    if (passif.length == 0) return
    // si il la capacité n'existe pas dans la liste des capacité
    passif = passif.map((pass) => {if (!pass) {return All_Capacite["PlaceHolder"]}else{return pass}})
    return(
        <div className="px-2 h-full flex flex-row gap-2 justify-center">
            {passif.map((pass)=> (
                <div style={{backgroundColor: `${colorChange(Get_text_color(), {mode:"light", value: 80})}90`}} className="border-2 w-1/3 min-h-full overflow-hidden px-2">
                    <h1 className="text-center text-3xl">{pass.nom}</h1>
                    <div className="mx-auto border-b mb-2 w-1/2"/>
                    <p className="text-[12px]">{pass.desc}</p>
                </div> ))
            }
    </div>
    )
}

export const Single_Perso_Card = ({gamer}: Single) => {
    /* Montre toutes les infos d'un seul personage*/
    return (
    <div style={{color: colorChange(Get_text_color())}} className="whitespace-pre-line flex flex-col h-full">
        <h1 className="text-7xl mb-3">{gamer.nom}</h1><br/>
        <div className="text-left text-2xl ml-5">
            <p className="text-center text-3xl mb-5"> - Faction:<span style={{color: colorChange(reel_Factions[gamer.faction].color, {mode: "light", value: 70})}}> {gamer.faction}</span> type: {gamer.categorie}</p>
            <p className="mb-2">- PV: {gamer.stats.hp}</p>
            <p className="mb-2">- ATT: {gamer.stats.att}</p>
            <p className="mb-2">- DEF: {gamer.stats.def}</p>
            <p className="mb-2">- Déplacement: {gamer.stats.move}  </p>
            <p className="mb-2">- Portée: {gamer.stats.range}</p>
            <p className="mb-2">- Taille: {gamer.stats.taille}m</p>
        {/*Lore: {gamer.histoire}*/}
        </div>
        <div className="h-dvh">
            <Capicite_show passif={gamer.passif}/>
        </div>
        <footer className="h-1/6"></footer>
        {/*Sorts*/}
    </div>
    );
}

export const Solo_card = ({chara}: {chara: Perso}) => {
    return (
        <div>
            {chara.categorie == "Boss"? <img className="hover:scale-130" src={chara.images} alt={chara.nom + " carte"} width={150} height={400} />:<img className="hover:scale-130" src={chara.images} alt={chara.nom + " carte"} width={100} height={350} />}
        </div>
    )
}

export const All_Perso_card = ({All_Perso} :All_Props) => {
    return (
    <div className="">
        {All_Perso.map((Monst)=> (<div style={{borderColor: Get_border_color()}} className= "grid grid-rows-1 pt-4"><div style={{borderColor: Get_border_color()}} className="w-1/2 mx-auto border-5 h-[1px] mb-4" /><Single_Perso_Card gamer={Monst}/></div>))}
    </div>);
}