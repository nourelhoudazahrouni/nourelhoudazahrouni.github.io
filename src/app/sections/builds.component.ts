
import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { Project, projects } from '../data/portfolio';

import { PixelService } from '../pixel/pixel.service';
import { RevealDirective } from '../ui/reveal.directive';
import { SpriteComponent } from '../ui/sprite.component';

@Component({
  selector: 'app-builds',

  imports: [
    NgTemplateOutlet,
    RevealDirective,
    SpriteComponent
  ],

  templateUrl: './builds.component.html',

  styleUrl: './builds.component.css',
})

export class BuildsComponent {

  private px = inject(PixelService);

  // Featured projects
  featured = projects.filter((p) => p.featured);

  // Other projects
  others = projects.filter((p) => !p.featured);

  // Minecraft enchantment effect
  mask(p: Project): string {

    return `url(${this.px.sprite(p.icon, p.tint)})`;

  }

}
