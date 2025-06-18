// An array of links for navigation bar
const navBarLinks = [
  { name: "Início", url: "/" },
  { name: "Serviços", url: "/products" },
  { name: "Contato", url: "/contact" },
];
// An array of links for footer
const footerLinks = [
  /* {
    section: "Ecosystem",
    links: [
      { name: "Documentation", url: "/welcome-to-docs/" },
      { name: "Tools & Equipment", url: "/products" },
      { name: "Construction Services", url: "/services" },
    ],
  }, */
  {
    section: "Empresa",
    links: [
      { name: "Sobre nós", url: "#" },
      { name: "Portfolio", url: "/blog" },
      { name: "Serviços", url: "#" },
      { name: "Contato", url: "#" },
    ],
  },
];
// An object of links for social icons
const socialLinks = {
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  github: "https://github.com/mearashadowfax/ScrewFast",
  google: "https://www.google.com/",
  slack: "https://slack.com/",
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};