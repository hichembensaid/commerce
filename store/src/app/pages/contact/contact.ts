import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  host: { class: 'page-information page-contact page-content-wide', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly notice = signal('');
  protected readonly topics = [
    { value: 'order', label: 'Commande et livraison' },
    { value: 'account', label: 'Compte et profil' },
    { value: 'seller', label: 'Vendre sur L\'Art du Meuble Office' },
    { value: 'payment', label: 'Paiement et remboursements' },
    { value: 'other', label: 'Autre chose' },
  ];

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    topic: ['', Validators.required],
    url: ['', [Validators.pattern(/^https?:\/\/\S+$/), Validators.maxLength(300)]],
    message: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notice.set('Veuillez corriger les champs signalés.');
      return;
    }
    // Démo : aucun envoi, le service sera branché plus tard.
    this.form.reset();
    this.notice.set('Merci pour votre message ! Notre équipe vous répondra dans les plus brefs délais.');
  }
}
