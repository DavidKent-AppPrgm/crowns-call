// Crown's Call: Amazon store links.
// When a book goes live on Amazon (or opens for pre-order), paste its Amazon page
// link between the quotes. Every "Coming soon to Amazon" button on the site and
// at the end of that book's free preview then turns into a working link.
// "series" is used for the home page button, and for any book without its own link.
window.CC_STORE = {
  series: "",
  fire: "",
  water: "",
  earth: "",
  air: "",
  nature: "",
  light: "",
  dark: "",
  soul: "",
  arcane: "",
  // Set a book to true while it's on pre-order, so its button says "Pre-order".
  preorder: { fire: false, water: false, earth: false, air: false, nature: false, light: false, dark: false, soul: false, arcane: false },
};
