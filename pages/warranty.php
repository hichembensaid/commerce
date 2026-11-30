<?php
$todo = '<mark class="legal-todo">[à compléter]</mark>';
$legal = [
    'title' => 'Garantie et service après-vente',
    'description' => 'Garantie de nos meubles et procédure de service après-vente de L\'art du meuble.',
    'updated' => '30 novembre 2026',
    'intro' => 'Nos meubles sont garantis contre les défauts de fabrication et les non-conformités.',
    'sections' => [
        [
            'h' => 'Durée de la garantie',
            'p' => ['Durée de la garantie : ' . $todo . ' à compter de la date de livraison. La facture ou le numéro de commande fait foi.'],
        ],
        [
            'h' => 'Ce que couvre la garantie',
            'ul' => [
                'les défauts de fabrication et vices cachés (structure, assemblage, mécanismes) ;',
                'les produits non conformes à la commande confirmée ;',
                'les dommages constatés à la livraison, signalés selon la procédure de réception.',
            ],
        ],
        [
            'h' => 'Ce qui n\'est pas couvert',
            'ul' => [
                'l\'usure normale (tissus, finitions, mousse) ;',
                'les dommages dus à une mauvaise utilisation, un choc, une charge excessive ou un mauvais montage ;',
                'les dégâts causés par l\'humidité, la chaleur ou l\'exposition prolongée au soleil ;',
                'les modifications ou réparations effectuées par un tiers.',
            ],
        ],
        [
            'h' => 'Comment faire jouer la garantie ?',
            'ul' => [
                'Contactez-nous par téléphone au <a href="tel:+21697603211">+216 97 603 211</a> ou via la page <a href="contact.php">Contact</a>.',
                'Indiquez votre numéro de commande et décrivez le problème.',
                'Joignez des photos du défaut et de l\'étiquette du produit si possible.',
                'Nous étudions votre demande puis proposons une réparation, un remplacement des pièces ou du produit.',
            ],
        ],
        [
            'h' => 'Conseils d\'entretien',
            'ul' => [
                'Nettoyez avec un chiffon doux légèrement humide, sans produit abrasif.',
                'Évitez les sources de chaleur et l\'humidité directe.',
                'Respectez les charges maximales indiquées pour chaque produit.',
            ],
        ],
    ],
];
include __DIR__ . '/inc/legal/page.php';
