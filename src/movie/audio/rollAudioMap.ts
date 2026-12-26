import type {Student} from '../types';

// Cue names are relative to public/sfx and omit the .wav extension.
export type RollSound =
  | 'roll/rush' | 'roll/slash' | 'roll/electric' | 'roll/confetti'
  | 'roll/glitch' | 'roll/mechanism' | 'roll/impact'
  | 'christmas_bell' | 'jump_pop' | 'jump_pop_2' | 'jump_pop_3' | 'jump_pop_4'
  | 'star_sparkle' | 'star_sparkle_2' | 'tree_thud' | 'tree_thud_2' | 'whoosh';

export type EntranceAudio = {
  primary: RollSound;
  secondary?: RollSound;
  rate: number;
  gain: number;
  /** First accent, in frames from the start of this entrance at 30 fps. */
  offset: number;
};

const cue = (offset: number, primary: RollSound, rate: number, gain: number, secondary?: RollSound): EntranceAudio =>
  ({offset, primary, secondary, rate, gain});

// The first accent follows the depicted action, independently of roster order.
const accents: Record<string, EntranceAudio> = {
  // Vanguard
  t1_01_parabola_laser_warp: cue(2, 'roll/electric', 1.18, .31, 'roll/rush'),
  t1_03_zigzag_lightning_drop: cue(5, 'roll/electric', .83, .38, 'roll/impact'),
  t1_07_ice_slip_overshoot: cue(7, 'jump_pop_2', 1.17, .42, 'roll/slash'),
  t1_12_dual_orbit_balance: cue(3, 'star_sparkle_2', .91, .38, 'whoosh'),
  t1_16_kunai_smoke_poof: cue(5, 'roll/slash', 1.23, .36, 'tree_thud_2'),
  t1_19_rose_snow_vortex: cue(1, 'star_sparkle', 1.08, .39, 'roll/confetti'),
  t1_24_v_dash_afterimage: cue(0, 'roll/rush', 1.34, .42, 'roll/electric'),
  t1_28_titan_tilt_up: cue(9, 'roll/impact', .78, .39, 'tree_thud'),
  t1_31_banner_plant_drop: cue(8, 'tree_thud_2', .95, .43, 'roll/rush'),
  t1_35_sonic_word_shatter: cue(7, 'roll/slash', .94, .39, 'roll/confetti'),

  // Aegis
  t2_02_aurora_curtain_part: cue(1, 'christmas_bell', 1.11, .32, 'star_sparkle_2'),
  t2_04_giant_snowball_burst: cue(9, 'roll/confetti', .79, .38, 'roll/impact'),
  t2_05_hex_mirror_flip: cue(5, 'star_sparkle_2', 1.24, .36, 'roll/slash'),
  t2_06_triple_spike_dodge: cue(2, 'roll/slash', 1.32, .33, 'jump_pop_3'),
  t2_14_giftbox_confetti_pop: cue(8, 'roll/confetti', 1.11, .4, 'jump_pop_4'),
  t2_22_superhero_ground_slam: cue(11, 'roll/impact', .92, .42, 'tree_thud_2'),
  t2_26_warm_lantern_bloom: cue(4, 'christmas_bell', .84, .34, 'star_sparkle'),
  t2_33_hex_shield_glint: cue(4, 'roll/electric', 1.04, .33, 'star_sparkle_2'),
  t2_37_triple_hop_starburst: cue(10, 'jump_pop_4', 1.18, .44, 'roll/confetti'),

  // Sky raid
  t3_08_sky_glider_swoop: cue(0, 'whoosh', 1.19, .42, 'roll/rush'),
  t3_10_cross_slash_split: cue(3, 'roll/slash', .86, .39, 'roll/electric'),
  t3_11_snowboard_360_spray: cue(2, 'roll/rush', .81, .4, 'roll/confetti'),
  t3_17_radar_lockon_zoom: cue(6, 'roll/glitch', 1.25, .32, 'star_sparkle_2'),
  t3_18_tactical_holo_crown: cue(3, 'star_sparkle', .98, .37, 'roll/glitch'),
  t3_21_antigravity_float_land: cue(1, 'whoosh', .91, .36, 'star_sparkle'),
  t3_29_calligraphy_ribbon_reveal: cue(2, 'star_sparkle_2', 1.06, .41, 'roll/rush'),
  t3_32_lens_crack_punch: cue(7, 'roll/impact', 1.09, .41, 'roll/slash'),
  t3_34_terminal_glitch_drones: cue(0, 'roll/glitch', .88, .37, 'roll/electric'),

  // Time breaker
  t4_09_twin_gears_part: cue(0, 'roll/mechanism', .77, .4, 'tree_thud'),
  t4_13_iris_shutter_open: cue(4, 'roll/mechanism', 1.32, .36, 'roll/slash'),
  t4_15_sixpack_golden_pillar: cue(5, 'roll/impact', .96, .39, 'star_sparkle'),
  t4_20_golden_scroll_unroll: cue(1, 'roll/rush', .97, .38, 'christmas_bell'),
  t4_23_flying_pages_halo: cue(1, 'roll/confetti', 1.23, .31, 'whoosh'),
  t4_25_rune_ring_converge: cue(7, 'star_sparkle', 1.21, .39, 'roll/electric'),
  t4_27_golden_bell_ripple: cue(4, 'christmas_bell', .97, .45, 'roll/rush'),
  t4_30_wireframe_construct: cue(1, 'roll/glitch', 1.12, .33, 'roll/mechanism'),
  t4_36_time_lever_spotlight: cue(6, 'roll/mechanism', .96, .39, 'roll/impact'),
};

export function buildRollAudioMap(students: Student[]): Record<string, EntranceAudio> {
  const entries: Record<string, EntranceAudio> = {};
  for (const {entranceAnimation: {id}} of students) {
    if (!Object.hasOwn(accents, id)) throw new Error('Missing entrance sound for ' + id);
    if (Object.hasOwn(entries, id)) throw new Error('Duplicate entrance sound for ' + id);
    entries[id] = accents[id];
  }
  if (students.length !== 37 || Object.keys(accents).length !== students.length) {
    throw new Error('CharacterRoll11A1 requires exactly one cue per student.');
  }
  return entries;
}
