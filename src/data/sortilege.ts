import type { Capacite, Sorts } from "../types/sorts";
// Skelet
import def_roy from "../img/Sorts/Skelet/defence_royale.png"
import gros_os from "../img/Sorts/Skelet/Gros_os.png"
import seisme from "../img/Sorts/Skelet/OS_eisme.png"
import Rue_Roi from "../img/Sorts/Skelet/rue_du_roi.png"
import fuyard from "../img/Sorts/Skelet/Tactique_du_femur_fuyard.png"
import soin_tombe from "../img/Sorts/Skelet/Soin_d_outre_tombe.png"
import Mauvais_os from "../img/Sorts/Skelet/Mauvais_jusqu_au_os.png"
import Osra_pas from "../img/Sorts/Skelet/tu_m_os_rra_pas.png"
import ExSklibur from "../img/Sorts/Skelet/Ex_Sk_alibur.png"
import Hdini from "../img/Sorts/Skelet/H_Os_dini.png"
import Ostent from "../img/Sorts/Skelet/Os_t_entatoire.png"
import ExplOSion from "../img/Sorts/Skelet/Expl_Os_ion.png"
//Goblin
import Pile_de_silex from "../img/Sorts/Goblin/Pile_de_silex.png"
import Voyage_sous_terrain from "../img/Sorts/Goblin/Voyage_Sous_terrain.png"
import Jet_de_grav from "../img/Sorts/Goblin/Jet_de_Gravier.png"
import Gablin_shot from "../img/Sorts/Goblin/Gablin_Shot.png"
import Effondrement from "../img/Sorts/Goblin/Effondrement.png"
import Filon_de_roche from "../img/Sorts/Goblin/Filon_de_roche.png"
import Armure_de_roche from "../img/Sorts/Goblin/Armure_de_Roche.png"
import Ponce_roche from "../img/Sorts/Goblin/Ponce_Roche.png"
import Rep_cailloux from "../img/Sorts/Goblin/reparation_de_cailloux.png"
import a_la_mine from "../img/Sorts/Goblin/a_la_mine.png"
import tri_de_roche from "../img/Sorts/Goblin/Tri_de_roche.png"
import undertale from "../img/Sorts/Goblin/Determination.png"
// Slime
import Bouclier_Vis from "../img/Sorts/Slime/Bouclier_Visqueux.png"
import Angle_arroundi from "../img/Sorts/Slime/Angle_Arrondit.png"
import Flasque_slime from "../img/Sorts/Slime/Flasque_de_slime.png"
import Trans from "../img/Sorts/Slime/Transmutation.png"
import Saut from "../img/Sorts/Slime/Saut.png"
import Slime_roule from "../img/Sorts/Slime/Slime_qui_roule.png"
import Ciao from "../img/Sorts/Slime/c_est_ciao.png"
import Crachat from "../img/Sorts/Slime/Crachat.png"
import Crachat2 from "../img/Sorts/Slime/Crachat2.png"
import Placeholder from "../img/Sorts/Slime/PlaceHolder.png"
import Placeholder2 from "../img/Sorts/Slime/PlaceHolder2.png"
import Placeholder3 from "../img/Sorts/Slime/PlaceHolder3.png"

export const Skelet_magie:Sorts[] = [
    {
        id: 1,
        nom: "Défence Royale",
        img: def_roy
    },
    {
        id: 2,
        nom: "Gros Os",
        img: gros_os
    },
    {
        id: 3,
        nom: "OS'eisme",
        img: seisme
    },
    {
        id: 4,
        nom: "Rué du Roi",
        img: Rue_Roi
    },
    {
        id: 5,
        nom: "Tactique du fémur fuyard",
        img: fuyard
    },
    {
        id: 6,
        nom: "Soin d'outre tombe",
        img: soin_tombe
    },
    {
        id: 7,
        nom: "Mauvais jusqu'au Os",
        img: Mauvais_os
    },
    {
        id: 8,
        nom: "Tu n'Os-rra pas",
        img: Osra_pas
    },
    {
        id: 9,
        nom: "Ex-Sk'Ailibur",
        img: ExSklibur
    },
    {
        id: 10,
        nom: "H'OS-dini",
        img: Hdini
    },
    {
        id: 11,
        nom: "Os-t'entatoire",
        img: Ostent
    },
    {
        id: 12,
        nom: "Expl'Os-ion",
        img: ExplOSion
    }
]

