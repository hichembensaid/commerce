<?php
$todo = '<mark class="legal-todo">[à compléter]</mark>';
$legal = [
    'title' => 'Conditions générales de vente',
    'description' => 'Conditions générales de vente de L\'art du meuble : commande, paiement à la livraison, livraison, retours et garantie.',
    'updated' => '30 novembre 2026',
    'intro' => 'Les présentes conditions générales de vente régissent toute commande passée sur le site de L\'art du meuble. En validant le formulaire de commande, le client reconnaît les avoir lues et acceptées.',
    'sections' => [
        [
            'h' => '1. Vendeur',
            'p' => ['L\'art du meuble, Avenue Farhat Hached (près ISET Radès, café Bir Tarraz), Radès 2040, Tunisie. Téléphone : <a href="tel:+21697603211">+216 97 603 211</a>. Email : <a href="mailto:lart_du_meuble_rades@yahoo.fr">lart_du_meuble_rades@yahoo.fr</a>. Identité légale complète : voir les <a href="legal-notice.php">mentions légales</a>.'],
        ],
        [
            'h' => '2. Produits',
            'p' => ['Les produits proposés sont ceux présentés sur le site, dans la limite des stocks disponibles. Les photographies sont les plus fidèles possible, mais les couleurs, les teintes du bois et les finitions peuvent légèrement varier selon l\'écran et la fabrication. Les dimensions indiquées sont données à titre indicatif.'],
        ],
        [
            'h' => '3. Prix',
            'p' => ['Les prix sont indiqués en dinars tunisiens (DT), toutes taxes comprises. Les frais de livraison ne sont pas inclus dans le prix des produits : ils sont communiqués au client lors de l\'appel de confirmation, avant toute livraison. L\'art du meuble se réserve le droit de modifier ses prix à tout moment ; le prix applicable est celui confirmé au client lors de l\'appel.'],
        ],
        [
            'h' => '4. Commande',
            'p' => [
                'Le client choisit ses produits, les ajoute au panier, puis renseigne le formulaire de commande (nom, téléphone, adresse de livraison). Aucun compte client n\'est nécessaire.',
                'L\'envoi du formulaire constitue une demande de commande. La commande n\'est ferme et définitive qu\'après la confirmation par téléphone avec notre équipe. Nous pouvons refuser ou annuler une commande en cas de produit indisponible, d\'adresse incomplète ou de numéro injoignable.',
            ],
        ],
        [
            'h' => '5. Paiement',
            'p' => ['Le paiement s\'effectue exclusivement en espèces, à la livraison, auprès du livreur, après vérification des produits. Aucun paiement en ligne n\'est demandé ni accepté sur le site.'],
        ],
        [
            'h' => '6. Livraison',
            'p' => ['Les modalités, délais et frais de livraison sont détaillés sur la page <a href="delivery-returns.php">Livraison et retours</a>.'],
        ],
        [
            'h' => '7. Retour et rétractation',
            'p' => ['Les conditions de retour sont détaillées sur la page <a href="delivery-returns.php">Livraison et retours</a>.'],
        ],
        [
            'h' => '8. Garantie',
            'p' => ['Les produits bénéficient de la garantie décrite sur la page <a href="warranty.php">Garantie et service après-vente</a>.'],
        ],
        [
            'h' => '9. Données personnelles',
            'p' => ['Les données collectées lors de la commande servent uniquement à traiter celle-ci. Voir la <a href="privacy-policy.php">politique de confidentialité</a>.'],
        ],
        [
            'h' => '10. Réclamations',
            'p' => ['Pour toute réclamation, le client peut nous contacter par téléphone, par email ou via la page <a href="contact.php">Contact</a>, en indiquant son numéro de commande. Nous nous engageons à répondre dans les meilleurs délais.'],
        ],
        [
            'h' => '11. Droit applicable et litiges',
            'p' => ['Les présentes conditions sont soumises au droit tunisien. En cas de litige, les parties recherchent d\'abord une solution amiable ; à défaut, les tribunaux tunisiens compétents seront saisis. ' . $todo . ' (précisez le tribunal compétent avec votre conseil juridique).'],
        ],
    ],
];
include __DIR__ . '/inc/legal/page.php';
