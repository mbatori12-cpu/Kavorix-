(function () {
  "use strict";

  const COOKIE_NAME = "kavorix_language";
  const cookie = document.cookie.split("; ").find(part => part.startsWith(COOKIE_NAME + "="));
  const language = cookie ? cookie.split("=").slice(1).join("=") : "en";
  const isSwedish = language === "sv";

  const translations = {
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
    "Close menu": "Stäng menyn",
    "Shop by Department": "Handla efter kategori",
    "Car Electronics": "Bilelektronik",
    "Your Account": "Ditt konto",
    "English": "English",
    "Customer Service": "Kundservice",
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
    "Send message": "Skicka meddelandet",
    "This form is a visual interface only and is not connected to a submission service. Please email us directly to reach support.": "Formuläret är endast en visuell förhandsvisning och skickar inga meddelanden. Mejla oss direkt för att kontakta kundsupport.",
    "Shipping Policy": "Leveransvillkor",
    "Shipping Policy | Kavorix": "Leveransvillkor | Kavorix",
    "Kavorix offers international shipping with a focus on customers in Europe.": "Kavorix erbjuder internationell leverans med fokus på kunder i Europa.",
    "Fulfilment locations": "Lager och leverans",
    "Orders are fulfilled through partner warehouses, primarily in Asia and regional hubs. The dispatch location may vary by product and availability.": "Beställningar skickas från våra partnerlager, främst i Asien och regionala lager. Avsändningsland kan variera beroende på produkt och tillgänglighet.",
    "Order processing": "Hantering av beställningar",
    "Please allow 1–3 business days for order processing before dispatch.": "Räkna med 1–3 arbetsdagar för att vi ska behandla beställningen innan den skickas.",
    "Estimated delivery": "Beräknad leveranstid",
    "Estimated delivery is 7–15 business days. Delivery estimates are not guaranteed and may vary by destination, carrier, customs processing, and other factors outside our control.": "Beräknad leveranstid är 7–15 arbetsdagar. Tiden är inte garanterad och kan variera beroende på destination, transportör, tullhantering och andra omständigheter utanför vår kontroll.",
    "Tracking": "Spårning",
    "Tracking information will be sent to your email address when it becomes available after dispatch.": "Vi skickar spårningsinformationen till din e-postadress när den finns tillgänglig efter att beställningen har skickats.",
    "For help with a shipment, contact": "Behöver du hjälp med en leverans? Kontakta",
    "Returns & Refunds": "Returer och återbetalning",
    "Returns & Refunds | Kavorix": "Returer och återbetalning | Kavorix",
    "Review the Kavorix return and refund conditions below.": "Läs igenom Kavorix villkor för returer och återbetalning nedan.",
    "14-day return window": "14 dagars returrätt",
    "You may request a return within 14 days. Returned items must be unused and in their original packaging.": "Du kan begära retur inom 14 dagar. Produkten ska vara oanvänd och ligga i originalförpackningen.",
    "Change-of-mind returns": "Retur vid ångrat köp",
    "If you return an item because you changed your mind, you are responsible for the return shipping cost.": "Om du returnerar en produkt för att du har ångrat köpet står du själv för returfrakten.",
    "Damaged or incorrect items": "Skadade eller felaktiga produkter",
    "If your order arrives damaged or you receive the wrong item, contact us within 7 days and include photos showing the issue. We will provide a replacement or refund at no cost to you.": "Om beställningen kommer fram skadad eller innehåller fel produkt ska du kontakta oss inom 7 dagar och bifoga bilder som visar problemet. Vi ordnar en ersättningsprodukt eller återbetalning utan kostnad för dig.",
    "Refund processing": "Återbetalning",
    "Approved refunds are issued through Stripe. Please allow 5–10 business days for the refund to appear, depending on your payment provider.": "Godkända återbetalningar görs via Stripe. Det kan ta 5–10 arbetsdagar innan pengarna syns på kontot, beroende på din betaltjänst.",
    "To start a return or report an order issue, email": "För att begära retur eller anmäla ett problem med en beställning, mejla",
    "Privacy Policy": "Integritetspolicy",
    "Privacy Policy | Kavorix": "Integritetspolicy | Kavorix",
    "This notice explains how Kavorix handles personal information in connection with orders and customer support.": "Här beskriver vi hur Kavorix hanterar personuppgifter i samband med beställningar och kundsupport.",
    "Data controller and registered details": "Personuppgiftsansvarig och företagsuppgifter",
    "Legal entity name: To be updated.": "Företagsnamn: Uppdateras.",
    "Registered address: To be updated.": "Registrerad adress: Uppdateras.",
    "Information we collect": "Uppgifter vi samlar in",
    "We collect only order and contact information needed to fulfil orders and respond to customer enquiries, including your name, email address, and shipping address where required for delivery.": "Vi samlar bara in de beställnings- och kontaktuppgifter som behövs för att hantera beställningar och svara på frågor. Det kan vara namn, e-postadress och leveransadress när det behövs för leveransen.",
    "Payments": "Betalningar",
    "Payments are processed by Stripe. Kavorix does not store payment card details on its own servers.": "Betalningar hanteras av Stripe. Kavorix lagrar inte kortuppgifter på egna servrar.",
    "Service providers and hosting": "Tjänsteleverantörer och webbhotell",
    "Kavorix uses Neon PostgreSQL for database services and Cloudflare for website hosting. These providers support the operation of the store.": "Kavorix använder Neon PostgreSQL för databastjänster och Cloudflare för webbhotell. Tjänsterna används för att driva butiken.",
    "Cookies": "Kakor",
    "We use essential cookies only, where needed for core website functionality.": "Vi använder endast nödvändiga kakor för webbplatsens grundläggande funktioner.",
    "How we use and share information": "Så använder och delar vi uppgifter",
    "Personal information is used for order fulfilment and customer support. We do not sell your personal data.": "Personuppgifter används för att hantera beställningar och ge kundsupport. Vi säljer inte dina personuppgifter.",
    "Your GDPR rights": "Dina rättigheter enligt GDPR",
    "You may request access to or deletion of your personal information by emailing": "Du kan begära att få tillgång till eller radera dina personuppgifter genom att mejla",
    "Data retention": "Lagring av uppgifter",
    "Data is kept only as long as needed for order fulfillment, customer support, and legal/accounting obligations.": "Vi sparar uppgifter bara så länge det behövs för beställningar, kundsupport och lagstadgade krav på bokföring.",
    "Contact and policy details": "Kontakt och policyinformation",
    "For privacy questions, GDPR data access requests, or deletion requests, contact": "För frågor om integritet, begäran om registerutdrag eller radering, kontakta",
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
    setLanguage("en");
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