export const Goblin_magie:Sorts[] = [
    {
        id: 1,
        nom: "Pile de silex",
        img: Pile_de_silex
    },
    {
        id: 2,
        nom: "Voyages Sous-terrain",
        img: Voyage_sous_terrain
    },
    {
        id: 3,
        nom: "Jet de Gravier",
        img: Jet_de_grav
    },
    {
        id: 4,
        nom: "Gablin Shot",
        img: Gablin_shot
    },
    {
        id: 5,
        nom: "Effondrement",
        img: Effondrement
    },
    {
        id: 6,
        nom: "Filon de roche",
        img: Filon_de_roche
    },
    {
        id: 7,
        nom: "Armure de Roche",
        img: Armure_de_roche
    },
    {
        id: 8,
        nom: "Ponce Roche",
        img: Ponce_roche
    },
    {
        id: 9,
        nom: "Réparation de Cailloux",
        img: Rep_cailloux
    },
    {
        id: 10,
        nom: "À la Mine!",
        img: a_la_mine
    },
    {
        id: 11,
        nom: "Tri de Roche",
        img: tri_de_roche
    },
    {
        id: 12,
        nom: "Détermination",
        img: undertale
    }
]

export const Slime_magie:Sorts[] = [
    {
        id: 1,
        nom: "Bouclier Visqueux",
        img: Bouclier_Vis
    },
    {
        id: 2,
        nom: "Angle Arrondit",
        img: Angle_arroundi
    },
    {
        id: 3,
        nom: "Crachat2",
        img: Crachat2
    },
    {
        id: 4,
        nom: "Flasque de Slime",
        img: Flasque_slime
    },
    {
        id: 5,
        nom: "Transmutation",
        img: Trans
    },
    {
        id: 6,
        nom: "Saut",
        img: Saut
    },
    {
        id: 7,
        nom: "Slime qui Roule...",
        img: Slime_roule
    },
    {
        id: 8,
        nom: "C'est Ciao",
        img: Ciao
    },
    {
        id: 9,
        nom: "Crachat",
        img: Crachat
    },
    {
        id: 10,
        nom: "PlaceHolder",
        img: Placeholder
    },
    {
        id: 11,
        nom: "PlaceHolder2",
        img: Placeholder2
    },
    {
        id: 12,
        nom: "PlaceHolder3",
        img: Placeholder3
    },
]

export const All_Capacite: Record<string, Capacite> = {
    "PlaceHolder": {
         id: 0,
        nom: "PlaceHolder",
        desc: "Erreur: Ce sort n'existe pas"
    },
    "Héritage" : {
        id: 1,
        nom: "Héritage",
        desc: "Lorsque PV = 0 devient armure du roi déchu"
    },
    "OS-Tilité": {
        id: 2,
        nom: "OS-Tilité",
        desc: "Par tas d'os <= 2 cases\nLe Boss gagne 1 de déplacement et 1 de defense"
    },
    "OS-Kour": {
        id: 3,
        nom: "OS-Kour",
        desc: "a la fin du tour:\nLe Boss peut se déplacer de 3"
    },
    "OS-Pour Tous": {
        id: 4,
        nom: "OS-Pour Tous",
        desc: "Si plusieurs Sk'ark peuvent attaquer la même cible:\nIls peuvent faire un jet d'attaque commun."
    },
    "BOB-OS": {
        id: 5,
        nom: "BOB-OS",
        desc: "Il peut lancer 1 sort pour 2PA le sort est lancer par l'un des 2 sk'adabra\n\nMini Boule de feu\nInflige 1 d'attaque à une unité enemie en zone de 1.\nMini Chaine éclair\ninflige 1 d'att à une unité ennemie\npuis 1 d'att 2 case plus loin\npuis 1 d'att 2 case plus loin\nPS: ne peut pas attaquer 2 fois la même cible"
    },
    "Fan de Roche": {
        id: 6,
        nom: "Fan de Roche",
        desc: "Par pile de roche <= 2 cases:\n+1 d'attaque\nPar Grosse pile de roche <= 4 cases\n+1 de defense"
    },
    "Pierre qui Roule": {
        id: 7,
        nom: "Pierre qui Roule",
        desc: "Lorsqu'il attaque: se déplace jusqu'à la case ennemie\nPar cases parcourue: +1 d'attaque jusqu'à la fin du tour puis devient confus."
    },
    "Recule de Roche": {
        id: 8,
        nom: "Recule de Roche",
        desc: "Lorsqu'il est attaqué se propulse"
    },
    "Martir de Roche": {
        id: 9,
        nom: "Martir de Roche",
        desc: "Lorsqu'il meurt devient une Grosse Pile de Roche"
    },
    "Minage": {
        id: 10,
        nom: "Minage",
        desc: "Au lieu de se déplacer il peut:\n- Miner une roche pour son escouade\n- Poser une Pile de Roche à 2 cases pour 3 roches\n- Soit si unité <= 2 cases d'une Pille de Roche, il peut se désinvoquer\nGablin pourra de nouveau l'invoquer"
    },
}