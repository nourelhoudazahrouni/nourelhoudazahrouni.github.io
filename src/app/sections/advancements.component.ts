
import { Component, inject } from '@angular/core';

import { awards, leadership } from '../data/portfolio';

import { PixelService } from '../pixel/pixel.service';
import { RevealDirective } from '../ui/reveal.directive';
import { SpriteComponent } from '../ui/sprite.component';

@Component({
  selector: 'app-advancements',

  imports: [
    RevealDirective,
    SpriteComponent
  ],

  templateUrl: './advancements.component.html',

  styleUrl: './advancements.component.css',
})

export class AdvancementsComponent {

  private px = inject(PixelService);

  // Professional certifications
  awards = awards;

  // Student club involvement
  leadership = leadership;

  // Number of certifications
  certificationCount = awards.length;

  // Minecraft Alex avatar
  avatar = this.px.head('self');

  // Player avatar for the leadership card
  members = [this.avatar];

}
