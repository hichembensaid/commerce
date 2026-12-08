import { DOCUMENT } from '@angular/common';
import { DestroyRef, effect, inject, Injectable, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SiteSettingsService } from './data/site-settings.service';

type PageMetadata = { title: string; description?: string; exactTitle?: boolean; robots?: string };

@Injectable({ providedIn: 'root' })
export class SiteSeoService {
  private readonly settings = inject(SiteSettingsService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly routeTitle = signal('');
  private readonly page = signal<{ metadata: PageMetadata; scope: symbol } | null>(null);

  constructor() {
    const icons = Array.from(this.document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"], link[rel="apple-touch-icon"]'));
    const originalIcons = icons.map(icon => ({ icon, href: icon.getAttribute('href'), type: icon.getAttribute('type') }));
    let addedIcon: HTMLLinkElement | undefined;
    const restoreIcons = () => {
      addedIcon?.remove();
      addedIcon = undefined;
      for (const { icon, href, type } of originalIcons) {
        if (href !== null) icon.setAttribute('href', href);
        else icon.removeAttribute('href');
        if (type !== null) icon.setAttribute('type', type);
        else icon.removeAttribute('type');
      }
    };
    inject(DestroyRef).onDestroy(restoreIcons);
    effect(() => {
      const settings = this.settings.data();
      const page = this.page()?.metadata;
      const label = page?.title ?? this.routeTitle();
      this.title.setTitle(page?.exactTitle ? label
        : label ? [label, settings?.siteName].filter(Boolean).join(' | ')
          : settings?.metaTitle || settings?.siteName || 'Boutique');
      const description = page?.description || settings?.metaDescription;
      if (description) this.meta.updateTag({ name: 'description', content: description });
      else this.meta.removeTag('name="description"');
      if (page?.robots) this.meta.updateTag({ name: 'robots', content: page.robots });
      else this.meta.removeTag('name="robots"');
      if (settings?.favicon) {
        if (!icons.length && !addedIcon) {
          addedIcon = this.document.createElement('link');
          addedIcon.rel = 'icon';
          this.document.head.appendChild(addedIcon);
        }
        for (const icon of addedIcon ? [addedIcon] : icons) {
          icon.href = settings.favicon;
          icon.removeAttribute('type');
        }
      } else {
        restoreIcons();
      }
    });
  }

  setRouteTitle(title: string): void {
    this.routeTitle.set(title);
  }

  setPage(metadata: PageMetadata): () => void {
    const scope = Symbol();
    this.page.set({ metadata, scope });
    return () => {
      if (this.page()?.scope === scope) this.page.set(null);
    };
  }
}

@Injectable()
export class SiteTitleStrategy extends TitleStrategy {
  private readonly seo = inject(SiteSeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.seo.setRouteTitle(this.buildTitle(snapshot) ?? '');
  }
}
