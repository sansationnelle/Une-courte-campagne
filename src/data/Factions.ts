import type { Faction, True_Faction } from "../types/Personages"
import skelet from "../img/Faction cards/Skelet_card.png"
import slime from "../img/Faction cards/slime_card.png"
import goblin from "../img/Faction cards/goblin_card.png"
import ske_icon from "../img/factions_logo/Skelt_logo.png"
import slime_icon from "../img/factions_logo/Slime_icon.png"
import goblin_icon from "../img/factions_logo/Goblin_icon.png"
import mimic_icon from "../img/factions_logo/mimic_icon.png"
import skelet_meca from "../img/Faction cards/Skelet/mecanique.png"
import { type Page_faction } from "../types/page_intro"
import skelet_boss from "../img/factions_logo/Boss_intro.png"
import skelet_livre from '../img/board_blue.png'
import goblin_boss from "../img/factions_logo/Boss_goblin_intro.png"
import goblin_livre from '../img/board2.png'
import slime_boss from '../img/factions_logo/Boss_slime_intro.png'
import slime_livre from '../img/board_lime.png'
import mimic_livre from '../img/board_mimic.png'
import mimic_boss from '../img/factions_logo/Boss_mimic_intro.png'
import pierre from '../img/board2_pierre.png'
import { Goblin_magie, Skelet_magie, Slime_magie } from "./sortilege"

export const PlaceHolder_page:Page_faction = {
    id: 0,
    faction: "Skelet",
    phrase_intro: "PlaceHolder",
    Boss_img: "PlaceHolder",
    color_bg: "#777777",
    livre_bg: "PlaceHolder",
    description: "Pas de desc",
    Mecanique_txt: "pas de mécanique",
}

export const Skelet_page:Page_faction = {
    id: 1,
    faction: "Skelet",
    phrase_intro: "On va casser des Os",
    Boss_img: skelet_boss,
    color_bg: "#001446",
    livre_bg: skelet_livre,
    description: "On raconte que cette armure appartenait autre fois à un homme si riche et si puissant qu'il contrôlé presque toute les terres. son avidité au pouvoir et à la guerre à eu raison de lui et seul son fière acier resta après sa mort. ses soldats maudits par les actes de leur roi, ils voulaient le pouvoir, ils ont eu la vie éternel au contre coup de n'être que de tas d'os. Depuis ils se passent l'armure de leur ancien souverain pour continuer leur confrontation sans fin.",
    Mecanique_txt: "Quand le skelet de avec l'armure du roi déchu meure, le skelet mis dans le cimetière et l'armure est drop à l'endroit ou le roi déchu est mort.\nSi un skelet va sur la case ou l'armure du roi est, il devient alors le nouveau roi déchu.\n\n\nUn skelet qui meurt devient un tas d'os, avec 2pv et 1def, il ne peut faire aucune action, si ce tas d'os est toujours là après 2 tours, il redevient un skelet",
}

export const Goblin_page:Page_faction = {
    id: 2,
    faction: "Goblin",
    phrase_intro: "Chargé les gablins!",
    Boss_img: goblin_boss,
    color_bg: "#22AA22",
    livre_bg: pierre,
    description: "On raconte que cette armure appartenait autre fois à un homme si riche et si puissant qu'il contrôlé presque toute les terres. son avidité au pouvoir et à la guerre à eu raison de lui et seul son fière acier resta après sa mort. ses soldats maudits par les actes de leur roi, ils voulaient le pouvoir, ils ont eu la vie éternel au contre coup de n'être que de tas d'os. Depuis ils se passent l'armure de leur ancien souverain pour continuer leur confrontation sans fin.",
    Mecanique_txt: "PLACEHOLDER",
}

export const Slime_page:Page_faction = {
    id: 3,
    faction: "Slime",
    phrase_intro: "Blurp Bloop Bloop!",
    Boss_img: slime_boss,
    color_bg: "#115511",
    livre_bg: slime_livre,
    description: "On raconte que cette armure appartenait autre fois à un homme si riche et si puissant qu'il contrôlé presque toute les terres. son avidité au pouvoir et à la guerre à eu raison de lui et seul son fière acier resta après sa mort. ses soldats maudits par les actes de leur roi, ils voulaient le pouvoir, ils ont eu la vie éternel au contre coup de n'être que de tas d'os. Depuis ils se passent l'armure de leur ancien souverain pour continuer leur confrontation sans fin.",
    Mecanique_txt: "PLACEHOLDER",
}

export const Mimic_page:Page_faction = {
    id: 4,
    faction: "Mimic",
    phrase_intro: "Tu es moi, non, je suis toi!",
    Boss_img: mimic_boss,
    color_bg: "#FBB953",
    livre_bg: mimic_livre,
    description: "PLACEHOLDER",
    Mecanique_txt: "PLACEHOLDER",
}

export const reel_Factions:Record<Faction, True_Faction>  = {
    "Skelet": {
        id: 1,
        nom: "Skelet",
        color: "#001446",
        card: skelet,
        icon: ske_icon,
        img_mecanique: skelet_meca,
        sorts: Skelet_magie,
        page: Skelet_page,
    },
    "Goblin": {
        id: 2,
        nom: "Goblin",
        color: "#22AA22",
        card: goblin,
        icon: goblin_icon,
        img_mecanique: "PlaceHolder",
        sorts: Goblin_magie,
        page: Goblin_page,
    },
    "Slime": {
        id: 3,
        nom: "Slime",
        color: "#115511",
        card: slime,
        icon: slime_icon,
        img_mecanique: "PlaceHolder",
        sorts: Slime_magie,
        page: Slime_page,
    },
    "Mimic" :{
        id: 4,
        nom: "Mimic",
        color: "#FBB953",
        card: "PlaceHolder",
        icon: mimic_icon,
        img_mecanique: "PlaceHolder",
        sorts: [],
        page: Mimic_page,
    },
    "Humain": {
        id: 5,
        nom: "Humain",
        color: "#666666",
        card: "PlaceHolder",
        icon: "PlaceHolder",
        img_mecanique: "PlaceHolder",
        sorts: [],
        page: PlaceHolder_page,
    },
}