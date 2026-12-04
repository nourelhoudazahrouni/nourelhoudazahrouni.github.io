
import { Injectable } from '@angular/core';

import { ChunkName, buildTextures } from './textures';

import {
  ALEX,
  SpriteName,
  randomLook,
  renderHead,
  renderPlayer,
  renderSprite
} from './sprites';

@Injectable({ providedIn: 'root' })
export class PixelService {

  // Generate Minecraft textures
  readonly tex = buildTextures();

  // Alex player character
  readonly player = renderPlayer(ALEX);

  // Sprite cache
  private urls = new Map<string, string>();

  constructor() {

    const root = document.documentElement.style;

    const css = (
      name: string,
      canvas: HTMLCanvasElement
    ) => root.setProperty(
      `--tex-${name}`,
      `url(${canvas.toDataURL()})`
    );

    for (const [name, canvas] of Object.entries(this.tex.chunks)) {
      css(name, canvas);
    }

    css('planks', this.tex.planks);
    css('button', this.tex.button);
    css('rail', this.tex.rail);
    css('dirt-block', this.tex.dirts[0]);

  }

  // Get Minecraft chunk texture
  chunk(name: ChunkName): HTMLCanvasElement {

    return this.tex.chunks[name];

  }

  // Generate and cache Minecraft sprites
  sprite(name: SpriteName, tint?: string): string {

    return this.cached(
      `${name}|${tint ?? ''}`,
      () => (
        name === 'grass'
          ? this.tex.grassSide
          : renderSprite(name, tint)
      )
    );

  }

  // Alex avatar and other Minecraft characters
  head(who: 'self' | number): string {

    return this.cached(
      `head|${who}`,
      () => renderHead(
        who === 'self' ? ALEX : randomLook(who)
      )
    );

  }

  // Cache generated images
  private cached(
    key: string,
    make: () => HTMLCanvasElement
  ): string {

    let url = this.urls.get(key);

    if (!url) {

      url = make().toDataURL();

      this.urls.set(key, url);

    }

    return url;

  }

}
