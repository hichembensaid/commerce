<?php
$todo = '<mark class="legal-todo">[à compléter]</mark>';
$legal = [
    'title' => 'Politique de confidentialité',
    'description' => 'Comment L\'art du meuble collecte et utilise vos données personnelles lors d\'une commande ou d\'un contact.',
    'updated' => '30 novembre 2026',
    'intro' => 'Cette politique explique quelles données nous collectons lorsque vous passez commande ou nous contactez, et comment nous les utilisons.',
    'sections' => [
        [
            'h' => 'Responsable du traitement',
            'p' => ['L\'art du meuble, Avenue Farhat Hached, Radès 2040, Tunisie. <a href="mailto:lart_du_meuble_rades@yahoo.fr">lart_du_meuble_rades@yahoo.fr</a> · <a href="tel:+21697603211">+216 97 603 211</a>.'],
        ],
        [
            'h' => 'Données collectées',
            'p' => ['Il n\'y a pas de compte client. Nous collectons uniquement ce que vous saisissez :'],
            'ul' => [
                'lors d\'une commande : nom et prénom, numéro de téléphone, adresse email (facultative), gouvernorat, ville, adresse de livraison, remarque, ainsi que les produits commandés ;',
                'lors d\'un message via la page Contact : nom, email et contenu du message.',
            ],
        ],
        [
            'h' => 'Pourquoi nous les utilisons',
            'ul' => [
                'vous appeler pour confirmer votre commande et organiser la livraison ;',
                'préparer et livrer votre commande, assurer le service après-vente ;',
                'répondre à vos messages ;',
                'respecter nos obligations légales et comptables.',
            ],
        ],
        [
            'h' => 'Partage des données',
            'p' => ['Nous ne vendons pas vos données. Votre nom, téléphone et adresse peuvent être transmis au livreur uniquement pour effectuer la livraison.'],
        ],
        [
            'h' => 'Durée de conservation',
            'p' => ['Les données de commande sont conservées pendant ' . $todo . ' (durée nécessaire à la gestion de la commande, de la garantie et des obligations légales), puis supprimées ou anonymisées.'],
        ],
        [
            'h' => 'Stockage dans votre navigateur',
            'p' => ['Votre panier et votre préférence de thème sont enregistrés dans votre navigateur. Ils ne sont pas envoyés à des tiers. Aucun cookie publicitaire ou de suivi n\'est utilisé.'],
        ],
        [
            'h' => 'Vos droits',
            'p' => ['Conformément à la loi tunisienne sur la protection des données personnelles, vous pouvez demander l\'accès, la rectification ou la suppression de vos données en nous contactant par téléphone, par email ou via la page <a href="contact.php">Contact</a>.'],
        ],
        [
            'h' => 'Sécurité',
            'p' => ['Nous limitons l\'accès aux données de commande aux personnes qui en ont besoin pour traiter votre commande.'],
        ],
    ],
];
include __DIR__ . '/inc/legal/page.php';
