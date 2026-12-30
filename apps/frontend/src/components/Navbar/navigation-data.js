// Define types for navigation items
export const navLinks = [
  {
    name: "INICIO",
    href: "/",
    hasDropdown: false
  },
  {
    name: "AMENIDADES",
    href: "/amenidades",
    hasDropdown: false
  },
  {
    name: "FAQ", 
    href: "/FAQ",
    hasDropdown: false
  },
  {
    name: "DEPARTAMENTOS",
    href: "/departamentos",
    hasDropdown: true,
    dropdownItems: [
      { name: "Departamento Luna", href: "/departamentos/eclipse-luna" },
      { name: "Departamento Mar", href: "/departamentos/eclipse-mar" },
      { name: "Departamento Sol", href: "/departamentos/eclipse-sol" },
      { name: "Departamento Tierra", href: "/departamentos/eclipse-tierra" },
      { name: "Departamento Arena", href: "/departamentos/eclipse-arena" }
    ]
  }
];
