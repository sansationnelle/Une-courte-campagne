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
        desc: "ajoute +1 ⛊ à chaque Skelet dans un rayon de 3 cases de l’armure du roi déchu.",
        img: def_roy
    },
    {
        id: 2,
        nom: "Gros Os",
        desc: "Retire -1 ⚔︎ à chaque troupe ennemie dans un rayon de 2 cases de l’armure du roi déchu.", 
        img: gros_os
    },
    {
        id: 3,
        nom: "OS'eisme",
        desc: "l’armure du roi déchu frappe le sol et attaque de 4 ⚔︎ tout ennemie(s) à 2 cases ou moins de lui.",
        img: seisme
    },
    {
        id: 4,
        nom: "Rué du Roi",
        desc: "l’armure du roi déchu fonce vers un ennemie à 6 cases ou moins, l’attaque directement avec un jet d’avantage.",
        img: Rue_Roi
    },
    {
        id: 5,
        nom: "Tactique du fémur fuyard",
        desc: "Si engagé, l’armure du roi déchu frappe, se désengage et se deplace de 4 cases en ligne droite. l’ennemie subit -1 ❤︎",
        img: fuyard
    },
    {
        id: 6,
        nom: "Soin d'outre tombe",
        desc: "soigne une troupe \n+1 ❤︎",
        img: soin_tombe
    },
    {
        id: 7,
        nom: "Mauvais jusqu'au Os",
        desc: "gagne +1 ⚔︎ pour chaque tas d’os dans un rayon de 2 cases.",
        img: Mauvais_os
    },
    {
        id: 8,
        nom: "Tu n'Os-rra pas",
        desc: "peut être jouer directement lorsque vous recevez un sort.\ncontre le sort, cette carte est défaussé juste après.",
        img: Osra_pas
    },
    {
        id: 9,
        nom: "Ex-Sk'Ailibur",
        desc: "un Sk’épée gagne une épée légendaire ! il obtient +2 ⚔︎ et +1ᯓ \nsi il est éliminé/devient un tas d’os alors cette carte est défaussé.",
        img: ExSklibur
    },
    {
        id: 10,
        nom: "H'OS-dini",
        desc: "un Sk’adabra peut se téléporter sur une case dans un rayon de 2 cases autour d’une troupe aliée.",
        img: Hdini
    },
    {
        id: 11,
        nom: "Os-t'entatoire",
        desc: "inverse la stat ⚔︎ et ⛊ d’une escouade pendant 1 tour\n(les tas d’os donnent +1⚔︎ à la place de la⛊)",
        img: Ostent
    },
    {
        id: 12,
        nom: "Expl'Os-ion",
        desc: "fait pété un tas d’os. chaque ennemies dans un rayon de 3 cases.\nsubit -1 ❤︎\n le tas d’os est mis au cimetière.",
        img: ExplOSion
    }
]

export const Goblin_magie:Sorts[] = [
    {
        id: 1,
        nom: "Pile de silex",
        desc: "si une pile de roche est détruite elle inflige -1 ❤︎ à l’attaquant si il est dans un rayon de 1 de la pile de roche.",
        img: Pile_de_silex
    },
    {
        id: 2,
        nom: "Voyages Sous-terrain",
        desc: "vos mineurs actif sur le terrain vont sous terre pendant 1 tour. ils ne peuvent ni être engagé, ni être ciblé pendant ce laps de temps.",
        img: Voyage_sous_terrain
    },
    {
        id: 3,
        nom: "Jet de Gravier",
        desc: "réduit la portée d’une unité enemie de 2 pendant 1 tour.",
        img: Jet_de_grav
    },
    {
        id: 4,
        nom: "Gablin Shot",
        desc: "le prochain ennemie que Gablin attaque se fera propulsé à 5 cases en lignes droites.",
        img: Gablin_shot
    },
    {
        id: 5,
        nom: "Effondrement",
        desc: "si proche d’une pile de roche, un mineur peut faire désinvoquer une unité énemie à 5 cases de lui.",
        img: Effondrement
    },
    {
        id: 6,
        nom: "Filon de roche",
        desc: "pendant 1 tour, la pose de pile de roche ne coute pas de PA.",
        img: Filon_de_roche
    },
    {
        id: 7,
        nom: "Armure de Roche",
        desc: "ajoute +2 ⛊ à une unité.\ncoût : 3 🪨",
        img: Armure_de_roche
    },
    {
        id: 8,
        nom: "Ponce Roche",
        desc: "ajoute +2 ᯓ à un bouliste\ncoût : 3 🪨",
        img: Ponce_roche
    },
    {
        id: 9,
        nom: "Réparation de Cailloux",
        desc: "Peut consommé X 🪨 pour soigner chaque pile de roche sur le terrain.",
        img: Rep_cailloux
    },
    {
        id: 10,
        nom: "À la Mine!",
        desc: "gagnez +1 🪨 pour chaque mineur sur le terrain.",
        img: a_la_mine
    },
    {
        id: 11,
        nom: "Tri de Roche",
        desc: "Ré-agencé chaque pile de roche sur le terrain.",
        img: tri_de_roche
    },
    {
        id: 12,
        nom: "Détermination",
        desc: "consommes X 🪨pour ajouter X ⚔︎ à Gablin (max6)\nPour chaque +2 ⚔︎  Gablin perd -1 ᯓ",
        img: undertale
    }
]

