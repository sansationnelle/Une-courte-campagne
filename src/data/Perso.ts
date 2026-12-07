import type {Perso} from "../types/Personages"
import skelet from "../img/factions_logo/Skelt_logo.png"
import armure_du_roi from "../img/Faction cards/Skelet/SK_B1_RoiDechu.png"
import sk_epee from "../img/Faction cards/Skelet/SK_T1_Skepee.png"
import sk_arc from "../img/Faction cards/Skelet/SK_T2_Skarc.png"
import sk_magie from "../img/Faction cards/Skelet/SK_T3_Skadabra.png"

import gb_Boss from "../img/Faction cards/Goblin/Boss_goblin.png"
import gb_mineur from "../img/Faction cards/Goblin/GB_T2_Mineur.png"
import gb_bouliste from "../img/Faction cards/Goblin/GB_T1_Bouliste.png"

import sli_Boss from "../img/Faction cards/Slime/Boss_slime_intro.png"
import sli_glups from "../img/Faction cards/Slime/SL_T1_Gloops_jt.png"
import sli_sloops from "../img/Faction cards/Slime/SL_T2_Swomp_jt.png"
import sli_swaps from "../img/Faction cards/Slime/SL_T3_Swamp_jt.png"

import mimic_Boss from "../img/Faction cards/mimic/maitre.png"
import mimic_armoire from "../img/Faction cards/mimic/larmoyant.png"
import mimic_chandelier from "../img/Faction cards/mimic/chandelier.png"
import { All_Capacite } from "./sortilege"

export const All_CHaracters: Perso[] = [
  {
    id: 1,
    nom: "Goblin",
    categorie: "Boss",
    faction: "Goblin",
    images: gb_Boss,
    passif: [All_Capacite["Fan de Roche"]],
    stats: {att: 5, def: 3, hp: 7, move: 5, range: 3, taille: 5},
  },
  {
    id: 2,
    nom: "Bouliste",
    categorie: "Troupe",
    faction: "Goblin",
    images: gb_bouliste,
    passif: [All_Capacite["Pierre qui Roule"],All_Capacite["Recule de Roche"],All_Capacite["Martir de Roche"]],
    stats: {att: 1, def: 5, hp: 2, move: 2, range: 4, taille: 3}
  },
  {
    id: 3,
    nom: "Mineur",
    categorie: "Troupe",
    faction: "Goblin",
    images: gb_mineur,
    passif: [All_Capacite["Minage"]],
    stats: {att: 3, def: 2, hp: 3, move: 5, range: 2, taille: 3}
  },
  {
    id: 4,
    nom: "Slime Cube",
    categorie: "Boss",
    faction: "Slime",
    images: sli_Boss,
    passif: [All_Capacite["Famine"], All_Capacite["Satité"]],
    stats: {att: 6, def: 4, hp: 9, move: 1, range: 0, taille: 6}
  },
  {
    id: 5,
    nom: "Armure du Roi déchu",
    categorie: "Boss",
    faction: "Skelet",
    images: armure_du_roi,
    passif: [All_Capacite["Héritage"]],
    stats: {att: 4, def: 5, hp: 7, move: 4, range: 1, taille: 6}
  },
  {
    id: 6,
    nom: "sk'épée",
    categorie: "Troupe",
    faction: "Skelet",
    images: sk_epee,
    passif: [All_Capacite["OS-Tilité"]],
    stats: {att: 2, def: 3, hp: 3, move: 4, range: 2, taille: 3}
  },
  {
    id: 7,
    nom: "sk'arc",
    categorie: "Troupe",
    faction: "Skelet",
    images: sk_arc,
    passif: [All_Capacite["OS-Kour"], All_Capacite["OS-Pour Tous"]],
    stats: {att: 3, def: 1, hp: 3, move: 4, range: 6, taille: 3}
  },
  {
    id: 8,
    nom: "sk'adabra",
    categorie: "Troupe",
    faction: "Skelet",
    images: sk_magie,
    passif: [All_Capacite["BOB-OS"]],
    stats: {att: 2, def: 2, hp: 4, move: 4, range: 4, taille: 3}
  },
  {
    id: 9,
    nom: "Glups",
    categorie: "Troupe",
    faction: "Slime",
    images: sli_glups,
    passif: [All_Capacite["Super Glue"]],
    stats: {att: 3, def: 3, hp: 4, move: 3, range: 6, taille: 3}
  },
  {
    id: 10,
    nom: "Sloops",
    categorie: "Troupe",
    faction: "Slime",
    images: sli_sloops,
    passif: [All_Capacite["Pousse Pousse"]],
    stats: {att: 0, def: 2, hp: 2, move: 5, range: 0, taille: 2}
  },
  {
    id: 11,
    nom: "Swaps",
    categorie: "Troupe",
    faction: "Slime",
    images: sli_swaps,
    passif: [All_Capacite["Just swap"]],
    stats: {att: 0, def: 2, hp: 2, move: 3, range: 2, taille: 3}
  },
  {
    id: 12,
    nom: "Maitre de maison",
    categorie: "Boss",
    faction: "Mimic",
    images: mimic_Boss,
    passif: [All_Capacite["Réorganisation"]],
    stats: {att: 4, def: 3, hp: 7, move: 5, range: 4, taille: 5}
  },
  {
    id: 13,
    nom: "L'Armoyant",
    categorie: "Troupe",
    faction: "Mimic",
    images: mimic_armoire,
    passif: [All_Capacite["Chaudes Larmes"]],
    stats: {att: 4, def: 3, hp: 7, move: 5, range: 4, taille: 5}
  },
  {
    id: 14,
    nom: "Cham'Brasier",
    categorie: "Troupe",
    faction: "Mimic",
    images: mimic_chandelier,
    passif: [All_Capacite["Explosion"]],
    stats: {att: 4, def: 3, hp: 7, move: 5, range: 4, taille: 5}
  },
]