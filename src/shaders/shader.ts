import Color from './color';
import Main from '../main';
import Render from '../rendering/render';
import Light from '../rendering/light';

class Shader {
  public albedo: Color = new Color(187, 187, 187, 0);

	public specular: Color = new Color(187, 187, 187, 0);

	public glossiness: number

	private specularGradient: CanvasGradient = Render.canvas.getContext('2d').createRadialGradient()

	private _render: Render = Main.render;

	private _lights: Light[];

	private _isLit =false

	constructor()

	constructor(albedo?: Color, specular?: Color, glossiness?: number)

	constructor(arg1?: unknown, arg2?: unknown, arg3?: unknown) {
	  this.albedo = arg1 as Color;
	  this.specular = arg2 as Color;
	  this.glossiness = arg3 as number;
	}

	public get isLit(): boolean {
	  return this._isLit;
	}

	private set isLit(isLit: boolean) {
	  this._isLit = isLit;
	}

	public get render(): Render {
	  return this._render;
	}

	private set render(render: Render) {
	  this._render = render;
	}

  // draw(): void { }
}

export default Shader;
