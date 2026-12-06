import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartService);
  });

  it('adds, updates and removes lines', () => {
    const before = cart.count();
    cart.add(
      { id: 'test-item', name: 'Test', image: 'assets/img/product/1.png', price: 1000 },
      2,
    );
    expect(cart.count()).toBe(before + 2);
    cart.setQuantity('test-item', 5);
    expect(cart.count()).toBe(before + 5);
    cart.remove('test-item');
    expect(cart.count()).toBe(before);
  });

  it('restores product images received from Strapi after reloading the service', () => {
    cart.add({ id: 'real-product', name: 'Meuble', image: '/uploads/product/meuble.jpg', price: 180000, url: '/salons/meuble' });
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    expect(TestBed.inject(CartService).items().find((item) => item.id === 'real-product'))
      .toMatchObject({ image: '/uploads/product/meuble.jpg', price: 180000, quantity: 1, url: '/salons/meuble' });
  });
});
