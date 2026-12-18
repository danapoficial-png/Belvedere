/* Three clear steps: receive it, choose it, then prepare the WhatsApp message. */
(() => {
  'use strict';
  const config = window.BELVEDERE_CONFIG || {};
  const site = window.BELVEDERE_SITE;
  if (!site) return;

  const copy = {
    de: {
      language:"Sprache auswählen", backOriginal:"Zurück zur Originalseite", directChat:"Nur eine Frage? Direkt zum WhatsApp-Chat",
      stepPickup:"Schritt 1 · Abholung oder Lieferung", intakeKicker:"Ristorante Belvedere · Pizza zum Mitnehmen", intakeTitle:"Wie möchtest du bestellen?",
      intakeDescription:"Wähle zuerst, wie du deine Bestellung erhalten möchtest. Danach kannst du in Ruhe deine Auswahl zusammenstellen.",
      pickupTitle:"Abholung", pickupDescription:"Direkt im Restaurant abholen", deliveryTitle:"Lieferung", deliveryDescription:"Wir prüfen die Lieferadresse bei deiner Anfrage.",
      pickupAt:"Abholung im Ristorante Belvedere", directions:"Route anzeigen", addressLabel:"Lieferadresse", addressPlaceholder:"Strasse, Hausnummer und Ort",
      deliveryHelp:"Die Lieferung hängt von Adresse und Verfügbarkeit ab. Das Restaurant bestätigt deine Anfrage.", addressError:"Bitte gib für eine Lieferanfrage deine Adresse ein.",
      continueMenu:"Weiter zur Speisekarte", noPayment:"Keine Zahlung auf dieser Website. Wir bestätigen deine Bestellung per WhatsApp.",
      pageKicker:"Eine proposta · direkt bei Belvedere bestellen", pageTitle:"Deine Pizza. Für zu Hause.", pageDescription:"Wähle deine Pizzen und Mengen. Wir bereiten deine Nachricht vor, damit du sie in WhatsApp prüfen und senden kannst.",
      noticeTitle:"WhatsApp nur für Nachrichten.", noticeText:"Bitte rufe uns nicht über WhatsApp an. Deine Bestellung ist erst bestätigt, wenn das Restaurant antwortet.",
      pizzaTitle:"Le nostre pizze", pizzaCount:"{count} Pizzen", pizzaCategory:"Pizza", pastaCategory:"Pasta", meatCategory:"Fleisch", availableNow:"In dieser Vorschau verfügbar", notReady:"Für WhatsApp-Bestellungen noch nicht festgelegt",
      cartTitle:"Deine Bestellung", cartIntro:"Wähle deine Pizzen und Mengen", stepPickupShort:"Abholung / Lieferung", stepMenu:"Speisekarte", stepSend:"WhatsApp senden",
      pickupSummary:"Abholung im Ristorante Belvedere", deliverySummary:"Lieferung an {address}", changeMode:"Lieferart ändern", stepMenuTitle:"Deine Bestellung",
      empty:"Du hast noch keine Pizza ausgewählt.", add:"Hinzufügen", remove:"Entfernen", quantity:"Menge", subtotal:"Zwischensumme",
      totalNote:"Unverbindlicher Richtwert gemäss Speisekarte. Keine Zahlung über diese Website; Lieferkosten sind nicht enthalten.",
      detailsAdd:"+ Detail hinzufügen", detailsHide:"− Detail schliessen", detailsPlaceholder:"Zum Beispiel: ohne Zwiebeln, gut durchgebacken …",
      continueToSpecial:"Weiter zum letzten Schritt", stepThreeTitle:"Sonderwunsch", specialLabel:"Sonderwunsch (optional)",
      specialPlaceholder:"Zum Beispiel: bitte besonders knusprig", specialHelp:"Wir berücksichtigen deinen Wunsch nach Möglichkeit; er ist nicht garantiert.",
      backToSelection:"Zurück zur Auswahl", sendOrder:"Bestellung per WhatsApp senden",
      confirmNote:"WhatsApp öffnet sich mit deinem Nachrichtentext. Prüfe ihn und tippe dort auf Senden.",
      mobileContinue:"Weiter · {count} Pizzen · {total}", footer:"Ristorante Belvedere · Hofstetten-Flüh"
    },
    it: {
      language:"Seleziona la lingua", backOriginal:"Torna al sito originale", directChat:"Solo una domanda? Apri la chat WhatsApp",
      stepPickup:"Passaggio 1 · Ritiro o consegna", intakeKicker:"Ristorante Belvedere · pizza da asporto", intakeTitle:"Come vuoi ordinare?",
      intakeDescription:"Scegli prima come desideri ricevere l’ordine. Poi potrai selezionare con calma ciò che vuoi.",
      pickupTitle:"Ritiro", pickupDescription:"Ritira direttamente al ristorante", deliveryTitle:"Consegna", deliveryDescription:"Verifichiamo l’indirizzo quando riceviamo la richiesta.",
      pickupAt:"Ritiro al Ristorante Belvedere", directions:"Mostra il percorso", addressLabel:"Indirizzo di consegna", addressPlaceholder:"Via, numero civico e località",
      deliveryHelp:"La consegna dipende dall’indirizzo e dalla disponibilità. Il ristorante confermerà la richiesta.", addressError:"Inserisci l’indirizzo per richiedere la consegna.",
      continueMenu:"Vai al menù", noPayment:"Nessun pagamento su questo sito. Confermeremo l’ordine su WhatsApp.",
      pageKicker:"Una proposta · ordina direttamente al Belvedere", pageTitle:"La tua pizza. A casa tua.", pageDescription:"Scegli le pizze e le quantità. Prepariamo il messaggio così potrai controllarlo e inviarlo su WhatsApp.",
      noticeTitle:"WhatsApp solo per messaggi.", noticeText:"Ti preghiamo di non chiamarci tramite WhatsApp. L’ordine è confermato solo quando risponde il ristorante.",
      pizzaTitle:"Le nostre pizze", pizzaCount:"{count} pizze", pizzaCategory:"Pizza", pastaCategory:"Pasta", meatCategory:"Carne", availableNow:"Disponibile in questa anteprima", notReady:"Non ancora disponibile per ordini WhatsApp",
      cartTitle:"Il tuo ordine", cartIntro:"Scegli pizze e quantità", stepPickupShort:"Ritiro / consegna", stepMenu:"Menù", stepSend:"Invia su WhatsApp",
      pickupSummary:"Ritiro al Ristorante Belvedere", deliverySummary:"Consegna a {address}", changeMode:"Modifica modalità", stepMenuTitle:"Il tuo ordine",
      empty:"Non hai ancora scelto una pizza.", add:"Aggiungi", remove:"Rimuovi", quantity:"Quantità", subtotal:"Subtotale indicativo",
      totalNote:"Importo indicativo secondo il menù. Nessun pagamento tramite il sito; le spese di consegna non sono incluse.",
      detailsAdd:"+ Aggiungi un dettaglio", detailsHide:"− Chiudi dettaglio", detailsPlaceholder:"Per esempio: senza cipolle, ben cotta …",
      continueToSpecial:"Continua all’ultimo passaggio", stepThreeTitle:"Richiesta speciale", specialLabel:"Richiesta speciale (facoltativa)",
      specialPlaceholder:"Per esempio: ben croccante", specialHelp:"Faremo il possibile per soddisfare la richiesta, ma non è garantito.",
      backToSelection:"Torna alla scelta", sendOrder:"Invia l’ordine su WhatsApp",
      confirmNote:"WhatsApp si apre con il messaggio pronto. Controllalo e premi Invia.",
      mobileContinue:"Continua · {count} pizze · {total}", footer:"Ristorante Belvedere · Hofstetten-Flüh"
    },
    fr: {
      language:"Choisir la langue", backOriginal:"Retour au site original", directChat:"Une question ? Ouvrir le chat WhatsApp",
      stepPickup:"Étape 1 · À emporter ou livraison", intakeKicker:"Ristorante Belvedere · pizza à emporter", intakeTitle:"Comment souhaitez-vous commander ?",
      intakeDescription:"Choisissez d’abord comment recevoir votre commande. Vous pourrez ensuite composer votre sélection tranquillement.",
      pickupTitle:"À emporter", pickupDescription:"Retrait directement au restaurant", deliveryTitle:"Livraison", deliveryDescription:"Nous vérifions l’adresse avec votre demande.",
      pickupAt:"Retrait au Ristorante Belvedere", directions:"Voir l’itinéraire", addressLabel:"Adresse de livraison", addressPlaceholder:"Rue, numéro et localité",
      deliveryHelp:"La livraison dépend de l’adresse et des disponibilités. Le restaurant confirmera la demande.", addressError:"Veuillez saisir l’adresse pour demander une livraison.",
      continueMenu:"Continuer vers la carte", noPayment:"Aucun paiement sur ce site. Nous confirmerons la commande sur WhatsApp.",
      pageKicker:"Une proposta · commander directement au Belvedere", pageTitle:"Votre pizza. À la maison.", pageDescription:"Choisissez vos pizzas et les quantités. Nous préparons le message pour que vous puissiez le vérifier et l’envoyer sur WhatsApp.",
      noticeTitle:"WhatsApp uniquement pour les messages.", noticeText:"Merci de ne pas nous appeler via WhatsApp. La commande est confirmée uniquement après la réponse du restaurant.",
      pizzaTitle:"Le nostre pizze", pizzaCount:"{count} pizzas", pizzaCategory:"Pizza", pastaCategory:"Pâtes", meatCategory:"Viande", availableNow:"Disponible dans cet aperçu", notReady:"Pas encore défini pour les commandes WhatsApp",
      cartTitle:"Votre commande", cartIntro:"Choisissez vos pizzas et quantités", stepPickupShort:"Retrait / livraison", stepMenu:"Carte", stepSend:"Envoyer WhatsApp",
      pickupSummary:"Retrait au Ristorante Belvedere", deliverySummary:"Livraison à {address}", changeMode:"Modifier le mode", stepMenuTitle:"Votre commande",
      empty:"Vous n’avez pas encore choisi de pizza.", add:"Ajouter", remove:"Retirer", quantity:"Quantité", subtotal:"Sous-total indicatif",
      totalNote:"Montant indicatif selon la carte. Aucun paiement sur le site ; les frais de livraison ne sont pas inclus.",
      detailsAdd:"+ Ajouter un détail", detailsHide:"− Fermer le détail", detailsPlaceholder:"Par exemple : sans oignons, bien cuite …",
      continueToSpecial:"Passer à la dernière étape", stepThreeTitle:"Demande particulière", specialLabel:"Demande particulière (facultatif)",
      specialPlaceholder:"Par exemple : bien croustillante", specialHelp:"Nous en tiendrons compte si possible, sans garantie.",
      backToSelection:"Retour à la sélection", sendOrder:"Envoyer la commande par WhatsApp",
      confirmNote:"WhatsApp s’ouvre avec le message prêt. Vérifiez-le puis appuyez sur Envoyer.",
      mobileContinue:"Continuer · {count} pizzas · {total}", footer:"Ristorante Belvedere · Hofstetten-Flüh"
    },
    en: {
      language:"Select language", backOriginal:"Back to the original website", directChat:"Just a question? Open WhatsApp chat",
      stepPickup:"Step 1 · Pickup or delivery", intakeKicker:"Ristorante Belvedere · pizza to take away", intakeTitle:"How would you like to order?",
      intakeDescription:"First choose how you would like to receive your order. Then you can take your time choosing your food.",
      pickupTitle:"Pickup", pickupDescription:"Collect directly at the restaurant", deliveryTitle:"Delivery", deliveryDescription:"We will check your address with your request.",
      pickupAt:"Pickup at Ristorante Belvedere", directions:"View directions", addressLabel:"Delivery address", addressPlaceholder:"Street, number and town",
      deliveryHelp:"Delivery depends on the address and availability. The restaurant will confirm your request.", addressError:"Enter your address to request delivery.",
      continueMenu:"Continue to the menu", noPayment:"No payment on this website. We will confirm your order on WhatsApp.",
      pageKicker:"Una proposta · order directly from Belvedere", pageTitle:"Your pizza. At home.", pageDescription:"Choose your pizzas and quantities. We’ll prepare the message so you can review and send it in WhatsApp.",
      noticeTitle:"WhatsApp messages only.", noticeText:"Please do not call us on WhatsApp. Your order is confirmed only after the restaurant replies.",
      pizzaTitle:"Le nostre pizze", pizzaCount:"{count} pizzas", pizzaCategory:"Pizza", pastaCategory:"Pasta", meatCategory:"Meat", availableNow:"Available in this preview", notReady:"Not yet available for WhatsApp orders",
      cartTitle:"Your order", cartIntro:"Choose your pizzas and quantities", stepPickupShort:"Pickup / delivery", stepMenu:"Menu", stepSend:"Send WhatsApp",
      pickupSummary:"Pickup at Ristorante Belvedere", deliverySummary:"Delivery to {address}", changeMode:"Change delivery type", stepMenuTitle:"Your order",
      empty:"You have not selected a pizza yet.", add:"Add", remove:"Remove", quantity:"Quantity", subtotal:"Estimated subtotal",
      totalNote:"Guide price based on the menu. No payment on this website; delivery charges are not included.",
      detailsAdd:"+ Add a detail", detailsHide:"− Close detail", detailsPlaceholder:"For example: no onions, extra crispy …",
      continueToSpecial:"Continue to the final step", stepThreeTitle:"Special request", specialLabel:"Special request (optional)",
      specialPlaceholder:"For example: extra crispy", specialHelp:"We will consider the request if possible, but cannot guarantee it.",
      backToSelection:"Back to selection", sendOrder:"Send order via WhatsApp",
      confirmNote:"WhatsApp will open with your message ready. Review it and press Send.",
      mobileContinue:"Continue · {count} pizzas · {total}", footer:"Ristorante Belvedere · Hofstetten-Flüh"
    },
    es: {
      language:"Elegir idioma", backOriginal:"Volver a la web original", directChat:"¿Solo una consulta? Abrir chat de WhatsApp",
      stepPickup:"Paso 1 · Recoger o entrega", intakeKicker:"Ristorante Belvedere · pizza para llevar", intakeTitle:"¿Cómo quieres hacer tu pedido?",
      intakeDescription:"Primero elige cómo quieres recibir el pedido. Después podrás escoger con calma lo que quieras.",
      pickupTitle:"Recoger", pickupDescription:"Recógelo directamente en el restaurante", deliveryTitle:"Entrega", deliveryDescription:"Comprobaremos la dirección al recibir la solicitud.",
      pickupAt:"Recogida en Ristorante Belvedere", directions:"Ver dirección y ruta", addressLabel:"Dirección de entrega", addressPlaceholder:"Calle, número y localidad",
      deliveryHelp:"La entrega depende de la dirección y disponibilidad. El restaurante confirmará la solicitud.", addressError:"Escribe la dirección para solicitar la entrega.",
      continueMenu:"Continuar a la carta", noPayment:"No se paga en esta web. Confirmaremos el pedido por WhatsApp.",
      pageKicker:"Una propuesta · pide directamente al Belvedere", pageTitle:"Tu pizza. Para disfrutar en casa.", pageDescription:"Elige tus pizzas y cantidades. Prepararemos el mensaje para que lo revises y lo envíes por WhatsApp.",
      noticeTitle:"WhatsApp solo para mensajes.", noticeText:"Por favor, no nos llames por WhatsApp. El pedido queda confirmado cuando responde el restaurante.",
      pizzaTitle:"Le nostre pizze", pizzaCount:"{count} pizzas", pizzaCategory:"Pizza", pastaCategory:"Pasta", meatCategory:"Carne", availableNow:"Disponible en esta vista previa", notReady:"Aún no definido para pedidos por WhatsApp",
      cartTitle:"Tu pedido", cartIntro:"Elige tus pizzas y cantidades", stepPickupShort:"Recoger / entrega", stepMenu:"Carta", stepSend:"Enviar WhatsApp",
      pickupSummary:"Recogida en Ristorante Belvedere", deliverySummary:"Entrega en {address}", changeMode:"Cambiar modalidad", stepMenuTitle:"Tu pedido",
      empty:"Todavía no has elegido ninguna pizza.", add:"Añadir", remove:"Quitar", quantity:"Cantidad", subtotal:"Subtotal orientativo",
      totalNote:"Importe de referencia según la carta. No se paga en esta web; no incluye gastos de entrega.",
      detailsAdd:"+ Añadir un detalle", detailsHide:"− Cerrar detalle", detailsPlaceholder:"Por ejemplo: sin cebolla, bien hecha …",
      continueToSpecial:"Continuar al último paso", stepThreeTitle:"Petición especial", specialLabel:"Petición especial (opcional)",
      specialPlaceholder:"Por ejemplo: bien crujiente", specialHelp:"La tendremos en cuenta si es posible, pero no podemos garantizarla.",
      backToSelection:"Volver a la selección", sendOrder:"Enviar pedido por WhatsApp",
      confirmNote:"WhatsApp se abrirá con el mensaje listo. Revísalo y pulsa Enviar.",
      mobileContinue:"Continuar · {count} pizzas · {total}", footer:"Ristorante Belvedere · Hofstetten-Flüh"
    }
  };

  let language = readLanguage();
  let mode = "pickup";
  let stage = 1;
  const quantities = new Map();
  const itemDetails = new Map();
  const openDetails = new Set();
  const pizzas = site.menu.filter(item => item.category === "pizze");
  const phone = String(config.whatsapp || "41617314287").replace(/\D/g, "");
  const $ = selector => document.querySelector(selector);
  const t = (key, values = {}) => {
    let value = copy[language][key] || copy.de[key] || key;
    Object.entries(values).forEach(([name, replacement]) => { value = value.replaceAll("{" + name + "}", String(replacement)); });
    return value;
  };
  const money = amount => Number(amount || 0).toFixed(2) + " CHF";
  const description = item => window.BelvedereModel?.local(item.description, language) || item.description?.[language] || item.description?.de || "";
  const countItems = () => [...quantities.values()].reduce((sum, value) => sum + value, 0);

  function readLanguage() {
    let saved = "";
    try { saved = localStorage.getItem("belvedere-language") || ""; } catch { /* local storage is optional */ }
    const candidate = saved || config.defaultLanguage || "de";
    return copy[candidate] ? candidate : "de";
  }

  function renderText() {
    document.documentElement.lang = language;
    document.title = t("pageTitle") + " · Ristorante Belvedere";
    $("#order-language").value = language;
    $("#order-language").setAttribute("aria-label", t("language"));
    document.querySelectorAll("[data-copy]").forEach(element => {
      element.textContent = t(element.dataset.copy);
    });
    document.querySelectorAll("[data-placeholder]").forEach(element => {
      element.placeholder = t(element.dataset.placeholder);
    });
    $("#pizza-count").textContent = t("pizzaCount", {count:pizzas.length});
    updateModeSummary();
    renderPizzas();
    renderCart();
  }

  function renderPizzas() {
    const grid = $("#pizza-grid");
    grid.replaceChildren();
    pizzas.forEach((item, index) => {
      const quantity = quantities.get(String(item.id)) || 0;
      const card = document.createElement("article");
      card.className = "pizza-card";
      card.dataset.id = item.id;
      const title = document.createElement("h3");
      title.textContent = item.name;
      const desc = document.createElement("p");
      desc.className = "desc";
      desc.textContent = description(item);
      const footer = document.createElement("div");
      footer.className = "product-footer";
      const price = document.createElement("span");
      price.className = "product-price";
      price.textContent = money(item.price);
      const controls = document.createElement("div");
      controls.className = "qty";
      const minus = document.createElement("button");
      minus.type = "button";
      minus.dataset.change = "-1";
      minus.dataset.id = item.id;
      minus.textContent = "−";
      minus.disabled = quantity === 0;
      minus.setAttribute("aria-label", t("remove") + " " + item.name);
      const output = document.createElement("output");
      output.textContent = String(quantity);
      output.setAttribute("aria-label", t("quantity"));
      const plus = document.createElement("button");
      plus.type = "button";
      plus.dataset.change = "1";
      plus.dataset.id = item.id;
      plus.textContent = "+";
      plus.setAttribute("aria-label", t("add") + " " + item.name);
      controls.append(minus, output, plus);
      footer.append(price, controls);
      card.append(title, desc, footer);
      grid.append(card);
    });
  }

  function renderCart() {
    const list = $("#cart-list");
    list.replaceChildren();
    let subtotal = 0;
    pizzas.forEach(item => {
      const key = String(item.id);
      const quantity = quantities.get(key) || 0;
      if (!quantity) return;
      subtotal += Number(item.price || 0) * quantity;
      const row = document.createElement("li");
      row.className = "cart-line";
      const head = document.createElement("div");
      head.className = "cart-line-head";
      const name = document.createElement("span");
      name.className = "line-name";
      name.textContent = quantity + " × " + item.name;
      const price = document.createElement("span");
      price.className = "line-price";
      price.textContent = money(Number(item.price || 0) * quantity);
      head.append(name, price);
      const toggle = document.createElement("button");
      toggle.className = "detail-toggle";
      toggle.type = "button";
      toggle.dataset.detailToggle = key;
      toggle.textContent = openDetails.has(key) ? t("detailsHide") : t("detailsAdd");
      const editor = document.createElement("div");
      editor.className = "line-detail";
      editor.hidden = !openDetails.has(key);
      const textarea = document.createElement("textarea");
      textarea.rows = 2;
      textarea.dataset.productDetail = key;
      textarea.value = itemDetails.get(key) || "";
      textarea.placeholder = t("detailsPlaceholder");
      textarea.setAttribute("aria-label", t("detailsAdd") + " — " + item.name);
      editor.append(textarea);
      row.append(head, toggle, editor);
      list.append(row);
    });
    const hasItems = countItems() > 0;
    $("#empty").hidden = hasItems;
    list.hidden = !hasItems;
    $("#total-row").hidden = !hasItems;
    $("#total-note").hidden = !hasItems;
    $("#total").textContent = money(subtotal);
    $("#to-special").disabled = !hasItems;
    $("#send-order").disabled = !hasItems;
    const mobile = $("#mobile-checkout");
    mobile.hidden = !hasItems || stage !== 2;
    $("#mobile-checkout-count").textContent = t("mobileContinue", {count:countItems(),total:money(subtotal)});
  }

  function updateMode(nextMode) {
    mode = nextMode === "delivery" ? "delivery" : "pickup";
    document.querySelectorAll(".choice[data-mode]").forEach(button => {
      const selected = button.dataset.mode === mode;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.style.viewTransitionName = selected && stage === 1 ? "delivery-choice" : "";
    });
    $("#pickup-info").hidden = mode === "delivery";
    $("#delivery-fields").hidden = mode !== "delivery";
    $("#address-error").hidden = true;
    updateModeSummary();
  }

  function updateModeSummary() {
    const summary = $(".mode-summary");
    if (!summary) return;
    summary.style.viewTransitionName = stage >= 2 ? "delivery-choice" : "";
    $("#mode-summary-label").textContent = mode === "delivery" ? t("deliveryTitle") : t("pickupTitle");
    const address = $("#delivery-address")?.value.trim();
    $("#mode-summary-text").textContent = mode === "delivery"
      ? t("deliverySummary", {address:address || t("addressLabel")})
      : t("pickupSummary");
  }

  function setStage(nextStage) {
    stage = nextStage;
    document.querySelectorAll(".progress-step").forEach(step => {
      const value = Number(step.dataset.step);
      step.classList.toggle("is-current", value === stage);
      step.classList.toggle("is-complete", value < stage);
    });
    $("#step-three").hidden = stage !== 3;
    $("#to-special").hidden = stage === 3;
    $("#mobile-checkout").hidden = countItems() === 0 || stage !== 2;
    updateModeSummary();
    renderCart();
  }

  function changePage(update, from, to) {
    if (document.startViewTransition) {
      const transition = document.startViewTransition(() => update());
      transition.finished.then(() => window.scrollTo(0, 0)).catch(() => {});
      return;
    }
    from.classList.add("motion-leave");
    window.setTimeout(() => {
      update();
      to.classList.add("motion-enter");
      window.scrollTo(0, 0);
      window.setTimeout(() => {
        from.classList.remove("motion-leave");
        to.classList.remove("motion-enter");
      }, 1050);
    }, 650);
  }

  function continueToMenu() {
    if (mode === "delivery" && !$("#delivery-address").value.trim()) {
      $("#address-error").textContent = t("addressError");
      $("#address-error").hidden = false;
      $("#delivery-address").focus();
      return;
    }
    const intake = $("#order-intake");
    const content = $("#order-content");
    changePage(() => {
      intake.hidden = true;
      content.hidden = false;
      setStage(2);
    }, intake, content);
  }

  function returnToDelivery() {
    const intake = $("#order-intake");
    const content = $("#order-content");
    changePage(() => {
      content.hidden = true;
      intake.hidden = false;
      setStage(1);
      updateMode(mode);
    }, content, intake);
  }

  function makeGermanMessage() {
    const lines = pizzas.filter(item => quantities.get(String(item.id))).map(item => {
      const key = String(item.id);
      const line = "• " + quantities.get(key) + " × " + item.name;
      const detail = (itemDetails.get(key) || "").trim();
      return detail ? line + "\n  Zusatz: " + detail : line;
    });
    let message = "Guten Tag! Ich möchte gerne folgende Bestellung aufgeben:\n\nArt der Bestellung: " + (mode === "delivery" ? "Lieferung" : "Abholung") + "\n\n" + lines.join("\n");
    if (mode === "delivery") message += "\n\nLieferadresse: " + $("#delivery-address").value.trim();
    else message += "\n\nAbholung im Ristorante Belvedere, Flühstrasse 30, 4114 Hofstetten-Flüh.";
    const special = $("#special").value.trim();
    if (special) message += "\n\nSonderwunsch (nicht garantiert): " + special;
    message += "\n\nBitte bestätigen Sie mir, ob die Bestellung möglich ist und wann sie " + (mode === "delivery" ? "geliefert werden kann" : "abholbereit ist") + ". Vielen Dank!";
    return message;
  }

  $("#order-language").addEventListener("change", event => {
    language = copy[event.target.value] ? event.target.value : "de";
    try { localStorage.setItem("belvedere-language", language); } catch { /* optional */ }
    renderText();
  });
  document.querySelectorAll(".choice[data-mode]").forEach(button => {
    button.addEventListener("click", () => updateMode(button.dataset.mode));
  });
  $("#delivery-address").addEventListener("input", () => {
    $("#address-error").hidden = true;
    updateModeSummary();
  });
  $("#intake-next").addEventListener("click", continueToMenu);
  $("#back-menu").addEventListener("click", event => {
    event.preventDefault();
    window.location.href = "index.html";
  });
  document.querySelector(".brand").addEventListener("click", event => {
    event.preventDefault();
    window.location.href = "index.html";
  });
  $("#pizza-grid").addEventListener("click", event => {
    const button = event.target.closest("button[data-change]");
    if (!button) return;
    const item = pizzas.find(entry => String(entry.id) === button.dataset.id);
    if (!item) return;
    const key = String(item.id);
    const quantity = Math.max(0, (quantities.get(key) || 0) + Number(button.dataset.change));
    if (quantity) quantities.set(key, quantity);
    else {
      quantities.delete(key);
      itemDetails.delete(key);
      openDetails.delete(key);
    }
    const card = button.closest(".pizza-card");
    card.querySelector("output").textContent = String(quantity);
    card.querySelector('button[data-change="-1"]').disabled = quantity === 0;
    renderCart();
  });
  $("#cart-list").addEventListener("click", event => {
    const button = event.target.closest("[data-detail-toggle]");
    if (!button) return;
    const id = String(button.dataset.detailToggle);
    openDetails.has(id) ? openDetails.delete(id) : openDetails.add(id);
    renderCart();
    if (openDetails.has(id)) $("#cart-list").querySelector('[data-product-detail="' + CSS.escape(id) + '"]')?.focus();
  });
  $("#cart-list").addEventListener("input", event => {
    const textarea = event.target.closest("[data-product-detail]");
    if (textarea) itemDetails.set(String(textarea.dataset.productDetail), textarea.value);
  });
  $("#to-special").addEventListener("click", () => {
    if (!countItems()) return;
    if (document.startViewTransition) {
      const transition = document.startViewTransition(() => setStage(3));
      transition.finished.then(() => $("#special").focus()).catch(() => {});
    } else {
      $("#step-three").classList.add("motion-enter");
      setStage(3);
      window.setTimeout(() => $("#step-three").classList.remove("motion-enter"), 1050);
      $("#special").focus();
    }
  });
  $("#back-to-selection").addEventListener("click", () => {
    if (document.startViewTransition) document.startViewTransition(() => setStage(2));
    else setStage(2);
  });
  $("#back-to-intake").addEventListener("click", returnToDelivery);
  $("#mobile-checkout").addEventListener("click", () => $("#to-special").click());
  $("#send-order").addEventListener("click", () => {
    if (!countItems()) return;
    const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(makeGermanMessage());
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  });

  updateMode("pickup");
  renderText();
})();
