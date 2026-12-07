import type { SettingsInterface } from '../types/types';

class Settings implements SettingsInterface {
    graphicsShadows= true;

    graphicsShadowsCatcher = true;

    graphicsShading = true;

    graphicsFog = true;

    graphicsFps = 60;

    graphicsMusic = true;

    graphicsLensFlare = true;

    graphicsSlowMo = false;

		gamePaused = false;

		get shadows(): boolean {
		  return this.graphicsShadows;
		}

		set shadows(shadows: boolean) {
		  this.graphicsShadows = shadows;
		}

		get shadowCatcher(): boolean {
		  return this.graphicsShadowsCatcher;
		}

		set shadowCatcher(shadowCatcher: boolean) {
		  this.graphicsShadowsCatcher = shadowCatcher;
		}

		get shading(): boolean {
		  return this.graphicsShading;
		}

		set shading(graphicsShading: boolean) {
		  this.graphicsShading = graphicsShading;
		}

		get fog(): boolean {
		  return this.graphicsFog;
		}

		set fog(graphicsFog: boolean) {
		  this.graphicsFog = graphicsFog;
		}

		get fps(): number {
		  return this.graphicsFps;
		}

		set fps(graphicsFps: number) {
		  this.graphicsFps = graphicsFps;
		}

		get music(): boolean {
		  return this.graphicsMusic;
		}

		set music(graphicsMusic: boolean) {
		  this.graphicsMusic = graphicsMusic;
		}

		get lensFlare(): boolean {
		  return this.graphicsLensFlare;
		}

		set lensFlare(graphicsLensFlare: boolean) {
		  this.graphicsLensFlare = graphicsLensFlare;
		}

		get slowMo(): boolean {
		  return this.graphicsSlowMo;
		}

		set slowMo(graphicsSlowMo: boolean) {
		  this.graphicsSlowMo = graphicsSlowMo;
		}

		get paused(): boolean {
		  return this.gamePaused;
		}

		set paused(gamePaused: boolean) {
		  this.gamePaused = gamePaused;
		}
}

export default Settings;
