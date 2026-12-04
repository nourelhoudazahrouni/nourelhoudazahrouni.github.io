
import {
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild
} from '@angular/core';

import { experience } from '../data/portfolio';

import { RevealDirective } from '../ui/reveal.directive';
import { SpriteComponent } from '../ui/sprite.component';

@Component({
  selector: 'app-quests',

  imports: [
    RevealDirective,
    SpriteComponent
  ],

  templateUrl: './quests.component.html',

  styleUrl: './quests.component.css',
})

export class QuestsComponent {

  // Professional experience
  experience = experience;

  // Minecraft rail
  private rail = viewChild<ElementRef<HTMLElement>>('rail');

  // Minecart position
  cart = signal(0);

  // Minecart movement during scrolling
  @HostListener('window:scroll')
  onScroll(): void {

    const railElement = this.rail();

    if (!railElement) {
      return;
    }

    const rect =
      railElement.nativeElement.getBoundingClientRect();

    const t =
      (window.innerHeight * 0.55 - rect.top) /
      Math.max(1, rect.height);

    this.cart.set(
      Math.min(1, Math.max(0, t))
    );

  }

}
