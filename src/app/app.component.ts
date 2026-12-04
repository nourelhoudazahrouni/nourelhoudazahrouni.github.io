
import { Component, inject, OnInit } from '@angular/core';

import { profile } from './data/portfolio';
import { PixelService } from './pixel/pixel.service';

import { AboutComponent } from './sections/about.component';
import { AdvancementsComponent } from './sections/advancements.component';
import { BuildsComponent } from './sections/builds.component';
import { InventoryComponent } from './sections/inventory.component';
import { MultiplayerComponent } from './sections/multiplayer.component';
import { QuestsComponent } from './sections/quests.component';

import { HudComponent } from './ui/hud.component';
import { MusicService } from './ui/music.service';

import { LayerComponent } from './world/layer.component';
import { WorldComponent } from './world/world.component';

@Component({
  selector: 'app-root',

  imports: [
    WorldComponent,
    LayerComponent,
    AboutComponent,
    QuestsComponent,
    BuildsComponent,
    AdvancementsComponent,
    InventoryComponent,
    MultiplayerComponent,
    HudComponent,
  ],

  templateUrl: './app.component.html',

  styleUrl: './app.component.css',
})

export class AppComponent implements OnInit {

  // Generate Minecraft textures
  private px = inject(PixelService);

  // Background music
  music = inject(MusicService);

  // Personal information
  profile = profile;

  year = new Date().getFullYear();

  // Initialize music
  ngOnInit(): void {

    this.music.init();

  }

  // Enable or disable music
  toggleMusic(): void {

    this.music.toggle();

  }

  // Return to the surface
  respawn(): void {

    window.scrollTo({ top: 0 });

  }

}
