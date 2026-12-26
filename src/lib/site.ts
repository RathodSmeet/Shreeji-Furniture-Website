/** Business details used across the site. An empty value hides that line. */
export const site = {
  name: "Shreeji Furniture",
  gujaratiName: "શ્રીજી ફર્નિચર",
  phoneDisplay: "+91 99792 86968",
  phone: "+919979286968",
  email: "tanknaimish86@gmail.com",
  // There is no shop: all work is done on site.
  location: "Upleta, Gujarat",
  serviceNote: "Based in Upleta, Gujarat. We work on site, at your home or workplace.",
  greeting: "Hello Shreeji Furniture, I have just visited your website and I am interested in making furniture.",
  instagram: "https://www.instagram.com/shreejifurniture13",
  facebook: "https://www.facebook.com/share/1KRhM1DAjJ/",
};

export const navLinks = [
  { label: "Design ideas", href: "/#rooms" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.phone.replace("+", "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
