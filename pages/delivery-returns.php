<?php
$todo = '<mark class="legal-todo">[à compléter]</mark>';
$legal = [
    'title' => 'Livraison et retours',
    'description' => 'Livraison de meubles partout en Tunisie, paiement à la réception, conditions de retour et d\'échange.',
    'updated' => '30 novembre 2026',
    'intro' => 'Nous livrons nos meubles partout en Tunisie. Le paiement se fait en espèces à la livraison.',
    'sections' => [
        [
            'h' => 'Comment se passe la commande ?',
            'ul' => [
                'Vous remplissez le formulaire de commande sur le site.',
                'Notre équipe vous appelle pour confirmer la commande, les produits, l\'adresse et les frais de livraison.',
                'Nous convenons ensemble d\'une date de livraison.',
                'Vous recevez le produit et payez en espèces au livreur après vérification.',
            ],
        ],
        [
            'h' => 'Zones et délais de livraison',
            'p' => [
                'Livraison dans tous les gouvernorats de Tunisie. Le délai dépend du produit (en stock ou sur commande) et de votre zone : il vous est confirmé lors de l\'appel. Délai indicatif : ' . $todo . '.',
            ],
        ],
        [
            'h' => 'Frais de livraison',
            'p' => ['Les frais dépendent de la zone et du volume des produits. Ils vous sont annoncés lors de l\'appel de confirmation, avant toute livraison, et vous restez libre d\'annuler s\'ils ne vous conviennent pas. Livraison offerte à partir de ' . $todo . ' DT d\'achat.'],
        ],
        [
            'h' => 'À la réception',
            'ul' => [
                'Vérifiez l\'état du colis et des produits en présence du livreur.',
                'En cas de dommage ou de produit non conforme, signalez-le immédiatement au livreur et refusez la livraison, ou notez vos réserves.',
                'Prévoyez l\'accès (ascenseur, escaliers, largeur des portes) : indiquez-le lors de l\'appel ou dans la remarque de la commande.',
                'Si vous êtes absent, le livreur vous recontacte pour convenir d\'une nouvelle date.',
            ],
        ],
        [
            'h' => 'Retours et échanges',
            'p' => ['Vous disposez de 10 jours à compter de la réception pour demander un retour, à condition que le produit soit :'],
            'ul' => [
                'dans son état d\'origine, non utilisé, non monté ou remonté dans son emballage ;',
                'accompagné de ses accessoires et de sa notice.',
            ],
        ],
        [
            'h' => 'Produits non retournables',
            'ul' => [
                'les meubles fabriqués ou modifiés sur mesure à votre demande ;',
                'les produits endommagés après réception par une mauvaise utilisation.',
            ],
        ],
        [
            'h' => 'Comment demander un retour ?',
            'p' => ['Appelez-nous au <a href="tel:+21697603211">+216 97 603 211</a> ou écrivez-nous via la page <a href="contact.php">Contact</a> en indiquant votre numéro de commande. Les frais de retour sont à votre charge, sauf si le produit est défectueux ou non conforme : dans ce cas nous les prenons en charge. Le remboursement est effectué selon les modalités convenues avec vous (espèces en magasin ou autre moyen convenu).'],
        ],
    ],
];
include __DIR__ . '/inc/legal/page.php';
