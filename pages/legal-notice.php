<?php
$todo = '<mark class="legal-todo">[à compléter]</mark>';
$legal = [
    'title' => 'Mentions légales',
    'description' => 'Mentions légales du site L\'art du meuble : éditeur, hébergeur, propriété intellectuelle.',
    'updated' => '30 novembre 2026',
    'intro' => '',
    'sections' => [
        [
            'h' => 'Éditeur du site',
            'ul' => [
                'Nom commercial : L\'art du meuble',
                'Raison sociale et forme juridique : ' . $todo,
                'Adresse : Avenue Farhat Hached (près ISET Radès, café Bir Tarraz), Radès 2040, Tunisie',
                'Téléphone : <a href="tel:+21697603211">+216 97 603 211</a>',
                'Email : <a href="mailto:lart_du_meuble_rades@yahoo.fr">lart_du_meuble_rades@yahoo.fr</a>',
                'Matricule fiscal : ' . $todo,
                'Registre national des entreprises (RNE) : ' . $todo,
                'Directeur de la publication : ' . $todo,
            ],
        ],
        [
            'h' => 'Hébergeur',
            'p' => ['Nom, adresse et contact de l\'hébergeur : ' . $todo],
        ],
        [
            'h' => 'Propriété intellectuelle',
            'p' => ['Les textes, photographies, logos et éléments graphiques du site sont la propriété de L\'art du meuble ou utilisés avec l\'autorisation de leurs titulaires. Toute reproduction ou réutilisation sans accord écrit préalable est interdite.'],
        ],
        [
            'h' => 'Cookies et stockage local',
            'p' => ['Le site n\'utilise pas de cookies publicitaires ni d\'outils de suivi. Il enregistre uniquement dans votre navigateur le contenu de votre panier et le thème (clair ou sombre) pour votre confort. Ces données restent sur votre appareil.'],
        ],
        [
            'h' => 'Données personnelles',
            'p' => ['Voir la <a href="privacy-policy.php">politique de confidentialité</a>.'],
        ],
        [
            'h' => 'Responsabilité',
            'p' => ['Nous veillons à l\'exactitude des informations du site, sans pouvoir garantir l\'absence d\'erreur ou d\'indisponibilité temporaire. Les prix et la disponibilité des produits sont confirmés lors de l\'appel de validation de la commande.'],
        ],
    ],
];
include __DIR__ . '/inc/legal/page.php';
