(function () {
  "use strict";

  const COOKIE_NAME = "kavorix_language";
  const cookie = document.cookie.split("; ").find(part => part.startsWith(COOKIE_NAME + "="));
  const language = cookie ? cookie.split("=").slice(1).join("=") : "en";
  const isSwedish = language === "sv";

  const translations = {
    "Themes": "Teman",
    "Kavorix | Everyday Essentials": "Kavorix | Vardagliga produkter",
    "Welcome to Kavorix": "Välkommen till Kavorix",
    "Search Kavorix": "Sök på Kavorix",
    "Search Kavorix...": "Sök på Kavorix...",
    "Search products": "Sök produkter",
    "Product categories": "Produktkategorier",
    "Kavorix home": "Kavorix startsida",
    "Cart (0)": "Varukorg (0)",
    "Account": "Konto",
    "All": "Alla",
    "Electronics": "Elektronik",
    "Home & Kitchen": "Hem & kök",
    "Luggage & Travel Gear": "Väskor och resetillbehör",
    "Accessories": "Tillbehör",
    "Everyday Essentials": "Vardagliga produkter",
    "Kavorix menu": "Kavorix meny",
    "Hello, sign in": "Hej! Logga in",
    "Coming soon": "Kommer snart",
    "Sign in is coming soon": "Inloggning kommer snart",
    "Close notice": "Stäng meddelandet",
    "Close menu": "Stäng menyn",
    "Shop by Department": "Handla efter kategori",
    "Car Electronics": "Bilelektronik",
    "Your Account": "Ditt konto",
    "English": "English",
    "Customer Service": "Kundservice",
    "Information": "Information",
    "Help and settings": "Hjälp och inställningar",
    "Shop by department": "Handla efter kategori",
    "Everyday essentials, made simple.": "Vardagliga produkter, enkelt utvalda.",
    "Find something useful for every day.": "Hitta något användbart för varje dag.",
    "Shop practical finds and everyday essentials picked to make life a little easier.": "Upptäck praktiska produkter som gör vardagen lite enklare.",
    "Shop now": "Handla nu",
    "Illustrated demo product collection": "Illustrerad produktkollektion",
    "Blue wireless speaker illustration": "Illustration av en blå trådlös högtalare",
    "Modern smart device illustration": "Illustration av en modern smart enhet",
    "Travel bottle illustration": "Illustration av en reseflaska",
    "Shop your way": "Handla på ditt sätt",
    "Shop by category": "Handla efter kategori",
    "Back to top": "Tillbaka till toppen",
    "Car electronics category illustration": "Illustration av kategorin bilelektronik",
    "Electronics category illustration": "Illustration av kategorin elektronik",
    "Home and kitchen category illustration": "Illustration av kategorin hem och kök",
    "Luggage and travel gear category illustration": "Illustration av kategorin väskor och resetillbehör",
    "Everyday essentials category illustration": "Illustration av kategorin vardagsprodukter",
    "Explore popular categories": "Utforska populära kategorier",
    "Technology": "Teknik",
    "Home & Living": "Hem & kök",
    "Home and living category illustration": "Illustration av kategorin hem och kök",
    "Travel": "Resor",
    "Travel category illustration": "Illustration av kategorin resor",
    "Accessories category illustration": "Illustration av kategorin tillbehör",
    "Shop our selection": "Upptäck vårt sortiment",
    "Featured products": "Utvalda produkter",
    "Preview products": "Förhandsvisning av produkter",
    "Sort products": "Sortera produkter",
    "Featured": "Utvalda",
    "Price: low to high": "Pris: lägst först",
    "Products coming soon": "Produkter kommer snart",
    "Store preview. Checkout and payments are not available.": "Förhandsvisning av butiken. Kassa och betalningar är inte tillgängliga.",
    "Kavorix Choice": "Kavorix rekommenderar",
    "Not for sale": "Säljs inte",
    "Add to cart": "Lägg i varukorgen",
    "Cart": "Varukorg",
    "Your cart": "Din varukorg",
    "Your cart is empty.": "Varukorgen är tom.",
    "Items": "Antal varor",
    "Subtotal": "Delsumma",
    "Preview cart only. Checkout and payments are not available.": "Endast en förhandsvisning av varukorgen. Kassa och betalningar är inte tillgängliga.",
    "Continue shopping": "Fortsätt handla",
    "Remove": "Ta bort",
    "Close cart": "Stäng varukorgen",
    "Demo shopping cart": "Varukorg, förhandsvisning",
    "Home": "Hem",
    "About this item": "Om produkten",
    "Description": "Beskrivning",
    "Product details": "Produktinformation",
    "What's in the box": "Detta ingår",
    "What’s in the box": "Detta ingår",
    "Delivery to Sweden": "Leverans inom Sverige",
    "Delivery time and cost not confirmed yet.": "Leveranstid och kostnad är ännu inte bekräftade.",
    "Availability": "Tillgänglighet",
    "Not confirmed yet.": "Ännu inte bekräftad.",
    "Quantity:": "Antal:",
    "Quantity": "Antal",
    "Buy now": "Köp nu",
    "This test product is not for sale.": "Den här testprodukten säljs inte.",
    "Checkout is not available yet.": "Kassan är ännu inte tillgänglig.",
    "Returns": "Returer",
    "Specifications": "Specifikationer",
    "Customer reviews": "Kundrecensioner",
    "Shipping": "Leverans",
    "Close product page": "Stäng produktsidan",
    "Close enlarged image": "Stäng den förstorade bilden",
    "7-inch Car Radio (Test product)": "7-tums bilradio (testprodukt)",
    "7-inch screen with icon-based home menu": "7-tumsskärm med ikonbaserad startmeny",
    "Menu options include Radio and Bluetooth": "Menyn innehåller alternativen Radio och Bluetooth",
    "Menu options for USB and SD card": "Menyn har alternativ för USB och SD-kort",
    "AV input, Aux and phone Link menu options": "Menyalternativ för AV-ingång, Aux och telefonlänk",
    "Remote control shown with the unit": "Fjärrkontroll visas tillsammans med enheten",
    "Test product. Not for sale. This car multimedia player has a 7-inch screen and a home menu for Radio, Bluetooth, USB, SD card, AV input, Aux, Link and Setup. Buttons on the left side of the front panel give quick access to basic controls.": "Testprodukt. Säljs inte. Den här multimediaspelaren för bil har en 7-tumsskärm och en startmeny med Radio, Bluetooth, USB, SD-kort, AV-ingång, Aux, Link och Setup. Knapparna på vänster sida av frontpanelen ger snabb åtkomst till grundläggande funktioner.",
    "Car multimedia player": "Multimediaspelare för bil",
    "Remote control": "Fjärrkontroll",
    "Wiring connectors": "Kabelkontakter",
    "Operation manual": "Bruksanvisning",
    "Category": "Kategori",
    "Contact": "Kontakta oss",
    "Contact | Kavorix": "Kontakta oss | Kavorix",
    "Back to store": "Tillbaka till butiken",
    "Draft": "Utkast",
    "Questions about an order or a product? Contact the Kavorix support team.": "Har du frågor om en beställning eller produkt? Kontakta Kavorix kundsupport.",
    "Customer support": "Kundsupport",
    "Email us at": "Mejla oss på",
    "Send a message": "Skicka ett meddelande",
    "Name": "Namn",
    "Email": "E-post",
    "Message": "Meddelande",
    "Your name": "Ditt namn",
    "Your email address": "Din e-postadress",
    "Write your message": "Skriv ditt meddelande",
    "No products found. Try a different search.": "Inga produkter hittades. Prova en annan sökning.",
    "Show more": "Visa fler",
    "Send message": "Skicka meddelandet",
    "This form is a preview only and does not send messages. Please email us directly to reach support.": "Formuläret är endast en förhandsvisning och skickar inga meddelanden. Mejla oss direkt för att få hjälp.",
    "Shipping Policy": "Leveransvillkor",
    "Shipping Policy | Kavorix": "Leveransvillkor | Kavorix",
    "Shipping arrangements have not yet been confirmed. This draft does not promise a delivery time, dispatch location or carrier.": "Leveransupplägget är ännu inte bekräftat. Detta utkast innehåller inga löften om leveranstid, avsändningsplats eller transportör.",
    "Shipping destinations": "Leveransområden",
    "Available countries and regions have not yet been determined.": "Tillgängliga länder och regioner är ännu inte fastställda.",
    "Dispatch locations and warehouses": "Avsändningsplatser och lager",
    "Dispatch locations, warehouses and fulfilment partners have not yet been confirmed.": "Avsändningsplatser, lager och leveranspartner är ännu inte bekräftade.",
    "Order processing time": "Hanteringstid för beställningar",
    "Order processing times have not yet been determined.": "Hanteringstider för beställningar är ännu inte fastställda.",
    "Estimated delivery": "Beräknad leveranstid",
    "Delivery estimates have not yet been determined. No delivery timeframe is currently confirmed.": "Beräknade leveranstider är ännu inte fastställda. Ingen leveranstid är för närvarande bekräftad.",
    "Shipping costs and carriers": "Fraktkostnader och transportörer",
    "Shipping costs, carriers and available delivery methods have not yet been determined.": "Fraktkostnader, transportörer och tillgängliga leveranssätt är ännu inte fastställda.",
    "Tracking": "Spårning",
    "Whether tracking will be available and how tracking details will be provided have not yet been determined.": "Det är ännu inte fastställt om spårning kommer att finnas eller hur spårningsuppgifter lämnas.",
    "Returns & Refunds": "Returer och återbetalning",
    "Returns & Refunds | Kavorix": "Returer och återbetalning | Kavorix",
    "Review the Kavorix return and refund conditions below.": "Läs igenom Kavorix villkor för returer och återbetalning nedan.",
    "14-day return window": "14 dagars returrätt",
    "For most online purchases, you have a 14-day right of withdrawal. The period starts the day after you receive the goods. You do not need to give a reason. Some purchases are exempt under the law.": "Vid de flesta köp på nätet har du 14 dagars ångerrätt. Tiden börjar räknas dagen efter att du har tagit emot varan. Du behöver inte ange något skäl. Vissa köp är undantagna enligt lag.",
    "You may examine the goods as needed to determine their nature, characteristics and function. If you handle them more than necessary, a deduction for reduced value may apply. Original packaging is not a general requirement for using your right of withdrawal.": "Du får undersöka varan så mycket som behövs för att bedöma dess egenskaper och funktion. Om du hanterar den mer än nödvändigt kan ett avdrag för värdeminskning bli aktuellt. Originalförpackning är inget generellt krav för att använda ångerrätten.",
    "Change-of-mind returns": "Retur när du ångrar köpet",
    "Any return-shipping cost you may have to pay has not yet been determined. We will provide this information before a purchase is made.": "Det är ännu inte fastställt om du behöver betala returfrakten. Vi ska informera om eventuell kostnad före köpet.",
    "Damaged or incorrect items": "Fel på varan",
    "You have the right to complain about an original defect for up to three years after receiving the goods. An original defect is a fault that existed when you received the goods, even if it appears later. You should notify the seller within two months after discovering the defect. A complaint made within two months is always considered to have been made in time. This right is not limited to seven days.": "Du har rätt att reklamera ett ursprungligt fel i upp till tre år efter att du tagit emot varan. Felet ska ha funnits när du tog emot varan, även om det visar sig senare. Du ska reklamera inom två månader från det att du upptäckte felet. En reklamation som görs inom två månader räknas alltid som gjord i rätt tid. Rätten begränsas inte till sju dagar.",
    "Refund processing": "Återbetalning",
    "Kavorix’s refund process and any processing times have not yet been determined. Your statutory consumer rights still apply.": "Kavorix rutiner och handläggningstider för återbetalning är ännu inte fastställda. Dina lagstadgade konsumenträttigheter gäller ändå.",
    "To start a return or report an order issue, email": "För att begära retur eller anmäla ett problem med en beställning, mejla",
    "Privacy Policy": "Integritetspolicy",
    "Privacy Policy | Kavorix": "Integritetspolicy | Kavorix",
    "This page is a draft. The information below has not yet been confirmed and must be completed before customer data is collected.": "Den här sidan är ett utkast. Uppgifterna nedan är ännu inte bekräftade och måste kompletteras innan kunduppgifter samlas in.",
    "Business and data controller": "Företag och personuppgiftsansvarig",
    "The legal business name, registered address and identity of the data controller have not yet been determined.": "Företagets juridiska namn, registrerade adress och vem som är personuppgiftsansvarig är ännu inte fastställda.",
    "Personal data and purposes": "Personuppgifter och ändamål",
    "The categories of personal data that may be collected, the purposes of processing and the applicable legal bases have not yet been determined.": "Vilka personuppgifter som kan samlas in, varför de behandlas och vilken rättslig grund som gäller är ännu inte fastställt.",
    "Payment services and technical providers": "Betaltjänster och tekniska leverantörer",
    "Payment services, database services, website hosting and other technical providers have not yet been confirmed. No provider is named until its use has been verified.": "Betaltjänster, databastjänster, webbhotell och andra tekniska leverantörer är ännu inte bekräftade. Ingen leverantör anges innan användningen har verifierats.",
    "Cookies and similar technologies": "Kakor och liknande tekniker",
    "The cookies or similar technologies used on this website, and their purposes, have not yet been fully determined.": "Det är ännu inte helt fastställt vilka kakor eller liknande tekniker webbplatsen använder och varför.",
    "Sharing and international transfers": "Delning och överföring till andra länder",
    "Recipients of personal data, service providers processing data on our behalf and any transfers of data outside the EU/EEA have not yet been determined.": "Det är ännu inte fastställt vilka som får ta del av personuppgifter, vilka leverantörer som behandlar uppgifter för vår räkning eller om uppgifter överförs utanför EU/EES.",
    "Data retention": "Lagring av uppgifter",
    "Retention periods and the criteria used to determine them have not yet been determined.": "Lagringstider och kriterierna för att bestämma dem är ännu inte fastställda.",
    "Your data protection rights": "Dina rättigheter enligt dataskyddsreglerna",
    "Your rights under applicable data protection law depend on the processing involved. The verified contact details for the data controller and a contact channel for privacy requests have not yet been provided.": "Dina rättigheter enligt dataskyddsreglerna beror på hur uppgifterna behandlas. Verifierade kontaktuppgifter till den personuppgiftsansvariga och en kontaktväg för integritetsfrågor har ännu inte angetts.",
    "© 2026 Kavorix.": "© 2026 Kavorix."
  };

  function translateText(value) {
    if (!isSwedish || !value) return value;
    const trimmed = value.trim();
    const leading = value.match(/^\s*/)[0];
    const trailing = value.match(/\s*$/)[0];
    if (translations[trimmed]) return leading + translations[trimmed] + trailing;

    let match = trimmed.match(/^Cart \((\d+)\)$/);
    if (match) return leading + "Varukorg (" + match[1] + ")" + trailing;
    match = trimmed.match(/^Your cart \((\d+)\)$/);
    if (match) return leading + "Din varukorg (" + match[1] + ")" + trailing;
    match = trimmed.match(/^(.+) each$/);
    if (match) return leading + match[1] + " styck" + trailing;
    if (trimmed.includes(" › ")) {
      return leading + trimmed.split(" › ").map(part => translations[part] || part).join(" › ") + trailing;
    }
    return value;
  }

  function translateAttributes(root) {
    if (!isSwedish || !root || root.nodeType !== 1) return;
    const attrs = ["aria-label", "placeholder", "title", "alt", "content"];
    const elements = [root, ...root.querySelectorAll("*")];
    elements.forEach(element => {
      attrs.forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        const value = element.getAttribute(attribute);
        if (translations[value]) element.setAttribute(attribute, translations[value]);
        else if (attribute === "aria-label" && value.startsWith("Decrease quantity of ")) {
          element.setAttribute(attribute, "Minska antalet för " + translateText(value.slice(21)));
        } else if (attribute === "aria-label" && value.startsWith("Increase quantity of ")) {
          element.setAttribute(attribute, "Öka antalet för " + translateText(value.slice(21)));
        } else if (attribute === "aria-label" && value.startsWith("Remove ") && value.endsWith(" from cart")) {
          element.setAttribute(attribute, "Ta bort " + translateText(value.slice(7, -10)) + " från varukorgen");
        } else if (attribute === "aria-label" && value.startsWith("View ")) {
          element.setAttribute(attribute, "Visa " + translateText(value.slice(5)));
        }
      });
    });
  }

  function translateTree(root) {
    if (!isSwedish || !root) return;
    if (root.nodeType === 1) translateAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      const translated = translateText(node.nodeValue);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    }
  }

  function setLanguage(nextLanguage) {
    document.cookie = COOKIE_NAME + "=" + nextLanguage + "; Path=/; Max-Age=31536000; SameSite=Lax; Secure";
    window.location.reload();
  }

  document.addEventListener("click", function (event) {
    const languageLink = event.target.closest('a[href="#language"]');
    if (!languageLink) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setLanguage(isSwedish ? "en" : "sv");
  }, true);

  if (isSwedish) {
    document.documentElement.lang = "sv-SE";
    const originalAlert = window.alert;
    window.alert = function (message) {
      const alertTranslations = {
        "Account features are not available in this preview yet.": "Kontofunktioner är ännu inte tillgängliga i den här förhandsvisningen.",
        "Language settings information is not available in this preview yet.": "Språkinställningarna är ännu inte tillgängliga i den här förhandsvisningen.",
        "Customer Service information is not available in this preview yet.": "Kundservice är ännu inte tillgänglig i den här förhandsvisningen.",
        "This form is not connected yet. Please email support@kavorix.eu.": "Formuläret är inte anslutet ännu. Mejla support@kavorix.eu.",
        "This item is part of the store preview. Checkout is not available yet.": "Produkten ingår i en förhandsvisning av butiken. Kassan är ännu inte tillgänglig."
      };
      return originalAlert(alertTranslations[message] || message);
    };
    translateTree(document.body);
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === 1 || node.nodeType === 3) translateTree(node);
        });
        if (record.type === "characterData") {
          const translated = translateText(record.target.nodeValue);
          if (translated !== record.target.nodeValue) record.target.nodeValue = translated;
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    const title = translations[document.title];
    if (title) document.title = title;
    document.querySelectorAll('meta[name="description"]').forEach(meta => {
      const value = meta.getAttribute("content");
      if (translations[value]) meta.setAttribute("content", translations[value]);
    });
  } else {
    document.documentElement.lang = "en";
  }

  const languageLink = document.querySelector('a[href="#language"]');
  if (languageLink) {
    languageLink.textContent = isSwedish ? "English" : "Svenska";
    languageLink.setAttribute("aria-label", isSwedish ? "Switch to English" : "Byt till svenska");
  }

  window.KavorixLocale = {
    language: isSwedish ? "sv" : "en",
    translate: translateText,
    setLanguage: setLanguage
  };

  if (isSwedish) {
    const originalFormatCurrency = window.formatCurrency;
    if (typeof originalFormatCurrency === "function") {
      window.formatCurrency = function (amount) {
        return new Intl.NumberFormat("sv-SE", { style: "currency", currency: "EUR" }).format(amount);
      };
    }
  }
})();