export const Slime_magie:Sorts[] = [
    {
        id: 1,
        nom: "Bouclier Visqueux",
        desc: "Quand subit des degat d’un 🔴 ≥ 5 cases\nreduit les DMG de 1",
        img: Bouclier_Vis
    },
    {
        id: 2,
        nom: "Angle Arrondit",
        desc: "Jusqu’a la prochaine fois qu’il Absorbe :\nSlime Cube gagne +1 DPL\ncoût : 3 splorts",
        img: Angle_arroundi
    },
    {
        id: 3,
        nom: "Crachat",
        desc: "un enemie situé à 5 cases d’une troupe subit 2 DMG",
        img: Crachat2
    },
    {
        id: 4,
        nom: "Flasque de Slime",
        desc: "rend confu un ennemie à 3 cases du Slime Cube ",
        img: Flasque_slime
    },
    {
        id: 5,
        nom: "Transmutation",
        desc: "échange la position de Slime Cube avec un swaps à 3 de cases de lui",
        img: Trans
    },
    {
        id: 6,
        nom: "Saut",
        desc: "Au prochain debut de tour\nSilme Cube peut sauter à 3 cases.",
        img: Saut
    },
    {
        id: 7,
        nom: "Slime qui Roule...",
        desc: "Slime Cube gagnge + 2 DPL pour ce tour\ncoût : 2",
        img: Slime_roule
    },
    {
        id: 8,
        nom: "C'est Ciao",
        desc: "Enlève tous les enchantements d’un enemis absorbé",
        img: Ciao
    },
    {
        id: 9,
        nom: "Régurgitment",
        desc: "Quand absorbe un 🔴: peut le recracher à 3 cases\n là où il arrive en zone de 1\n inflige 1 DMG & -1 DPL/1Tour",
        img: Crachat
    },
    {
        id: 10,
        nom: "Dissolution",
        desc: "Désinvoque autant d’unité voulu\nGagne 1 Splort pas unité désinvoquer",
        img: Placeholder
    },
    {
        id: 11,
        nom: "Production",
        desc: "gagne 2 splorts",
        img: Placeholder2
    },
    {
        id: 12,
        nom: "Soin Visqueux",
        desc: "Prochaine fois que le slime Cube Active Saciété il peut consommer son Splort pour soigner une escouade alier de 1 par splort.",
        img: Placeholder3
    },
]

export const All_Capacite: Record<string, Capacite> = {
    "PlaceHolder": {
         id: 0,
        nom: "PlaceHolder",
        desc: "Erreur: Cette capacité n'existe pas"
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
    "Réorganisation": {
        id: 11,
        nom: "Réorganisation",
        desc: "Si une unité allié est à <= 4 cases :\nIl peut être réorganisé"
    },
    "Chaudes Larmes": {
        id: 12,
        nom: "Chaudes Larmes",
        desc: "à la fin du tour chaques armoyant peut attaquer une unité ennemie à porter d'attaque en ligne droite"
    },
    "Explosion": {
        id: 13,
        nom: "Explosion",
        desc: "Le Cham'Brasier peut choisir d'exploser inflige 2 de dégats aux unité ennemie en zone de 2 cases"
    },
    "Famine": {
        id: 14,
        nom: "Famine",
        desc: "s'il se déplace sur un ennemie absorbé:\n- Si une escouade est absorbé elle est renvoyé au cimetière et active la satite\n- Si un Boss est absorbé, active absorption"
    },
    "Satité": {
        id: 15,
        nom: "Satité",
        desc: "s'il tue une unité = +1 splort +1pv pour le boss\ns'il tue un Boss = +2splorts et +2pv pour le Boss\nIl ne peut attaquer que l'absorbé\nIl ne peut absorber qu'une personne à la fois"
    },
    "Super Glue": {
        id: 16,
        nom: "Super Glue",
        desc: "Les glups regurgite du slime collant pour réduire le déplacement de sa cible, lors de l'attaque:\nPour chaque attaque, l'escouade ennemie pert 1 de déplacement pour son prochain tour\nCummulable 3 fois"
    },
}