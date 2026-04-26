// --------------------
// WORD DATA
// --------------------
const wordSets = {
  controlled_or: [
    { word: "fort", parts: ["f", "or", "t"], image: "zimages/controlledr_or/fort" },
    { word: "porch", parts: ["p", "or", "ch"], image: "zimages/controlledr_or/porch" },
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/controlledr_or/short" },
    { word: "sport", parts: ["sp", "or", "t"], image: "zimages/controlledr_or/sport" },
    { word: "stork", parts: ["st", "or", "k"], image: "zimages/controlledr_or/stork" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/controlledr_or/storm" },
    { word: "sword", parts: ["s", "w", "or", "d"], image: "zimages/controlledr_or/sword" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/controlledr_or/thorn" },

    // -------------------------
    // ⭐ NEW WORDS — OR
    // -------------------------
    { word: "corn", parts: ["c", "or", "n"], image: "zimages/controlledr_or/corn" },              // new word
    { word: "fork", parts: ["f", "or", "k"], image: "zimages/controlledr_or/fork" },              // new word
    { word: "horn", parts: ["h", "or", "n"], image: "zimages/controlledr_or/horn" },              // new word
    { word: "north", parts: ["n", "or", "th"], image: "zimages/controlledr_or/north" },          // new word
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/controlledr_or/torch" },          // new word
    { word: "torn", parts: ["t", "or", "n"], image: "zimages/controlledr_or/torn" },              // new word
    { word: "worn", parts: ["w", "or", "n"], image: "zimages/controlledr_or/worn" },              // new word
    { word: "pork", parts: ["p", "or", "k"], image: "zimages/controlledr_or/pork" },              // new word
    { word: "cord", parts: ["c", "or", "d"], image: "zimages/controlledr_or/cord" },              // new word
    { word: "sort", parts: ["s", "or", "t"], image: "zimages/controlledr_or/sort" },              // new word
    { word: "snort", parts: ["sn", "or", "t"], image: "zimages/controlledr_or/snort" },          // new word
    { word: "stormy", parts: ["st", "or", "m", "y"], image: "zimages/controlledr_or/stormy" },   // new word

    // -------------------------
    // ⭐ EXTRA NEW WORDS — OR
    // -------------------------
    { word: "born", parts: ["b", "or", "n"], image: "zimages/controlledr_or/born" }, // new word
    { word: "form", parts: ["f", "or", "m"], image: "zimages/controlledr_or/form" }, // new word
    { word: "story", parts: ["st", "or", "y"], image: "zimages/controlledr_or/story" }, // new word
    { word: "store", parts: ["st", "or", "e"], image: "zimages/controlledr_or/store" }, // new word
    { word: "more", parts: ["m", "or", "e"], image: "zimages/controlledr_or/more" }, // new word
    { word: "ignore", parts: ["i", "g", "n", "or", "e"], image: "zimages/controlledr_or/ignore" }, // new word
    { word: "explore", parts: ["e", "x", "pl", "or", "e"], image: "zimages/controlledr_or/explore" }, // new word
    { word: "score", parts: ["sc", "or", "e"], image: "zimages/controlledr_or/score" }, // new word
    { word: "adore", parts: ["a", "d", "or", "e"], image: "zimages/controlledr_or/adore" } // new word
  ],

  controlled_ir: [
    { word: "dirt", parts: ["d", "ir", "t"], image: "zimages/controlledr_ir/dirt" },
    { word: "first", parts: ["f", "ir", "s", "t"], image: "zimages/controlledr_ir/first" },
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/controlledr_ir/shirt" },
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/controlledr_ir/skirt" },
    { word: "stir", parts: ["s", "t", "ir"], image: "zimages/controlledr_ir/stir" },
    { word: "third", parts: ["th", "ir", "d"], image: "zimages/controlledr_ir/third" },
    { word: "twirl", parts: ["tw", "ir", "l"], image: "zimages/controlledr_ir/twirl" },
    { word: "squirt", parts: ["squ", "ir", "t"], image: "zimages/controlledr_ir/squirt" },

    // -------------------------
    // ⭐ NEW WORDS — IR
    // -------------------------
    { word: "bird", parts: ["b", "ir", "d"], image: "zimages/controlledr_ir/bird" },              // new word
    { word: "girl", parts: ["g", "ir", "l"], image: "zimages/controlledr_ir/girl" },              // new word
    { word: "firm", parts: ["f", "ir", "m"], image: "zimages/controlledr_ir/firm" },              // new word
    { word: "chirp", parts: ["ch", "ir", "p"], image: "zimages/controlledr_ir/chirp" },          // new word
    { word: "birth", parts: ["b", "ir", "th"], image: "zimages/controlledr_ir/birth" },          // new word
    { word: "circle", parts: ["c", "ir", "c", "l", "e"], image: "zimages/controlledr_ir/circle" },   // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" },      // new word
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/controlledr_ir/thirst" },       // new word
    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/controlledr_ir/swirl" },          // new word
    { word: "thirty", parts: ["th", "ir", "t", "y"], image: "zimages/controlledr_ir/thirty" }, // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" } // new word
  ],


  // --------------------
  // LONG VOWELS
  // --------------------
  longvowels_a: [
    { word: "brake", parts: ["br", "a", "k", "e"], image: "zimages/longvowels/a_brake" },
    { word: "cape", parts: ["c", "a", "p", "e"], image: "zimages/longvowels/a_cape" },
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/longvowels/a_chase" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/longvowels/a_crate" },
    { word: "grade", parts: ["gr", "a", "d", "e"], image: "zimages/longvowels/a_grade" },
    { word: "lame", parts: ["l", "a", "m", "e"], image: "zimages/longvowels/a_lame" },
    { word: "mane", parts: ["m", "a", "n", "e"], image: "zimages/longvowels/a_mane" },
    { word: "pane", parts: ["p", "a", "n", "e"], image: "zimages/longvowels/a_pane" },
    { word: "paste", parts: ["p", "a", "s", "t", "e"], image: "zimages/longvowels/a_paste" },
    { word: "save", parts: ["s", "a", "v", "e"], image: "zimages/longvowels/a_save" },
    { word: "tape", parts: ["t", "a", "p", "e"], image: "zimages/longvowels/a_tape" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — A
    // -------------------------
    { word: "grape", parts: ["gr", "a", "p", "e"], image: "zimages/longvowels/a_grape" }, // new word
    { word: "shape", parts: ["sh", "a", "p", "e"], image: "zimages/longvowels/a_shape" }, // new word
    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/longvowels/a_scale" }, // new word
    { word: "plane", parts: ["pl", "a", "n", "e"], image: "zimages/longvowels/a_plane" } // new word
  ],


  longvowels_i: [
    { word: "bride", parts: ["br", "i", "d", "e"], image: "zimages/longvowels/i_bride" },
    { word: "pine", parts: ["p", "i", "n", "e"], image: "zimages/longvowels/i_pine" },
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/longvowels/i_shine" },
    { word: "spine", parts: ["sp", "i", "n", "e"], image: "zimages/longvowels/i_spine" },
    { word: "stripe", parts: ["str", "i", "p", "e"], image: "zimages/longvowels/i_stripe" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — I
    // -------------------------
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/longvowels/i_slide" }, // new word
    { word: "smile", parts: ["sm", "i", "l", "e"], image: "zimages/longvowels/i_smile" }, // new word
    { word: "while", parts: ["wh", "i", "l", "e"], image: "zimages/longvowels/i_while" }, // new word
    { word: "bribe", parts: ["br", "i", "b", "e"], image: "zimages/longvowels/i_bribe" } // new word
  ],


  longvowels_o: [
    { word: "choke", parts: ["ch", "o", "k", "e"], image: "zimages/longvowels/o_choke" },
    { word: "dome", parts: ["d", "o", "m", "e"], image: "zimages/longvowels/o_dome" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/longvowels/o_globe" },
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/longvowels/o_smoke" },
    { word: "stove", parts: ["st", "o", "v", "e"], image: "zimages/longvowels/o_stove" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — O
    // -------------------------
    { word: "rope", parts: ["r", "o", "p", "e"], image: "zimages/longvowels/o_rope" }, // new word
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/longvowels/o_stone" }, // new word
    { word: "phone", parts: ["ph", "o", "n", "e"], image: "zimages/longvowels/o_phone" }, // new word
    { word: "throne", parts: ["thr", "o", "n", "e"], image: "zimages/longvowels/o_throne" } // new word
  ],


  longvowels_u: [
    { word: "dune", parts: ["d", "u", "n", "e"], image: "zimages/longvowels/u_dune" },
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/longvowels/u_flute" },
    { word: "mule", parts: ["m", "u", "l", "e"], image: "zimages/longvowels/u_mule" },
    { word: "mute", parts: ["m", "u", "t", "e"], image: "zimages/longvowels/u_mute" },
    { word: "plume", parts: ["pl", "u", "m", "e"], image: "zimages/longvowels/u_plume" },
    { word: "prune", parts: ["pr", "u", "n", "e"], image: "zimages/longvowels/u_prune" },
    { word: "tune", parts: ["t", "u", "n", "e"], image: "zimages/longvowels/u_tune" },
    
    // -------------------------
    // ⭐ EXTRA NEW WORDS — U
    // -------------------------
    { word: "cube", parts: ["c", "u", "b", "e"], image: "zimages/longvowels/u_cube" }, // new word
    { word: "cute", parts: ["c", "u", "t", "e"], image: "zimages/longvowels/u_cute" }, // new word
    { word: "huge", parts: ["h", "u", "g", "e"], image: "zimages/longvowels/u_huge" }, // new word
    { word: "rude", parts: ["r", "u", "d", "e"], image: "zimages/longvowels/u_rude" } // new word
  ],



  // --------------------
  // CONSONANT BLEND L
  // --------------------
  consonantblend_l: [
    { word: "blimp", parts: ["bl", "i", "m", "p"], image: "zimages/consonantblend_l/blimp" },
    { word: "clam", parts: ["cl", "a", "m"], image: "zimages/consonantblend_l/clam" },
    { word: "clap", parts: ["cl", "a", "p"], image: "zimages/consonantblend_l/clap" },
    { word: "clock", parts: ["cl", "o", "ck"], image: "zimages/consonantblend_l/clock" },
    { word: "flag", parts: ["fl", "a", "g"], image: "zimages/consonantblend_l/flag" },
    { word: "flame", parts: ["fl", "a", "m", "e"], image: "zimages/consonantblend_l/flame" },
    { word: "flap", parts: ["fl", "a", "p"], image: "zimages/consonantblend_l/flap" },
    { word: "floss", parts: ["fl", "o", "ss"], image: "zimages/consonantblend_l/floss" },
    { word: "glad", parts: ["gl", "a", "d"], image: "zimages/consonantblend_l/glad" },
    { word: "glass", parts: ["gl", "a", "ss"], image: "zimages/consonantblend_l/glass" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/consonantblend_l/globe" },
    { word: "plug", parts: ["pl", "u", "g"], image: "zimages/consonantblend_l/plug" },
    { word: "sled", parts: ["sl", "e", "d"], image: "zimages/consonantblend_l/sled" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/consonantblend_l/sleep" },
    { word: "sleeve", parts: ["sl", "ee", "v", "e"], image: "zimages/consonantblend_l/sleeve" },
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/consonantblend_l/slide" },
    { word: "slime", parts: ["sl", "i", "m", "e"], image: "zimages/consonantblend_l/slime" },


    { word: "black", parts: ["bl", "a", "ck"], image: "zimages/consonantblend_l/black" }, // new
    { word: "blast", parts: ["bl", "a", "s", "t"], image: "zimages/consonantblend_l/blast" }, // new
    { word: "blend", parts: ["bl", "e", "n", "d"], image: "zimages/consonantblend_l/blend" }, // new
    { word: "blink", parts: ["bl", "i", "n", "k"], image: "zimages/consonantblend_l/blink" }, // new
    { word: "block", parts: ["bl", "o", "ck"], image: "zimages/consonantblend_l/block" }, // new
    { word: "blaze", parts: ["bl", "a", "z", "e"], image: "zimages/consonantblend_l/blaze" }, // new

    { word: "cliff", parts: ["cl", "i", "ff"], image: "zimages/consonantblend_l/cliff" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/consonantblend_l/cling" }, // new
    { word: "clip", parts: ["cl", "i", "p"], image: "zimages/consonantblend_l/clip" }, // new
    { word: "climb", parts: ["cl", "i", "m", "b"], image: "zimages/consonantblend_l/climb" }, // new
    { word: "clown", parts: ["cl", "ow", "n"], image: "zimages/consonantblend_l/clown" }, // new
    { word: "close", parts: ["cl", "o", "s", "e"], image: "zimages/consonantblend_l/close" }, // new

    { word: "flake", parts: ["fl", "a", "k", "e"], image: "zimages/consonantblend_l/flake" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/consonantblend_l/fling" }, // new
    { word: "float", parts: ["fl", "oa", "t"], image: "zimages/consonantblend_l/float" }, // new
    { word: "flock", parts: ["fl", "o", "ck"], image: "zimages/consonantblend_l/flock" }, // new
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/consonantblend_l/flute" }, // new
    { word: "flint", parts: ["fl", "i", "n", "t"], image: "zimages/consonantblend_l/flint" }, // new

    { word: "glove", parts: ["gl", "o", "v", "e"], image: "zimages/consonantblend_l/glove" }, // new
    { word: "glide", parts: ["gl", "i", "d", "e"], image: "zimages/consonantblend_l/glide" }, // new
    { word: "glow", parts: ["gl", "ow"], image: "zimages/consonantblend_l/glow" }, // new
    { word: "gleam", parts: ["gl", "ea", "m"], image: "zimages/consonantblend_l/gleam" }, // new
    { word: "glare", parts: ["gl", "a", "r", "e"], image: "zimages/consonantblend_l/glare" }, // new
    { word: "gloss", parts: ["gl", "o", "ss"], image: "zimages/consonantblend_l/gloss" }, // new

    { word: "place", parts: ["pl", "a", "c", "e"], image: "zimages/consonantblend_l/place" }, // new
    { word: "plant", parts: ["pl", "a", "n", "t"], image: "zimages/consonantblend_l/plant" }, // new
    { word: "plate", parts: ["pl", "a", "t", "e"], image: "zimages/consonantblend_l/plate" }, // new
    { word: "plank", parts: ["pl", "a", "n", "k"], image: "zimages/consonantblend_l/plank" }, // new
    { word: "pluck", parts: ["pl", "u", "ck"], image: "zimages/consonantblend_l/pluck" }, // new
    { word: "plain", parts: ["pl", "ai", "n"], image: "zimages/consonantblend_l/plain" }, // new

    { word: "slam", parts: ["sl", "a", "m"], image: "zimages/consonantblend_l/slam" }, // new
    { word: "slap", parts: ["sl", "a", "p"], image: "zimages/consonantblend_l/slap" }, // new
    { word: "slant", parts: ["sl", "a", "n", "t"], image: "zimages/consonantblend_l/slant" }, // new
    { word: "slick", parts: ["sl", "i", "ck"], image: "zimages/consonantblend_l/slick" }, // new
    { word: "slip", parts: ["sl", "i", "p"], image: "zimages/consonantblend_l/slip" }, // new
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/consonantblend_l/sloth" } // new
  ],

  // --------------------
  // CONSONANT BLEND R
  // --------------------
  consonantblend_r: [
    { word: "braid", parts: ["br", "ai", "d"], image: "zimages/consonantblend_r/braid" },
    { word: "brick", parts: ["br", "i", "ck"], image: "zimages/consonantblend_r/brick" },
    { word: "broom", parts: ["br", "oo", "m"], image: "zimages/consonantblend_r/broom" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/consonantblend_r/crate" },
    { word: "cross", parts: ["cr", "o", "ss"], image: "zimages/consonantblend_r/cross" },
    { word: "dress", parts: ["dr", "e", "ss"], image: "zimages/consonantblend_r/dress" },
    { word: "drill", parts: ["dr", "i", "ll"], image: "zimages/consonantblend_r/drill" },
    { word: "drink", parts: ["dr", "i", "n", "k"], image: "zimages/consonantblend_r/drink" },
    { word: "frame", parts: ["fr", "a", "m", "e"], image: "zimages/consonantblend_r/frame" },
    { word: "frost", parts: ["fr", "o", "s", "t"], image: "zimages/consonantblend_r/frost" },
    { word: "grill", parts: ["gr", "i", "ll"], image: "zimages/consonantblend_r/grill" },
    { word: "print", parts: ["pr", "i", "n", "t"], image: "zimages/consonantblend_r/print" },
    { word: "prize", parts: ["pr", "i", "z", "e"], image: "zimages/consonantblend_r/prize" },
    { word: "train", parts: ["tr", "ai", "n"], image: "zimages/consonantblend_r/train" },
    { word: "trash", parts: ["tr", "a", "sh"], image: "zimages/consonantblend_r/trash" },
    { word: "trunk", parts: ["tr", "u", "n", "k"], image: "zimages/consonantblend_r/trunk" },

    { word: "brag", parts: ["br", "a", "g"], image: "zimages/consonantblend_r/brag" }, // new
    { word: "brim", parts: ["br", "i", "m"], image: "zimages/consonantblend_r/brim" }, // new
    { word: "brush", parts: ["br", "u", "sh"], image: "zimages/consonantblend_r/brush" }, // new
    { word: "brass", parts: ["br", "a", "ss"], image: "zimages/consonantblend_r/brass" }, // new
    { word: "bread", parts: ["br", "ea", "d"], image: "zimages/consonantblend_r/bread" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "fry", parts: ["fr", "y"], image: "zimages/consonantblend_r/fry" }, // new
    { word: "fresh", parts: ["fr", "e", "sh"], image: "zimages/consonantblend_r/fresh" }, // new
    { word: "friend", parts: ["fr", "ie", "nd"], image: "zimages/consonantblend_r/friend" }, // new
    { word: "freight", parts: ["fr", "ei", "gh", "t"], image: "zimages/consonantblend_r/freight" }, // new
    { word: "fruit", parts: ["fr", "ui", "t"], image: "zimages/consonantblend_r/fruit" }, // new

    { word: "grab", parts: ["gr", "a", "b"], image: "zimages/consonantblend_r/grab" }, // new
    { word: "grain", parts: ["gr", "ai", "n"], image: "zimages/consonantblend_r/grain" }, // new
    { word: "grew", parts: ["gr", "ew"], image: "zimages/consonantblend_r/grew" }, // new
    { word: "grip", parts: ["gr", "i", "p"], image: "zimages/consonantblend_r/grip" }, // new
    { word: "groan", parts: ["gr", "oa", "n"], image: "zimages/consonantblend_r/groan" }, // new

    { word: "pram", parts: ["pr", "a", "m"], image: "zimages/consonantblend_r/pram" }, // new
    { word: "press", parts: ["pr", "e", "ss"], image: "zimages/consonantblend_r/press" }, // new
    { word: "pride", parts: ["pr", "i", "d", "e"], image: "zimages/consonantblend_r/pride" }, // new
    { word: "prank", parts: ["pr", "a", "n", "k"], image: "zimages/consonantblend_r/prank" }, // new
    { word: "prove", parts: ["pr", "o", "v", "e"], image: "zimages/consonantblend_r/prove" }, // new

    { word: "track", parts: ["tr", "a", "ck"], image: "zimages/consonantblend_r/track" }, // new
    { word: "trap", parts: ["tr", "a", "p"], image: "zimages/consonantblend_r/trap" }, // new
    { word: "tread", parts: ["tr", "ea", "d"], image: "zimages/consonantblend_r/tread" }, // new
    { word: "treat", parts: ["tr", "ea", "t"], image: "zimages/consonantblend_r/treat" }, // new
    { word: "trout", parts: ["tr", "ou", "t"], image: "zimages/consonantblend_r/trout" } // new
  ],

  // --------------------
  // CONSONANT BLEND S
  // --------------------
  consonantblend_s: [
    { word: "scab", parts: ["sc", "a", "b"], image: "zimages/consonantblend_s/scab" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/consonantblend_s/scarf" },
    { word: "scoop", parts: ["sc", "oo", "p"], image: "zimages/consonantblend_s/scoop" },
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" },
    { word: "skull", parts: ["sk", "u", "ll"], image: "zimages/consonantblend_s/skull" },
    { word: "skunk", parts: ["sk", "u", "n", "k"], image: "zimages/consonantblend_s/skunk" },
    { word: "smell", parts: ["sm", "e", "ll"], image: "zimages/consonantblend_s/smell" },
    { word: "smock", parts: ["sm", "o", "ck"], image: "zimages/consonantblend_s/smock" },
    { word: "sneeze", parts: ["sn", "ee", "z", "e"], image: "zimages/consonantblend_s/sneeze" },
    { word: "snip", parts: ["sn", "i", "p"], image: "zimages/consonantblend_s/snip" },
    { word: "snore", parts: ["sn", "or", "e"], image: "zimages/consonantblend_s/snore" },
    { word: "snout", parts: ["sn", "ou", "t"], image: "zimages/consonantblend_s/snout" },
    { word: "stack", parts: ["st", "a", "ck"], image: "zimages/consonantblend_s/stack" },
    { word: "stem", parts: ["st", "e", "m"], image: "zimages/consonantblend_s/stem" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/consonantblend_s/sting" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/consonantblend_s/storm" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/consonantblend_s/sweet" },
    { word: "swim", parts: ["sw", "i", "m"], image: "zimages/consonantblend_s/swim" },

    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/consonantblend_s/scale" }, // new
    { word: "scold", parts: ["sc", "o", "l", "d"], image: "zimages/consonantblend_s/scold" }, // new
    { word: "scout", parts: ["sc", "ou", "t"], image: "zimages/consonantblend_s/scout" }, // new
    { word: "screen", parts: ["scr", "ee", "n"], image: "zimages/consonantblend_s/screen" }, // new
    { word: "scrap", parts: ["scr", "a", "p"], image: "zimages/consonantblend_s/scrap" }, // new

    { word: "skid", parts: ["sk", "i", "d"], image: "zimages/consonantblend_s/skid" }, // new
    { word: "skill", parts: ["sk", "i", "ll"], image: "zimages/consonantblend_s/skill" }, // new
    { word: "skip", parts: ["sk", "i", "p"], image: "zimages/consonantblend_s/skip" }, // new
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/consonantblend_s/skirt" }, // new
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" }, // new

    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/consonantblend_s/smart" }, // new
    { word: "smash", parts: ["sm", "a", "sh"], image: "zimages/consonantblend_s/smash" }, // new
    { word: "smirk", parts: ["sm", "ir", "k"], image: "zimages/consonantblend_s/smirk" }, // new
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/consonantblend_s/smoke" }, // new

    { word: "snack", parts: ["sn", "a", "ck"], image: "zimages/consonantblend_s/snack" }, // new
    { word: "snap", parts: ["sn", "a", "p"], image: "zimages/consonantblend_s/snap" }, // new
    { word: "snake", parts: ["sn", "a", "k", "e"], image: "zimages/consonantblend_s/snake" }, // new
    { word: "snoop", parts: ["sn", "oo", "p"], image: "zimages/consonantblend_s/snoop" }, // new
    { word: "snow", parts: ["sn", "ow"], image: "zimages/consonantblend_s/snow" }, // new

    { word: "space", parts: ["sp", "a", "c", "e"], image: "zimages/consonantblend_s/space" }, // new
    { word: "spade", parts: ["sp", "a", "d", "e"], image: "zimages/consonantblend_s/spade" }, // new
    { word: "spend", parts: ["sp", "e", "n", "d"], image: "zimages/consonantblend_s/spend" }, // new
    { word: "spice", parts: ["sp", "i", "c", "e"], image: "zimages/consonantblend_s/spice" }, // new
    { word: "spoon", parts: ["sp", "oo", "n"], image: "zimages/consonantblend_s/spoon" }, // new

    { word: "stage", parts: ["st", "a", "g", "e"], image: "zimages/consonantblend_s/stage" }, // new
    { word: "stair", parts: ["st", "ai", "r"], image: "zimages/consonantblend_s/stair" }, // new
    { word: "straw", parts: ["st", "r", "aw"], image: "zimages/consonantblend_s/straw" }, // new
    { word: "string", parts: ["st", "r", "i", "ng"], image: "zimages/consonantblend_s/string" }, // new
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/consonantblend_s/stone" }, // new

    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/consonantblend_s/swirl" }, // new
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/consonantblend_s/swing" }, // new
    { word: "swarm", parts: ["sw", "ar", "m"], image: "zimages/consonantblend_s/swarm" }, // new
    { word: "swipe", parts: ["sw", "i", "p", "e"], image: "zimages/consonantblend_s/swipe" }, // new
    { word: "swoop", parts: ["sw", "oo", "p"], image: "zimages/consonantblend_s/swoop" } // new
  ],

  // --------------------
  // DIAGRAPHS
  // --------------------
  diagraphs_ch: [
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/diagraphs/ch/beach" },
    { word: "bunch", parts: ["b", "u", "n", "ch"], image: "zimages/diagraphs/ch/bunch" },
    { word: "chat", parts: ["ch", "a", "t"], image: "zimages/diagraphs/ch/chat" },
    { word: "cheek", parts: ["ch", "ee", "k"], image: "zimages/diagraphs/ch/cheek" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/diagraphs/ch/cheese" },
    { word: "chest", parts: ["ch", "e", "s", "t"], image: "zimages/diagraphs/ch/chest" },
    { word: "chimp", parts: ["ch", "i", "m", "p"], image: "zimages/diagraphs/ch/chimp" },
    { word: "chip", parts: ["ch", "i", "p"], image: "zimages/diagraphs/ch/chip" },
    { word: "chop", parts: ["ch", "o", "p"], image: "zimages/diagraphs/ch/chop" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/diagraphs/ch/church" },
    { word: "couch", parts: ["c", "ou", "ch"], image: "zimages/diagraphs/ch/couch" },
    { word: "lunch", parts: ["l", "u", "n", "ch"], image: "zimages/diagraphs/ch/lunch" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/diagraphs/ch/march" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/diagraphs/ch/peach" },
    { word: "pinch", parts: ["p", "i", "n", "ch"], image: "zimages/diagraphs/ch/pinch" },
    { word: "punch", parts: ["p", "u", "n", "ch"], image: "zimages/diagraphs/ch/punch" },
    { word: "search", parts: ["s", "ear", "ch"], image: "zimages/diagraphs/ch/search" },
    { word: "teach", parts: ["t", "ea", "ch"], image: "zimages/diagraphs/ch/teach" },
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/diagraphs/ch/torch" },

    { word: "chin", parts: ["ch", "i", "n"], image: "zimages/diagraphs/ch/chin" }, // new
    { word: "chef", parts: ["ch", "e", "f"], image: "zimages/diagraphs/ch/chef" }, // new
    { word: "chess", parts: ["ch", "e", "ss"], image: "zimages/diagraphs/ch/chess" }, // new
    { word: "check", parts: ["ch", "e", "ck"], image: "zimages/diagraphs/ch/check" }, // new
    { word: "chick", parts: ["ch", "i", "ck"], image: "zimages/diagraphs/ch/chick" }, // new
    { word: "champ", parts: ["ch", "a", "m", "p"], image: "zimages/diagraphs/ch/champ" }, // new
    { word: "chunk", parts: ["ch", "u", "n", "k"], image: "zimages/diagraphs/ch/chunk" }, // new
    
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/diagraphs/ch/chase" }, // new
    { word: "chore", parts: ["ch", "or", "e"], image: "zimages/diagraphs/ch/chore" }, // new
    { word: "chime", parts: ["ch", "i", "m", "e"], image: "zimages/diagraphs/ch/chime" }, // new

    { word: "chain", parts: ["ch", "ai", "n"], image: "zimages/diagraphs/ch/chain" }, // new
    { word: "chair", parts: ["ch", "air"], image: "zimages/diagraphs/ch/chair" }, // new
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/diagraphs/ch/chart" }, // new
    { word: "cheap", parts: ["ch", "ea", "p"], image: "zimages/diagraphs/ch/cheap" }, // new
    { word: "cheat", parts: ["ch", "ea", "t"], image: "zimages/diagraphs/ch/cheat" }, // new

    { word: "chew", parts: ["ch", "ew"], image: "zimages/diagraphs/ch/chew" }, // new
    { word: "chili", parts: ["ch", "i", "l", "i"], image: "zimages/diagraphs/ch/chili" }, // new
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/diagraphs/ch/churn" }, // new

    { word: "bench", parts: ["b", "e", "n", "ch"], image: "zimages/diagraphs/ch/bench" }, // new
    { word: "branch", parts: ["br", "a", "n", "ch"], image: "zimages/diagraphs/ch/branch" }, // new
    { word: "catch", parts: ["c", "a", "t", "ch"], image: "zimages/diagraphs/ch/catch" }, // new
    { word: "cinch", parts: ["c", "i", "n", "ch"], image: "zimages/diagraphs/ch/cinch" }, // new
    { word: "ditch", parts: ["d", "i", "t", "ch"], image: "zimages/diagraphs/ch/ditch" }, // new
    { word: "finch", parts: ["f", "i", "n", "ch"], image: "zimages/diagraphs/ch/finch" }, // new
    { word: "hatch", parts: ["h", "a", "t", "ch"], image: "zimages/diagraphs/ch/hatch" }, // new
    { word: "latch", parts: ["l", "a", "t", "ch"], image: "zimages/diagraphs/ch/latch" }, // new
    { word: "match", parts: ["m", "a", "t", "ch"], image: "zimages/diagraphs/ch/match" }, // new
    { word: "stretch", parts: ["str", "e", "t", "ch"], image: "zimages/diagraphs/ch/stretch" } // new
  ],

  diagraphs_ng: [
    { word: "bang", parts: ["b", "a", "ng"], image: "zimages/diagraphs/ng/bang" },
    { word: "fang", parts: ["f", "a", "ng"], image: "zimages/diagraphs/ng/fang" },
    { word: "gong", parts: ["g", "o", "ng"], image: "zimages/diagraphs/ng/gong" },
    { word: "king", parts: ["k", "i", "ng"], image: "zimages/diagraphs/ng/king" },
    { word: "long", parts: ["l", "o", "ng"], image: "zimages/diagraphs/ng/long" },
    { word: "lung", parts: ["l", "u", "ng"], image: "zimages/diagraphs/ng/lung" },
    { word: "pong", parts: ["p", "o", "ng"], image: "zimages/diagraphs/ng/pong" },
    { word: "ring", parts: ["r", "i", "ng"], image: "zimages/diagraphs/ng/ring" },
    { word: "rung", parts: ["r", "u", "ng"], image: "zimages/diagraphs/ng/rung" },
    { word: "sing", parts: ["s", "i", "ng"], image: "zimages/diagraphs/ng/sing" },
    { word: "song", parts: ["s", "o", "ng"], image: "zimages/diagraphs/ng/song" },
    { word: "spring", parts: ["sp", "r", "i", "ng"], image: "zimages/diagraphs/ng/spring" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/diagraphs/ng/sting" },
    { word: "string", parts: ["str", "i", "ng"], image: "zimages/diagraphs/ng/string" },
    { word: "strong", parts: ["str", "o", "ng"], image: "zimages/diagraphs/ng/strong" },
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/diagraphs/ng/swing" },
    { word: "tong", parts: ["t", "o", "ng"], image: "zimages/diagraphs/ng/tong" },
    { word: "wing", parts: ["w", "i", "ng"], image: "zimages/diagraphs/ng/wing" },

    { word: "hang", parts: ["h", "a", "ng"], image: "zimages/diagraphs/ng/hang" }, // new
    { word: "sang", parts: ["s", "a", "ng"], image: "zimages/diagraphs/ng/sang" }, // new
    { word: "sung", parts: ["s", "u", "ng"], image: "zimages/diagraphs/ng/sung" }, // new
    { word: "gang", parts: ["g", "a", "ng"], image: "zimages/diagraphs/ng/gang" }, // new

    { word: "clang", parts: ["cl", "a", "ng"], image: "zimages/diagraphs/ng/clang" }, // new
    { word: "slang", parts: ["sl", "a", "ng"], image: "zimages/diagraphs/ng/slang" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/diagraphs/ng/cling" }, // new
    { word: "sling", parts: ["sl", "i", "ng"], image: "zimages/diagraphs/ng/sling" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/diagraphs/ng/fling" }, // new
    { word: "flung", parts: ["fl", "u", "ng"], image: "zimages/diagraphs/ng/flung" }, // new

    { word: "bring", parts: ["br", "i", "ng"], image: "zimages/diagraphs/ng/bring" }, // new
    { word: "wring", parts: ["wr", "i", "ng"], image: "zimages/diagraphs/ng/wring" }, // new
    { word: "wrong", parts: ["wr", "o", "ng"], image: "zimages/diagraphs/ng/wrong" }, // new
    { word: "stung", parts: ["st", "u", "ng"], image: "zimages/diagraphs/ng/stung" }, // new
    { word: "sprung", parts: ["spr", "u", "ng"], image: "zimages/diagraphs/ng/sprung" }, // new

    { word: "thong", parts: ["th", "o", "ng"], image: "zimages/diagraphs/ng/thong" }, // new
    { word: "along", parts: ["a", "l", "o", "ng"], image: "zimages/diagraphs/ng/along" }, // new
    { word: "young", parts: ["y", "ou", "ng"], image: "zimages/diagraphs/ng/young" }, // new
    { word: "sitting", parts: ["s", "i", "tt", "i", "ng"], image: "zimages/diagraphs/ng/sitting" }, // new    
    { word: "ping", parts: ["p", "i", "ng"], image: "zimages/diagraphs/ng/ping" }, // new
    { word: "zing", parts: ["z", "i", "ng"], image: "zimages/diagraphs/ng/zing" } // new
  ],

  diagraphs_sh: [
    { word: "blush", parts: ["bl", "u", "sh"], image: "zimages/diagraphs/sh/blush" },
    { word: "cash", parts: ["c", "a", "sh"], image: "zimages/diagraphs/sh/cash" },
    { word: "ship", parts: ["sh", "i", "p"], image: "zimages/diagraphs/sh/ship" },
    { word: "shrimp", parts: ["sh", "r", "i", "m", "p"], image: "zimages/diagraphs/sh/shrimp" },
    { word: "shrug", parts: ["sh", "r", "u", "g"], image: "zimages/diagraphs/sh/shrug" },

    { word: "shock", parts: ["sh", "o", "ck"], image: "zimages/diagraphs/sh/shock" }, // new
    { word: "shook", parts: ["sh", "oo", "k"], image: "zimages/diagraphs/sh/shook" }, // new
    { word: "shoot", parts: ["sh", "oo", "t"], image: "zimages/diagraphs/sh/shoot" }, // new
    { word: "shack", parts: ["sh", "a", "ck"], image: "zimages/diagraphs/sh/shack" }, // new
    { word: "shell", parts: ["sh", "e", "ll"], image: "zimages/diagraphs/sh/shell" }, // new
    { word: "shelf", parts: ["sh", "e", "l", "f"], image: "zimages/diagraphs/sh/shelf" }, // new
    { word: "shrub", parts: ["sh", "r", "u", "b"], image: "zimages/diagraphs/sh/shrub" }, // new

    { word: "shade", parts: ["sh", "a", "d", "e"], image: "zimages/diagraphs/sh/shade" }, // new
    { word: "shake", parts: ["sh", "a", "k", "e"], image: "zimages/diagraphs/sh/shake" }, // new
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/diagraphs/sh/shine" }, // new
    { word: "shrine", parts: ["sh", "r", "i", "n", "e"], image: "zimages/diagraphs/sh/shrine" }, // new

    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/diagraphs/sh/sharp" }, // new
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/diagraphs/sh/sheep" }, // new
    { word: "sheet", parts: ["sh", "ee", "t"], image: "zimages/diagraphs/sh/sheet" }, // new
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/diagraphs/sh/shirt" }, // new
    { word: "shore", parts: ["sh", "or", "e"], image: "zimages/diagraphs/sh/shore" }, // new
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/diagraphs/sh/short" }, // new
    { word: "shout", parts: ["sh", "ou", "t"], image: "zimages/diagraphs/sh/shout" }, // new

    { word: "shrink", parts: ["sh", "r", "i", "n", "k"], image: "zimages/diagraphs/sh/shrink" }, // new
    { word: "shrill", parts: ["sh", "r", "i", "ll"], image: "zimages/diagraphs/sh/shrill" }, // new
    { word: "shuffle", parts: ["sh", "u", "ff", "l", "e"], image: "zimages/diagraphs/sh/shuffle" }, // new

    { word: "shower", parts: ["sh", "ow", "er"], image: "zimages/diagraphs/sh/shower" }, // new
    { word: "shimmer", parts: ["sh", "i", "mm", "er"], image: "zimages/diagraphs/sh/shimmer" }, // new
    { word: "shiver", parts: ["sh", "i", "v", "er"], image: "zimages/diagraphs/sh/shiver" } // new
  ],

  diagraphs_th: [
    { word: "bath", parts: ["b", "a", "th"], image: "zimages/diagraphs/th/bath" },
    { word: "earth", parts: ["ear", "th"], image: "zimages/diagraphs/th/earth" },
    { word: "moth", parts: ["m", "o", "th"], image: "zimages/diagraphs/th/moth" },
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/diagraphs/th/sloth" },
    { word: "thick", parts: ["th", "i", "ck"], image: "zimages/diagraphs/th/thick" },
    { word: "thief", parts: ["th", "ie", "f"], image: "zimages/diagraphs/th/thief" },
    { word: "think", parts: ["th", "i", "n", "k"], image: "zimages/diagraphs/th/think" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/diagraphs/th/thorn" },
    { word: "three", parts: ["th", "r", "ee"], image: "zimages/diagraphs/th/three" },
    { word: "thumb", parts: ["th", "u", "m", "b"], image: "zimages/diagraphs/th/thumb" },
    { word: "tooth", parts: ["t", "oo", "th"], image: "zimages/diagraphs/th/tooth" },

    { word: "thank", parts: ["th", "a", "n", "k"], image: "zimages/diagraphs/th/thank" }, // new
    { word: "thin", parts: ["th", "i", "n"], image: "zimages/diagraphs/th/thin" }, // new
    { word: "thing", parts: ["th", "i", "ng"], image: "zimages/diagraphs/th/thing" }, // new
    { word: "then", parts: ["th", "e", "n"], image: "zimages/diagraphs/th/then" }, // new
    { word: "them", parts: ["th", "e", "m"], image: "zimages/diagraphs/th/them" }, // new
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/diagraphs/th/thirst" }, // new

    { word: "throb", parts: ["th", "r", "o", "b"], image: "zimages/diagraphs/th/throb" }, // new
    { word: "thud", parts: ["th", "u", "d"], image: "zimages/diagraphs/th/thud" }, // new
    { word: "thug", parts: ["th", "u", "g"], image: "zimages/diagraphs/th/thug" }, // new
    { word: "thumbs", parts: ["th", "u", "m", "b", "s"], image: "zimages/diagraphs/th/thumbs" }, // new
    { word: "thump", parts: ["th", "u", "m", "p"], image: "zimages/diagraphs/th/thump" }, // new
    { word: "thunder", parts: ["th", "u", "n", "d", "er"], image: "zimages/diagraphs/th/thunder" }, // new

    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thaw", parts: ["th", "aw"], image: "zimages/diagraphs/th/thaw" }, // new
    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new

    { word: "there", parts: ["th", "ere"], image: "zimages/diagraphs/th/there" }, // new
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/diagraphs/th/these" }, // new
    { word: "they", parts: ["th", "ey"], image: "zimages/diagraphs/th/they" }, // new

    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new
    { word: "throw", parts: ["th", "r", "ow"], image: "zimages/diagraphs/th/throw" }, // new
    { word: "thinker", parts: ["th", "i", "n", "k", "er"], image: "zimages/diagraphs/th/thinker" }, // new

    { word: "throne", parts: ["th", "r", "o", "n", "e"], image: "zimages/diagraphs/th/throne" }, // new
    { word: "throat", parts: ["th", "r", "oa", "t"], image: "zimages/diagraphs/th/throat" }, // new
    { word: "thrive", parts: ["th", "r", "i", "v", "e"], image: "zimages/diagraphs/th/thrive" } // new
  ]
};






/* =========================================================================== */
/* ⭐⭐⭐⭐⭐ PHONICS ENGINE — COPY AND PASTE THIS PART START⭐⭐⭐⭐⭐ */
/* =========================================================================== */
/* ===================================================== */
/* ⭐ PHONICS ENGINE + SPACEBUG INTEGRATION (FINAL CLEAN) */
/* ===================================================== */

/* ===================================================== */
/* 🔗 GET SET FROM MAIN MENU */
/* ===================================================== */

const urlParams = new URLSearchParams(window.location.search)
const selectedSet = urlParams.get("set") || "controlled_or"

let words = wordSets[selectedSet] || wordSets.controlled_or

let currentIndex = 0
let selectedLetters = []
let currentWord = null

/* ===================================================== */
/* 🧠 BOARD LOCK SYSTEM */
/* ===================================================== */

let isBoardLocked = false

/* ===================================================== */
/* 📦 DOM ELEMENTS */
/* ===================================================== */

const imageEl = document.getElementById("image")
const lettersEl = document.getElementById("letters")
const blendBtn = document.getElementById("blendBtn")

/* HEADER */

const shuffleBtn = document.getElementById("shuffleBtn")
const prevWordBtn = document.getElementById("prevWordBtn")
const nextWordBtn = document.getElementById("nextWordBtn")
const mainMenuBtn = document.getElementById("mainMenuBtn")

/* GAME */

const animalSelector = document.getElementById("animalSelector")

/* ===================================================== */
/* 🎯 GAME SETTINGS */
/* ===================================================== */

let winningAnimal = "🦋"

/* ===================================================== */
/* 🖼 IMAGE LOADER */
/* ===================================================== */

function loadImage(basePath){

  const placeholder = "zimages/zplaceholder.png"
  imageEl.src = placeholder

  const formats = [".png",".jpg",".jpeg"]
  let loaded = false

  formats.forEach(ext=>{
    const img = new Image()

    img.onload = ()=>{
      if(!loaded){
        loaded = true
        imageEl.src = basePath + ext
      }
    }

    img.src = basePath + ext
  })
}

/* ===================================================== */
/* 🔤 LOAD WORD */
/* ===================================================== */

function loadWord(wordObj){

  if(isBoardLocked) return

  currentWord = wordObj

  lettersEl.innerHTML = ""
  selectedLetters = []

  /* IMAGE */
  loadImage(wordObj.image)

  /* LETTERS */
  wordObj.parts.forEach((part,index)=>{

    const btn = document.createElement("button")
    btn.className = "letter-btn"
    btn.innerText = part

    btn.onclick = ()=>selectLetter(btn,index)

    lettersEl.appendChild(btn)

  })

  blendBtn.disabled = true
  blendBtn.classList.remove("ready")

}

/* ===================================================== */
/* 🔤 SELECT LETTER */
/* ===================================================== */

function selectLetter(btn,index){

  if(btn.classList.contains("selected")) return

  btn.classList.add("selected")
  selectedLetters.push(index)

  if(selectedLetters.length === currentWord.parts.length){

    blendBtn.disabled = false
    blendBtn.classList.add("ready")

  }
}

/* ===================================================== */
/* 🔊 BLEND */
/* ===================================================== */

blendBtn.onclick = ()=>{

  blendBtn.classList.remove("ready")

  document.querySelectorAll(".letter-btn").forEach(btn=>{
    btn.classList.remove("selected")
    btn.classList.add("blended")
  })

  /* 🔒 LOCK WORD AFTER SUCCESS */
  isBoardLocked = true

  /* 🎮 UNLOCK GAME */
  setTimeout(()=>{
    unlockGame()   // ← SPACEBUG FUNCTION
  },800)

}

/* ===================================================== */
/* 🟩 HEADER BUTTONS */
/* ===================================================== */

shuffleBtn.onclick = ()=>{

  if(isBoardLocked) return

  currentIndex = Math.floor(Math.random()*words.length)
  loadWord(words[currentIndex])

}

prevWordBtn.onclick = ()=>{

  if(isBoardLocked) return

  currentIndex--
  if(currentIndex < 0) currentIndex = words.length - 1

  loadWord(words[currentIndex])

}

nextWordBtn.onclick = ()=>{

  if(isBoardLocked) return

  currentIndex++
  if(currentIndex >= words.length) currentIndex = 0

  loadWord(words[currentIndex])

}

mainMenuBtn.onclick = ()=>{
  window.location.href = "index.html"
}

/* ===================================================== */
/* 🎯 ANIMAL SELECTOR */
/* ===================================================== */

animalSelector.onchange = ()=>{

  winningAnimal = animalSelector.value

  resetBoard()
  updateInstruction()
  buildPoints()
  generateGrid()

  /* 🔒 LOCK GAME */
  gameUnlocked = false
  gameArea.style.opacity = "0.3"
  gameArea.style.pointerEvents = "none"

  catchBtn.classList.add("disabled")
  catchBtn.classList.remove("spinning")
  catchBtn.disabled = true

}

/* ===================================================== */
/* 📝 INSTRUCTION */
/* ===================================================== */

function updateInstruction(){

  const name = animalNames[winningAnimal] || "animal"

  document.getElementById("instructionText").innerText =
    `🎯 Find all the ${winningAnimal} ${name}s! First team to get 4 wins!`

}

/* ===================================================== */
/* 🧮 SCOREBOARD */
/* ===================================================== */

function buildPoints(){

  dogPoints.innerHTML = ""
  tigerPoints.innerHTML = ""

  for(let i=0;i<4;i++){

    const d = document.createElement("span")
    d.className = "apple muted"
    d.innerText = winningAnimal

    const t = document.createElement("span")
    t.className = "apple muted"
    t.innerText = winningAnimal

    dogPoints.appendChild(d)
    tigerPoints.appendChild(t)

  }
}



/* =========================================================================== */
/* ⭐⭐⭐⭐⭐ PHONICS ENGINE — COPY AND PASTE THIS PART END⭐⭐⭐⭐⭐ */
/* =========================================================================== */

















































/* ===================================================== */
/* 🎮 GAME ENGINE START — CLEAN FINAL VERSION */
/* ===================================================== */


/* ===================== */
/* 🧠 TEAM STATE */
/* ===================== */

let currentTeam = "dog"   // dog starts first
let gameUnlocked = false  // locked until phonics done



/* ===================== */
/* 📦 DOM */
/* ===================== */

const dogTeamEl = document.getElementById("dogTeam")
const tigerTeamEl = document.getElementById("tigerTeam")
const rightPanel = document.getElementById("right-panel")

/* 🔥 NEW — ONLY TARGET GAME AREA */
const gameArea = document.getElementById("game-area")

/* ✅ MOVE HERE */
const catchBtn = document.getElementById("catchBtn")


/* ===================== */
/* 🎯 BUTTON EVENT — FINAL */
/* ===================== */

catchBtn.onclick = ()=>{

  if(!gameUnlocked) return

  /* 🔴 PRESS + LOCK */
  catchBtn.classList.add("spinning")
  catchBtn.classList.add("disabled")
  catchBtn.disabled = true

  /* 🎯 START GAME */
  startHighlightSequence()
}



/* ===================== */
/* 🎯 INIT UI */
/* ===================== */

function initGameUI(){

  // 🐶 ALWAYS start with dog ACTIVE
  currentTeam = "dog"
  updateTeamUI()

  /* 🔒 LOCK GAME AREA */
  gameArea.style.opacity = "0.3"
  gameArea.style.pointerEvents = "none"

  /* 🔒 LOCK CATCH BUTTON */
  catchBtn.classList.add("disabled")
  catchBtn.disabled = true

}

initGameUI()


/* ===================== */
/* 🔓 UNLOCK GAME */
/* ===================== */

function unlockGame(){

  gameUnlocked = true

  /* 🔓 ENABLE GAME AREA */
  gameArea.style.opacity = "1"
  gameArea.style.pointerEvents = "auto"

  /* 🔓 ENABLE BUTTON */
  catchBtn.classList.remove("disabled","spinning")
  catchBtn.disabled = false
}


/* ===================== */
/* 🔁 UPDATE TEAM UI */
/* ===================== */

function updateTeamUI(){

  dogTeamEl.classList.remove("active")
  tigerTeamEl.classList.remove("active")

  if(currentTeam === "dog"){
    dogTeamEl.classList.add("active")
  }else{
    tigerTeamEl.classList.add("active")
  }

}


/* ===================== */
/* 🔁 SWITCH TURN */
/* ===================== */

function switchTurn(){

  currentTeam = currentTeam === "dog" ? "tiger" : "dog"

  updateTeamUI()

}


/* ===================================================== */
/* 🎮 BASE FUNCTIONS (ONLY ONE VERSION — IMPORTANT) */
/* ===================================================== */

function goToGame(){

  // ❌ DO NOT hide/show panel
  // rightPanel.style.display = "block"

  unlockGame()

}












/* ===================================================== */
/* 🎮 GAME ENGINE START DOM — ROAMING ANIMAL VERSION */
/* ===================================================== */

const animals = ["🦋","🐌","🐛","🐝","🐞"]

let grid = []

let dogScore = 0
let tigerScore = 0

const dogPoints = document.getElementById("dogPoints")
const tigerPoints = document.getElementById("tigerPoints")
const forestGrid = document.getElementById("forestGrid")
const animalLayer = document.getElementById("animalLayer")

/* 🕸️ NET ELEMENT */
let netEl = null

let finalTargetAnimal = null   // 🎯 the frozen one

/* ===================================================== */
/* 🎯 ROUND CONTROL SYSTEM — CLEAN VERSION */
/* ===================================================== */

let roundCount = 0
let REQUIRED_SCORE = 4

let lastScoringTeam = null   // 🚫 prevent consecutive scoring


/* ===================================================== */
/* 🌲 GENERATE GRID */
/* ===================================================== */

function generateGrid(){

  forestGrid.innerHTML = ""
  grid = []

  const cols = getComputedStyle(forestGrid)
                .gridTemplateColumns
                .split(" ").length

  const rows = 4
  const totalTiles = cols * rows

  const MIN_WINNERS = 8   // 🦋 always at least 8
  const winnerIndexes = new Set()

  while(winnerIndexes.size < MIN_WINNERS){
    winnerIndexes.add(Math.floor(Math.random()*totalTiles))
  }

  for(let i = 0; i < totalTiles; i++){

    let animal

    if(winnerIndexes.has(i)){
      animal = winningAnimal
    }else{
      const nonWinners = animals.filter(a => a !== winningAnimal)
      animal = nonWinners[Math.floor(Math.random()*nonWinners.length)]
    }

    const tile = document.createElement("div")
    tile.className = "tile"
    tile.dataset.animal = animal

    forestGrid.appendChild(tile)
    grid.push(tile)
  }

  spawnAnimals()
}




/* ===================================================== */
/* 🐾 SPAWN FLOATING ANIMALS */
/* ===================================================== */

function spawnAnimals(){

  /* 🧼 REMOVE OLD NET */
  if(netEl){
    netEl.remove()
    netEl = null
  }

  /* 🧼 CLEAR OLD ANIMALS */
  animalLayer.innerHTML = ""

  const createdAnimals = []

  grid.forEach(tile=>{

    const animal = tile.dataset.animal

    const el = document.createElement("div")
    el.className = "animal"
    el.innerText = animal
    el.dataset.animal = animal

    /* 🔥 RESET STATE */
    el.dataset.caught = "false"
    el.style.opacity = "1"

    if(animal === winningAnimal){
      el.classList.add("target")
    }else{
      el.classList.add("normal")
    }

    /* 🎯 RANDOM POSITION */
    el.style.left = (15 + Math.random()*70) + "%"
    el.style.top  = (15 + Math.random()*70) + "%"

    animalLayer.appendChild(el)
    createdAnimals.push(el)
  })

  startAnimalMovement()
}


/* ===================================================== */
/* 🐾 ANIMAL MOVEMENT — DIRECTION + IDLE + FACING */
/* ===================================================== */

let animalMoveLoop = null

function startAnimalMovement(){

  if(animalMoveLoop) clearInterval(animalMoveLoop)

  /* 🧠 INIT STATE */
  document.querySelectorAll(".animal").forEach(el=>{
    if(!el.dataset.vx){
      el.dataset.vx = (Math.random()*4 - 2)
      el.dataset.vy = (Math.random()*4 - 2)
      el.dataset.moving = "true"
      el.dataset.pauseTimer = 0
    }
  })

  animalMoveLoop = setInterval(()=>{

    document.querySelectorAll(".animal").forEach(el=>{

      if(el.dataset.caught === "true") return

      const animal = el.dataset.animal

      let left = parseFloat(el.style.left)
      let top  = parseFloat(el.style.top)

      let vx = parseFloat(el.dataset.vx)
      let vy = parseFloat(el.dataset.vy)

      let moving = el.dataset.moving === "true"
      let pauseTimer = parseInt(el.dataset.pauseTimer)

      /* ===================================================== */
      /* ⏸️ START / STOP SYSTEM */
      /* ===================================================== */

      if(moving && Math.random() < 0.02){
        el.dataset.moving = "false"
        el.dataset.pauseTimer = 10 + Math.random()*20
        return
      }

      if(!moving){
        pauseTimer--
        el.dataset.pauseTimer = pauseTimer

        if(pauseTimer <= 0){
          el.dataset.moving = "true"
        }

        return
      }

      /* ===================================================== */
      /* 🐌 SNAIL — SMOOTH SLIDE */
      /* ===================================================== */

      if(animal === "🐌"){

        vx += (Math.random()*0.4 - 0.2)
        vy += (Math.random()*0.4 - 0.2)

        vx = Math.max(-1.5, Math.min(1.5, vx))
        vy = Math.max(-1.5, Math.min(1.5, vy))

        el.style.transition = "0.6s ease-in-out"

        /* 👉 flip LEFT/RIGHT */
        el.style.transform = vx < 0
          ? "scaleX(-1)"
          : "scaleX(1)"
      }

      /* ===================================================== */
      /* 🐛 WORM — PULSE CRAWL */
      /* ===================================================== */

      else if(animal === "🐛"){

        vx += (Math.random()*0.5 - 0.25)
        vy += (Math.random()*0.5 - 0.25)

        vx = Math.max(-2, Math.min(2, vx))
        vy = Math.max(-2, Math.min(2, vy))

        el.style.transition = "0.3s ease-in-out"

        /* 🐛 squish-stretch feel */
        const pulse = Math.sin(Date.now()/150) * 0.15

        el.style.transform = `
          scaleX(${vx < 0 ? -1 : 1})
          scaleY(${1 + pulse})
        `
      }

      /* ===================================================== */
      /* 🐞 BEETLE — STEP + ROTATE */
      /* ===================================================== */

      else if(animal === "🐞"){

        vx += (Math.random()*0.8 - 0.4)
        vy += (Math.random()*0.8 - 0.4)

        if(Math.random() < 0.05){
          vy -= 4   // hop
        }

        vx = Math.max(-3, Math.min(3, vx))
        vy = Math.max(-3, Math.min(3, vy))

        el.style.transition = "0.3s ease-out"

        /* 🔄 rotate to direction */
        const angle = Math.atan2(vy, vx) * (180/Math.PI)
        el.style.transform = `rotate(${angle}deg)`
      }

      /* ===================================================== */
      /* 🦋 BUTTERFLY — FLOAT + TURN */
      /* ===================================================== */

      else if(animal === "🦋"){

        vx += Math.sin(Date.now()/800) * 0.2
        vy += Math.cos(Date.now()/900) * 0.2

        vx = Math.max(-3, Math.min(3, vx))
        vy = Math.max(-3, Math.min(3, vy))

        el.style.transition = "0.5s ease-in-out"

        const angle = Math.atan2(vy, vx) * (180/Math.PI)
        el.style.transform = `rotate(${angle}deg)`
      }

      /* ===================================================== */
      /* 🐝 BEE — FAST + SHARP TURN */
      /* ===================================================== */

      else if(animal === "🐝"){

        vx += (Math.random()*1 - 0.5)
        vy += (Math.random()*1 - 0.5)

        vx = Math.max(-6, Math.min(6, vx))
        vy = Math.max(-6, Math.min(6, vy))

        el.style.transition = "0.15s linear"

        const angle = Math.atan2(vy, vx) * (180/Math.PI)
        el.style.transform = `rotate(${angle}deg)`
      }

      /* ===================================================== */
      /* 🧠 APPLY MOVEMENT */
      /* ===================================================== */

      left += vx
      top  += vy

      const MIN = 8
      const MAX = 92

      if(left < MIN || left > MAX){
        vx *= -1
        left = Math.max(MIN, Math.min(MAX, left))
      }

      if(top < MIN || top > MAX){
        vy *= -1
        top = Math.max(MIN, Math.min(MAX, top))
      }

      el.dataset.vx = vx
      el.dataset.vy = vy

      el.style.left = left + "%"
      el.style.top  = top + "%"

    })

  }, 120)
}


/* ===================================================== */
/* 😱 PANIC SYSTEM — ANIMALS DODGE NET */
/* ===================================================== */

function panicAnimals(netX, netY){

  document.querySelectorAll(".animal").forEach(el=>{

    if(el.dataset.caught === "true") return

    let left = parseFloat(el.style.left)
    let top  = parseFloat(el.style.top)

    /* 🔥 CONVERT NET POSITION TO % */
    const parentRect = animalLayer.getBoundingClientRect()

    const netPercentX = (netX - parentRect.left) / parentRect.width * 100
    const netPercentY = (netY - parentRect.top) / parentRect.height * 100

    /* 📍 DISTANCE IN % SPACE */
    const dx = left - netPercentX
    const dy = top  - netPercentY

    const dist = Math.hypot(dx, dy)

    /* 🔥 PANIC RANGE (adjust if needed) */
    if(dist < 20){

      /* 💨 MOVE AWAY */
      left += dx * 0.6
      top  += dy * 0.6

      /* 🔒 HARD CLAMP INSIDE BOARD */
      left = Math.max(10, Math.min(90, left))
      top  = Math.max(10, Math.min(90, top))

      el.style.left = left + "%"
      el.style.top  = top + "%"
    }

  })
}




/* ===================================================== */
/* 🕸️ START NET SPIN — FINAL FIXED (SPIN ALWAYS WORKS) */
/* ===================================================== */

function startHighlightSequence(){

  function getAliveAnimals(){
    return Array.from(document.querySelectorAll(".animal"))
      .filter(a => a.dataset.caught !== "true" && a.isConnected)
  }

  let steps = 0
  const TOTAL_STEPS = 28

  function jump(){

    const animals = getAliveAnimals()
    if(animals.length === 0) return

    animals.forEach(a=>{
      a.classList.remove("jump-highlight","final-highlight")
    })

    let target

    /* ===================================================== */
    /* 🚫 FIRST 4 ROUNDS — NEVER LAND ON WINNING ANIMAL */
    /* ===================================================== */

    if(steps >= TOTAL_STEPS){

      if(roundCount < 4){

        const nonTargets = animals.filter(a =>
          a.dataset.animal !== winningAnimal
        )

        target = nonTargets.length > 0
          ? nonTargets[Math.floor(Math.random()*nonTargets.length)]
          : animals[Math.floor(Math.random()*animals.length)]

      }else{

        target = animals[Math.floor(Math.random()*animals.length)]

      }

    }else{

      /* 🎲 NORMAL RANDOM DURING SPIN */
      target = animals[Math.floor(Math.random()*animals.length)]

    }

    if(!target) return

    target.classList.remove("jump-highlight")
    void target.offsetWidth
    target.classList.add("jump-highlight")

    let delay

    if(steps < 10){
      delay = 40 + steps * 5
    }
    else if(steps < 20){
      delay = 90 + steps * 8
    }
    else{
      delay = 180 + steps * 20
    }

    /* ===================================================== */
    /* 🎯 FINAL LANDING */
    /* ===================================================== */

    if(steps >= TOTAL_STEPS){

      animals.forEach(a=>{
        a.classList.remove("jump-highlight")
      })

      target.classList.add("final-highlight")

      setTimeout(()=>{
        handleFinalResult(target)
      }, 400)

      return
    }

    steps++
    setTimeout(jump, delay)
  }

  jump()
}




/* ===================================================== */
/* 🎯 GET TARGET ANIMAL */
/* ===================================================== */

function getRandomAnimal(isWinning){

  const all = Array.from(document.querySelectorAll(".animal"))

  const filtered = all.filter(a=>{
    const isTarget = a.classList.contains("target")
    return isWinning ? isTarget : !isTarget
  })

  return filtered[Math.floor(Math.random()*filtered.length)]
}





/* ===================================================== */
/* 🪟 RESULT POPUP — FINAL (SYNCED WITH NET SYSTEM) */
/* ===================================================== */

function showResult(animal){

  const popup = document.createElement("div")
  popup.className = "result-popup"

  const box = document.createElement("div")
  box.className = "result-box"

  /* 🎯 TEAM COLOR */
  if(currentTeam === "dog"){
    box.classList.add("dog-win")   // 🔴 red glow
  }else{
    box.classList.add("tiger-win") // 🔵 blue glow
  }

  /* 🐾 EMOJI */
  const emoji = document.createElement("div")
  emoji.className = "result-emoji"
  emoji.innerText = animal

  if(animal === winningAnimal){
    emoji.classList.add("winner")
  }

  /* 📝 TEXT */
  const text = document.createElement("div")
  text.className = "result-text"

  if(animal === winningAnimal){
    const name = animalNames[animal] || "animal"
    text.innerText = `🎉 WOW! YOU FOUND THE ${name.toUpperCase()}!!!`
  }else{
    text.innerText = getRandomOopsMessage(animal)
  }

  /* 🧱 BUILD */
  box.appendChild(emoji)
  box.appendChild(text)
  popup.appendChild(box)

  gameArea.appendChild(popup)

  /* 🎉 CONFETTI */
  if(animal === winningAnimal){
    startConfetti()
  }

  /* ⏱ DURATION */
  const duration = animal === winningAnimal ? 4500 : 2000

  setTimeout(()=>{

    popup.remove()
    stopConfetti()

    if(animal === winningAnimal){

      /* ✅ ADD POINT */
      addPoint()

      /* ✅ CHECK WIN (this will handle continue or end) */
      checkWin()

    }else{

      /* ❌ WRONG → CONTINUE GAME */
      returnToPhonics()

    }

  }, duration)

}



/* ===================================================== */
/* 🎯 HANDLE FINAL RESULT — WIN WINDOW + FORCE END */
/* ===================================================== */

function handleFinalResult(target){

  /* ===================================================== */
  /* 🎯 DETERMINE WIN (NO OVERRIDE HERE) */
  /* ===================================================== */

  let isWinning = target.dataset.animal === winningAnimal

  /* 🚫 PREVENT SAME TEAM SCORING TWICE */
  if(isWinning && currentTeam === lastScoringTeam){
    isWinning = false
  }

  /* ===================================================== */
  /* 🎯 MARK + REMOVE ANIMAL */
  /* ===================================================== */

  setTimeout(()=>{

    target.dataset.caught = "true"

    target.style.transition = "0.3s ease-out"
    target.style.transform = "scale(0)"
    target.style.opacity = "0"

    setTimeout(()=>{
      if(target && target.isConnected){
        target.remove()
      }
    }, 300)

  }, 300)

  /* ===================================================== */
  /* 🎯 RESULT (NOW ALWAYS MATCHES VISUAL) */
  /* ===================================================== */

  setTimeout(()=>{

    showResult(
      isWinning
        ? winningAnimal
        : target.dataset.animal
    )

    if(isWinning){
      lastScoringTeam = currentTeam
    }

    roundCount++

  }, 2000)
}



/* ===================================================== */
/* 🎉 ULTRA CONFETTI SYSTEM (SPINWHEEL LEVEL — CLEANED) */
/* ===================================================== */

let confettiInterval = null
let burstLoop = null
let confettiActive = false   // 🔥 prevent stacking


function startConfetti(){

  /* 🛑 prevent duplicate loops */
  if(confettiActive) return
  confettiActive = true

  stopConfetti()

  /* 🌧 RAIN */
  confettiInterval = setInterval(()=>{

    for(let i=0;i<30;i++){

      const c = document.createElement("div")
      c.className = "confetti"

      const colors = ["#ff3b3b","#2f80ff","#ffd84d","#3ecf5b","#ff8c00","#ff66cc"]
      c.style.background = colors[Math.floor(Math.random()*colors.length)]

      c.style.left = Math.random()*100 + "vw"
      c.style.top = "-20px"

      const size = Math.random()*12 + 6
      c.style.width = size + "px"
      c.style.height = size + "px"

      const duration = Math.random()*0.8 + 0.8
      c.style.animationDuration = duration + "s"

      const drift = (Math.random() - 0.5) * 200
      c.style.setProperty("--drift", drift + "px")

      document.body.appendChild(c)

      setTimeout(()=>c.remove(), duration*1000)

    }

  }, 90)


  /* 💥 BURST LOOP */
  burstLoop = setInterval(()=>{
    burstConfetti()
  }, 600)   // 🔥 slightly smoother spacing
}


/* ===================================================== */
/* 🛑 STOP CONFETTI */
/* ===================================================== */

function stopConfetti(){

  clearInterval(confettiInterval)
  clearInterval(burstLoop)

  confettiInterval = null
  burstLoop = null
  confettiActive = false   // 🔥 reset flag

}


/* ===================================================== */
/* 💥 CENTER BURST */
/* ===================================================== */

function burstConfetti(){

  const centerX = window.innerWidth / 2
  const centerY = window.innerHeight / 2

  for(let i=0;i<80;i++){

    const c = document.createElement("div")
    c.className = "confetti burst"

    const colors = ["#ff3b3b","#2f80ff","#ffd84d","#3ecf5b","#ff8c00","#ff66cc"]
    c.style.background = colors[Math.floor(Math.random()*colors.length)]

    c.style.left = centerX + "px"
    c.style.top = centerY + "px"

    const size = Math.random()*14 + 6
    c.style.width = size + "px"
    c.style.height = size + "px"

    const angle = Math.random() * Math.PI * 2
    const distance = Math.random()*400 + 200

    const x = Math.cos(angle) * distance
    const y = Math.sin(angle) * distance

    c.style.setProperty("--x", x + "px")
    c.style.setProperty("--y", y + "px")

    const duration = Math.random()*0.6 + 0.8
    c.style.animationDuration = duration + "s"

    document.body.appendChild(c)

    setTimeout(()=>c.remove(), duration*1000)
  }

}


/* ===================================================== */
/* 🐾 ANIMAL NAME MAP */
/* ===================================================== */

const animalNames = {
"🐌":"snail",
"🦋":"butterfly",
"🐛":"caterpillar",
"🐝":"bee",
"🐞":"ladybug"
}


/* ===================================================== */
/* 🎲 RANDOM OOPS MESSAGE */
/* ===================================================== */

function getRandomOopsMessage(animal){

  const name = animalNames[animal] || "creature"

  const styles = [
  `Oops! You found a shy ${name}!`,
  `Uh oh! Just a sneaky ${name}!`,
  `Aww… it's only a little ${name}!`,
  `Hehe… the ${name} fooled you!`,
  `Nice try! That was a ${name}!`,
  `Oops! The ${name} is hiding instead!`,
  `Oh no! A playful ${name} appeared!`,
  `Haha! Just a cheeky ${name}!`,
  `Close one! It's a tricky ${name}!`,
  `Oops! A quiet ${name} popped out!`,
  `Not yet! That’s a curious ${name}!`,
  `Surprise! It’s a tiny ${name}!`,
  `Oops! A wandering ${name} showed up!`,
  `Almost! That was a clever ${name}!`,
  `Try again! A little ${name} blocked your way!`,
  `Oops! A fast ${name} ran past!`,
  `Hehe! That ${name} was hiding there!`,
  `Look again! That’s just a ${name}!`,
  `Oops! A sneaky ${name} jumped out!`,
  `So close! Just a small ${name}!`
  ]

  return styles[Math.floor(Math.random()*styles.length)]

}
/* ===================================================== */
/* 🧮 ADD POINT */
/* ===================================================== */

function addPoint(){

  let slots

  if(currentTeam === "dog"){
    slots = dogPoints.querySelectorAll(".apple")
    dogScore++
  }else{
    slots = tigerPoints.querySelectorAll(".apple")
    tigerScore++
  }

  for(let i=0;i<slots.length;i++){
    if(slots[i].classList.contains("muted")){
      slots[i].classList.remove("muted")
      slots[i].classList.add("apple-highlight")

      setTimeout(()=>{
        slots[i].classList.remove("apple-highlight")
      },900)

      break
    }
  }
}


/* ===================================================== */
/* 🏆 CHECK WIN */
/* ===================================================== */

function checkWin(){

  if(dogScore >= REQUIRED_SCORE){
    showWinnerPopup("dog")
  }
  else if(tigerScore >= REQUIRED_SCORE){
    showWinnerPopup("tiger")
  }
  else{
    returnToPhonics()
  }
}


/* ===================================================== */
/* 🏆 WINNER POPUP */
/* ===================================================== */

function showWinnerPopup(winnerTeam){

  const popup = document.createElement("div")
  popup.className = "result-popup"

  const box = document.createElement("div")
  box.className = "result-box"

  /* 🎯 USE ACTUAL TEAM (NOT STRING CHECK) */
  if(winnerTeam === "dog"){
    box.classList.add("dog-win")
  }else{
    box.classList.add("tiger-win")
  }

  /* 🐾 EMOJI */
  const emoji = document.createElement("div")
  emoji.className = "result-emoji"
  emoji.innerText = winnerTeam === "dog" ? "🐶" : "🐯"

  /* 📝 TEXT */
  const text = document.createElement("div")
  text.className = "result-text"
  text.innerText =
    winnerTeam === "dog"
      ? "🐶 Dog Team WINS!!! 🎉"
      : "🐯 Tiger Team WINS!!! 🎉"

  box.appendChild(emoji)
  box.appendChild(text)
  popup.appendChild(box)

  gameArea.appendChild(popup)

  startConfetti()

  setTimeout(()=>{

    popup.remove()
    stopConfetti()

    resetBoard()

    currentIndex = Math.floor(Math.random()*words.length)
    loadWord(words[currentIndex])

    generateGrid()

    gameUnlocked = false
    gameArea.style.opacity = "0.3"
    gameArea.style.pointerEvents = "none"

    catchBtn.classList.add("disabled")
    catchBtn.classList.remove("spinning")
    catchBtn.disabled = true

    currentTeam = "dog"
    updateTeamUI()

  }, 6000)
}



/* ===================================================== */
/* 🎮 GAME ENGINE END */
/* ===================================================== */















/* ===================================================== */
/* 🧹 RESET BOARD (FINAL CLEAN VERSION) */
/* ===================================================== */

function resetBoard(){

  isBoardLocked = false
  lockedWord = null

  dogScore = 0
  tigerScore = 0

  roundCount = 0
  lastScoringTeam = null

  document.querySelectorAll(".apple").forEach(a=>{
    a.classList.add("muted")
  })

  catchBtn.classList.remove("spinning")
  catchBtn.classList.add("disabled")
  catchBtn.disabled = true
}


/* ===================================================== */
/* 🔁 RETURN TO PHONICS (FINAL SYNCED VERSION) */
/* ===================================================== */

function returnToPhonics(){

  switchTurn()

  isBoardLocked = false
  lockedWord = null

  currentIndex++
  if(currentIndex >= words.length){
    currentIndex = 0
  }

  gameUnlocked = false
  gameArea.style.opacity = "0.3"
  gameArea.style.pointerEvents = "none"

  catchBtn.classList.add("disabled")
  catchBtn.classList.remove("spinning")
  catchBtn.disabled = true

  const oldBtn = document.querySelector(".openBtn")
  if(oldBtn) oldBtn.remove()

  selectedTile = null

  loadWord(words[currentIndex])
  updateInstruction()
}


/* ===================================================== */
/* 🚀 INIT SYSTEM */
/* ===================================================== */

function initGame(){

  loadWord(words[currentIndex])
  generateGrid()
  updateInstruction()
  buildPoints()

  gameUnlocked = false
  gameArea.style.opacity = "0.3"
  gameArea.style.pointerEvents = "none"

  catchBtn.classList.add("disabled")
  catchBtn.classList.remove("spinning")
  catchBtn.disabled = true
}

/* 🔥 CALL INIT */
initGame()

