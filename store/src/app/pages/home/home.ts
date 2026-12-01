import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { SwiperOptions } from 'swiper/types';
import { PRODUCTS } from '../../data/products';
import { Countdown } from '../../shared/countdown/countdown';
import { ProductCardFeatured } from '../../shared/product-card-featured/product-card-featured';
import { ProductCardFlash } from '../../shared/product-card-flash/product-card-flash';
import { ProductCardGrid } from '../../shared/product-card-grid/product-card-grid';
import { ProductCardList } from '../../shared/product-card-list/product-card-list';
import { SearchForm } from '../../shared/search-form/search-form';
import { SectionHeading } from '../../shared/section-heading/section-heading';
import { SwiperDirective } from '../../shared/swiper.directive';
import { HeroSlide, HeroSlides } from './hero-slides/hero-slides';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    Countdown,
    HeroSlides,
    ProductCardFeatured,
    ProductCardFlash,
    ProductCardGrid,
    ProductCardList,
    SearchForm,
    SectionHeading,
    SwiperDirective,
  ],
  templateUrl: './home.html',
  // Les styles du thème ciblent `.home-page` comme ancêtre.
  host: { class: 'home-page', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly heroSlides: HeroSlide[] = [
    {
      tone: 'sand',
      eyebrow: 'Salons',
      title: 'L\'assise parfaite',
      text: 'Élégance et bien-être au quotidien.',
      cta: 'Découvrir',
      image: 'assets/img/product/2.png',
      alt: 'Canapé deux places gris à pieds fuselés',
      width: 500,
      height: 375,
      priority: true,
    },
    {
      tone: 'clay',
      eyebrow: 'Luxe intérieur',
      title: 'Le luxe chez vous',
      text: 'Une collection pensée pour votre intérieur.',
      cta: 'Voir la collection',
      image: 'assets/img/product/8.png',
      alt: 'Fauteuil coque gris sur pieds en bois',
      width: 300,
      height: 300,
    },
    {
      tone: 'stone',
      eyebrow: 'Mobilier premium',
      title: 'Harmonie',
      text: 'Vivez le design, chez vous.',
      cta: 'Commander',
      image: 'assets/img/product/5.png',
      alt: 'Fauteuil gris anthracite à pieds en bois clair',
      width: 300,
      height: 300,
    },
  ];

  protected readonly categories = [
    { label: 'Salles à Manger', icon: 'ti-tools-kitchen-2', active: false },
    { label: 'Salons Massif', icon: 'ti-sofa', active: false },
    { label: 'Chambres', icon: 'ti-bed', active: false },
    { label: 'Bureaux', icon: 'ti-device-desktop', active: false },
    { label: 'Tables', icon: 'ti-table', active: false },
    { label: 'Chaises', icon: 'ti-armchair-2', active: false },
    { label: 'Enfants', icon: 'ti-baby-carriage', active: false },
    { label: 'Promotions', icon: 'ti-discount-2', active: true },
  ];

  protected readonly flashEnd = '2027-12-31T14:21:59';
  protected readonly flashOptions: SwiperOptions = {
    slidesPerView: 3,
    spaceBetween: 8,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    speed: 800,
    breakpoints: { 992: { slidesPerView: 4 } },
  };

  protected readonly flashProducts = [
    PRODUCTS.blackTableLamp,
    PRODUCTS.modernSofa,
    PRODUCTS.classicGardenChair,
    PRODUCTS.blackTableLamp,
    PRODUCTS.modernSofa,
    PRODUCTS.classicGardenChair,
  ];

  protected readonly reassurance = [
    { icon: 'ti-truck-delivery', title: 'Livraison à domicile', text: 'Partout en Tunisie' },
    { icon: 'ti-headset', title: 'Assistance en ligne', text: 'Toujours disponible pour vous' },
    { icon: 'ti-tools', title: 'Service de montage', text: 'Livré et monté chez vous' },
  ];

  protected readonly popularProducts = [PRODUCTS.woodenSofa, PRODUCTS.woodenChair, PRODUCTS.roofLamp, PRODUCTS.modernOfficeChair];
  protected readonly bestSellers = [PRODUCTS.modernOfficeChair, PRODUCTS.woodenChair, PRODUCTS.modernSofa, PRODUCTS.roofLamp];
  protected readonly featuredProducts = [PRODUCTS.classicGardenChair, PRODUCTS.woodenSofa, PRODUCTS.blackTableLamp];

  // Chambres et Tables n'ont pas encore de visuel : une icône sert de repère provisoire.
  protected readonly collections = [
    { label: 'Salles à Manger', count: 9, image: 'assets/img/product/8.png', icon: 'ti-tools-kitchen-2' },
    { label: 'Salons', count: 29, image: 'assets/img/product/2.png', icon: 'ti-sofa' },
    { label: 'Chambres', count: 4, image: null, icon: 'ti-bed' },
    { label: 'Bureaux', count: 11, image: 'assets/img/product/7.png', icon: 'ti-device-desktop' },
    { label: 'Chaises', count: 2, image: 'assets/img/product/3.png', icon: 'ti-armchair-2' },
    { label: 'Tables', count: 5, image: null, icon: 'ti-table' },
  ];
}
