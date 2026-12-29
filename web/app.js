
"use strict";

const API = "/api/v1";
const $ = (id) => document.getElementById(id);

let panier = null;
let produits = [];
let notificationTimer;
let panierOccupe = false;

const formatter = new Intl.NumberFormat("fr-MA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

function prixDH(centimes) {
    return `${formatter.format(Number(centimes || 0) / 100)} DH`;
}

function echapper(valeur) {
    return String(valeur ?? "").replace(/[&<>"']/g, (caractere) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function notifier(message, erreur = false) {
    const notification = $("notification");

    notification.textContent = message;
    notification.classList.toggle("error", erreur);
    notification.hidden = false;

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        notification.hidden = true;
    }, 4500);
}

async function api(chemin, options = {}) {
    const reponse = await fetch(`${API}${chemin}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    if (reponse.status === 204) {
        return null;
    }

    const donnees = await reponse.json();

    if (!reponse.ok) {
        let message = donnees.detail || "Une erreur est survenue.";

        if (Array.isArray(message)) {
            message = message.map((e) => e.msg).join(" ; ");
        }

        throw new Error(`HTTP ${reponse.status} : ${message}`);
    }

    return donnees;
}

// --------------------------------------------------
// CATALOGUE
// --------------------------------------------------

function iconeProduit(sku) {
    const prefixe = sku.split("-")[0];

    return {
        ARG: "🫒",
        POT: "🏺",
        TAP: "🧶",
        CUI: "👜",
        ATL: "💻"
    }[prefixe] || "📦";
}

function nomProduit(produit) {
    return produit.nom ?? produit.libelle ?? produit.sku;
}

function prixProduit(produit) {
    return produit.prix_centimes ?? produit.prix ?? 0;
}

function nomCooperative(produit) {
    if (typeof produit.cooperative === "object") {
        return produit.cooperative?.nom || "";
    }

    return produit.cooperative ?? produit.cooperative_nom ?? "";
}

function afficherProduits() {
    $("product-count").textContent =
        `${produits.length} produit(s) disponible(s)`;

    if (!produits.length) {
        $("products").innerHTML =
            "<p>Aucun produit ne correspond à votre recherche.</p>";
        return;
    }

    $("products").innerHTML = produits.map((produit) => {
        const sku = echapper(produit.sku);
        const rupture = produit.stock === 0;

        const stock = produit.stock == null
            ? "Disponible sur commande"
            : rupture
                ? "Rupture de stock"
                : `${produit.stock} en stock`;

        return `
            <article class="product-card">
                <div class="product-visual">
                    ${iconeProduit(produit.sku)}
                </div>

                <div class="product-body">
                    <span class="product-category">
                        ${echapper(produit.categorie || "")}
                    </span>

                    <h3 class="product-name">
                        ${echapper(nomProduit(produit))}
                    </h3>

                    <span class="product-meta">
                        ${echapper(nomCooperative(produit))}
                    </span>

                    <span class="product-meta">
                        Référence : ${sku}
                    </span>

                    <strong class="product-price">
                        ${prixDH(prixProduit(produit))}
                    </strong>

                    <span class="stock ${rupture ? "out" : ""}">
                        ${stock}
                    </span>

                    <span class="product-meta">
                        Délai :
                        ${echapper(produit.delai_jours ??
                            produit.delai_livraison_jours ?? "—")} jour(s)
                    </span>

                    <div class="product-actions">
                        <input type="number"
                               id="qty-${sku}"
                               aria-label="Quantité"
                               value="1"
                               min="1"
                               max="${Math.min(produit.stock ?? 99, 99)}"
                               ${rupture ? "disabled" : ""}>

                        <button type="button"
                                class="btn primary"
                                data-add="${sku}"
                                ${rupture ? "disabled" : ""}>
                            Ajouter
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

async function chargerProduits() {
    const params = new URLSearchParams();

    const recherche = $("search").value.trim();
    const categorie = $("category").value;
    const minimum = $("price-min").value;
    const maximum = $("price-max").value;

    if (recherche) {
        params.set("q", recherche);
    }

    if (categorie) {
        params.set("categorie", categorie);
    }

    if (minimum !== "") {
        params.set("prixMin", Math.round(Number(minimum) * 100));
    }

    if (maximum !== "") {
        params.set("prixMax", Math.round(Number(maximum) * 100));
    }

    if (
        minimum !== "" &&
        maximum !== "" &&
        Number(minimum) > Number(maximum)
    ) {
        throw new Error(
            "Le prix minimum doit être inférieur au prix maximum."
        );
    }

    produits = await api(`/produits?${params.toString()}`);

    afficherProduits();
}

async function chargerCategories() {
    const racine = await api("/categories");
    const select = $("category");

    select.innerHTML = '<option value="">Toutes les catégories</option>';

    function parcourir(categorie, niveau = 0) {
        if (niveau > 0) {
            const option = document.createElement("option");

            option.value = categorie.nom;
            option.textContent =
                `${"— ".repeat(niveau - 1)}${categorie.nom}`;

            select.appendChild(option);
        }

        for (const enfant of categorie.enfants || []) {
            parcourir(enfant, niveau + 1);
        }
    }

    parcourir(racine);
}

// --------------------------------------------------
// PANIER
// --------------------------------------------------

function identifiantPanier() {
    return panier?.id ?? panier?.panier_id;
}

async function creerPanier() {
    panier = await api("/paniers", {
        method: "POST"
    });

    afficherPanier();
}

function lignesPanier() {
    return panier?.lignes || [];
}

function afficherPanier() {
    const lignes = lignesPanier();

    const nombre = lignes.reduce(
        (total, ligne) => total + Number(ligne.quantite || 0),
        0
    );

    $("cart-count").textContent = nombre;
    $("checkout-button").disabled = lignes.length === 0;

    const total = panier?.total_centimes ??
        panier?.sous_total_centimes ??
        panier?.total ??
        lignes.reduce((somme, ligne) => {
            return somme + Number(
                ligne.sous_total_centimes ??
                ligne.total_centimes ??
                (
                    (ligne.prix_unitaire_centimes ??
                     ligne.prix_centimes ?? 0) * ligne.quantite
                )
            );
        }, 0);

    $("cart-total").textContent = prixDH(total);

    if (!lignes.length) {
        $("cart-items").innerHTML = "<p>Votre panier est vide.</p>";
        return;
    }

    $("cart-items").innerHTML = lignes.map((ligne) => {
        const sku = ligne.sku ?? ligne.produit?.sku;

        const produit = produits.find((p) => p.sku === sku);

        const nom = ligne.nom ??
            ligne.produit?.nom ??
            produit?.nom ??
            sku;

        const montant = ligne.sous_total_centimes ??
            ligne.total_centimes ??
            (
                (ligne.prix_unitaire_centimes ??
                 ligne.prix_centimes ??
                 prixProduit(produit || {})) * ligne.quantite
            );

        return `
            <div class="cart-item">
                <div>
                    <strong>${echapper(nom)}</strong>
                    <p>Quantité : ${echapper(ligne.quantite)}</p>
                    <p>${prixDH(montant)}</p>
                </div>

                <div class="cart-item-actions">
                    <button type="button"
                            class="btn secondary"
                            data-increase="${echapper(sku)}">
                        +1
                    </button>

                    <button type="button"
                            class="remove-button"
                            data-remove="${echapper(sku)}">
                        Retirer
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

async function ajouterProduit(sku, quantite) {
    if (panierOccupe) return;

    panierOccupe = true;

    try {
        if (!panier) {
            await creerPanier();
        }

        panier = await api(
            `/paniers/${encodeURIComponent(identifiantPanier())}/lignes`,
            {
                method: "POST",
                body: JSON.stringify({ sku, quantite })
            }
        );

        afficherPanier();
        notifier("Produit ajouté au panier.");
    } catch (erreur) {
        notifier(erreur.message, true);
    } finally {
        panierOccupe = false;
    }
}

async function retirerProduit(sku) {
    if (!panier || panierOccupe) return;

    panierOccupe = true;

    try {
        panier = await api(
            `/paniers/${encodeURIComponent(identifiantPanier())}` +
            `/lignes/${encodeURIComponent(sku)}`,
            { method: "DELETE" }
        );

        afficherPanier();
        notifier("Produit retiré du panier.");
    } catch (erreur) {
        notifier(erreur.message, true);
    } finally {
        panierOccupe = false;
    }
}

// --------------------------------------------------
// COMMANDES ET PAIEMENTS
// --------------------------------------------------

function afficherChampsPaiement() {
    const moyen = $("payment-method").value;

    $("card-fields").hidden = moyen !== "carte";
    $("mobile-fields").hidden = moyen !== "mobile";
}

async function passerCommande(event) {
    event.preventDefault();

    if (panierOccupe) return;

    if (!panier || !lignesPanier().length) {
        notifier("Votre panier est vide.", true);
        return;
    }

    panierOccupe = true;

    const bouton = $("checkout-button");
    bouton.disabled = true;
    bouton.textContent = "Traitement en cours...";

    try {
        const moyen = $("payment-method").value;

        const corps = {
            panier_id: identifiantPanier(),
            moyen: moyen
        };

        if (moyen === "carte") {
            corps.numero_carte = $("card-number").value;
        }

        if (moyen === "mobile") {
            corps.telephone = $("phone").value;
        }

        const commande = await api("/commandes", {
            method: "POST",
            body: JSON.stringify(corps)
        });

        afficherCommande(commande);

        notifier("Commande enregistrée avec succès.");

        panier = null;
        afficherPanier();

        try {
            await creerPanier();
            await chargerProduits();
        } catch (erreur) {
            notifier(
                "Commande enregistrée, mais actualisation impossible.",
                true
            );
        }
    } catch (erreur) {
        notifier(erreur.message, true);
    } finally {
        panierOccupe = false;
        bouton.textContent = "Valider la commande";
        bouton.disabled = lignesPanier().length === 0;
    }
}

function afficherCommande(commande) {
    const resultat = $("order-result");

    const total = commande.total_centimes ??
        commande.montant_total_centimes ??
        commande.total ??
        0;

    const livraison = commande.frais_livraison_centimes ??
        commande.livraison_centimes ??
        commande.frais_livraison ??
        0;

    const delai = commande.delai_livraison_jours ??
        commande.delai_jours ??
        "—";

    resultat.innerHTML = `
        <h3>Commande confirmée</h3>

        <p>
            <strong>Numéro :</strong>
            ${echapper(commande.numero)}
        </p>

        <p>
            <strong>Statut :</strong>
            ${echapper(commande.statut)}
        </p>

        <p>
            <strong>Total :</strong>
            ${prixDH(total)}
        </p>

        <p>
            <strong>Livraison :</strong>
            ${prixDH(livraison)}
        </p>

        <p>
            <strong>Délai :</strong>
            ${echapper(delai)} jour(s)
        </p>

        <p>
            <strong>Référence de paiement :</strong>
            ${echapper(
                commande.reference_paiement ??
                commande.reference ??
                "—"
            )}
        </p>
    `;

    resultat.hidden = false;
}

// --------------------------------------------------
// ASSISTANT IA — RAG
// --------------------------------------------------

function ajouterMessage(texte, type, sources = [], score = null) {
    const message = document.createElement("div");

    message.className = `message ${type}`;
    message.textContent = texte;

    if (sources.length) {
        const bloc = document.createElement("div");
        bloc.className = "sources";

        const titre = document.createElement("strong");
        titre.textContent = "Sources documentaires :";
        bloc.appendChild(titre);

        for (const source of sources) {
            const p = document.createElement("p");
            p.textContent = `• ${source}`;
            bloc.appendChild(p);
        }

        if (score !== null) {
            const p = document.createElement("p");
            p.textContent =
                `Score de pertinence : ${Number(score).toFixed(3)}`;
            bloc.appendChild(p);
        }

        message.appendChild(bloc);
    }

    $("messages").appendChild(message);

    $("messages").scrollTop = $("messages").scrollHeight;

    return message;
}

let assistantOccupe = false;

async function poserQuestion(question) {
    question = question.trim();

    if (!question || assistantOccupe) return;

    if (question.length > 300) {
        notifier("La question est limitée à 300 caractères.", true);
        return;
    }

    assistantOccupe = true;

    ajouterMessage(question, "user");
    $("question").value = "";

    const attente = ajouterMessage(
        "Recherche dans la documentation...",
        "bot"
    );

    const bouton = $("assistant-form").querySelector("button");
    bouton.disabled = true;

    try {
        const resultat = await api("/assistant/questions", {
            method: "POST",
            body: JSON.stringify({ question })
        });

        attente.remove();

        ajouterMessage(
            resultat.reponse,
            "bot",
            resultat.sources || [],
            resultat.score ?? null
        );
    } catch (erreur) {
        attente.remove();

        ajouterMessage(
            `Impossible de répondre : ${erreur.message}`,
            "bot"
        );
    } finally {
        assistantOccupe = false;
        bouton.disabled = false;
    }
}

// --------------------------------------------------
// EVENEMENTS DE L'INTERFACE
// --------------------------------------------------

$("filter-form").addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        await chargerProduits();
    } catch (erreur) {
        notifier(erreur.message, true);
    }
});

$("filter-form").addEventListener("reset", () => {
    setTimeout(() => {
        chargerProduits().catch(
            (erreur) => notifier(erreur.message, true)
        );
    }, 0);
});

$("products").addEventListener("click", (event) => {
    const bouton = event.target.closest("[data-add]");

    if (!bouton) return;

    const sku = bouton.dataset.add;
    const input = $(`qty-${sku}`);
    const quantite = Number(input.value);

    if (!input.checkValidity() || !Number.isInteger(quantite)) {
        notifier("Quantité invalide.", true);
        return;
    }

    ajouterProduit(sku, quantite);
});

$("cart-items").addEventListener("click", (event) => {
    const ajouter = event.target.closest("[data-increase]");
    const retirer = event.target.closest("[data-remove]");

    if (ajouter) {
        ajouterProduit(ajouter.dataset.increase, 1);
    }

    if (retirer) {
        retirerProduit(retirer.dataset.remove);
    }
});

$("payment-method").addEventListener(
    "change",
    afficherChampsPaiement
);

$("checkout-form").addEventListener(
    "submit",
    passerCommande
);

$("assistant-form").addEventListener("submit", (event) => {
    event.preventDefault();
    poserQuestion($("question").value);
});

document.querySelectorAll(".suggestion").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        poserQuestion(bouton.textContent);
    });
});

// --------------------------------------------------
// INITIALISATION
// --------------------------------------------------

async function initialiser() {
    afficherChampsPaiement();
    afficherPanier();

    try {
        await Promise.all([
            chargerCategories(),
            chargerProduits(),
            creerPanier()
        ]);
    } catch (erreur) {
        notifier(
            `Connexion à l'API impossible : ${erreur.message}`,
            true
        );
    }
}

initialiser();
