/* =========================================================================
   ANNONCES LUMIA · bannières et fenêtres d'annonce
   =========================================================================
   Fichier ÉCRIT PAR L'ADMINISTRATION (php/admin/) : ne pas le modifier à la
   main, il serait écrasé. Il ne contient que les annonces publiées et non
   terminées, de la plus récente à la plus ancienne ; js/annonces.js affiche
   la première en cours. Dates au format AAAA-MM-JJ, inclusives.
   ========================================================================= */
window.ANNONCES = {
    "bannieres": [
        {
            "debut": "2026-12-08",
            "fin": "2026-12-24",
            "texte": "BOX DE NOËL · 3 coffrets soin du visage dès 75 €, jusqu'au 24 décembre",
            "libelle": "Découvrir",
            "lien": "blog/box-de-noel-lumia-2026.html",
            "active": true
        },
        {
            "debut": "2026-11-23",
            "fin": "2026-11-30",
            "texte": "BLACK FRIDAY · 3 séances laser offertes pour l'achat d'une cure de 7",
            "libelle": "J'en profite",
            "lien": "https://www.planity.com/lumia-04100-manosque",
            "active": true
        }
    ],
    "popups": [
        {
            "debut": "2026-12-08",
            "fin": "2026-12-24",
            "titre": "Les box de Noël LUMIA",
            "texte": [
                "Trois coffrets de soins du visage à offrir ou à s'offrir : L'Essentielle à 75 €, L'Iconique à 110 €, La Prestige à 143 €.",
                "Chacune réunit un soin, une séance de LED et un cosmétique ou un accessoire."
            ],
            "note": [
                "Jusqu'au 24 décembre 2026, par téléphone ou à l'institut.",
                "Valable 6 mois."
            ],
            "image": "assets/box-noel-2026-fenetre.webp",
            "imageAlt": "Affiche des box de Noël LUMIA, rouge et blanche, avec une guirlande de sapin",
            "bouton": "Découvrir les box",
            "lien": "blog/box-de-noel-lumia-2026.html",
            "frequence": "jour",
            "active": true
        },
        {
            "active": true,
            "titre": "Black Friday chez LUMIA",
            "texte": [
                "Pour l'achat d'une cure d'épilation laser de 7 séances, 3 séances vous sont offertes, soit une cure de 10 séances au prix de 7.",
                "Paiement en 3 fois sans frais disponible."
            ],
            "note": [
                "Offre valable jusqu'au 30 novembre 2026.",
                "L'achat doit être réalisé pendant cette période."
            ],
            "image": "assets/laserhomme.webp",
            "imageAlt": "Séance d'épilation laser à l'institut LUMIA à Manosque",
            "bouton": "Profiter de l'offre",
            "lien": "https://www.planity.com/lumia-04100-manosque",
            "debut": "2026-11-23",
            "fin": "2026-11-30",
            "frequence": "jour"
        }
    ]
};
