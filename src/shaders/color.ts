import { ColorValue, ColorValues } from '../types/types';

class Color {
	private _red = 0;

	private _green = 0;

	private _blue = 0;

	private _alpha = 0;

	private _colorValue: ColorValues;

	constructor(r = 0, g = 0, b = 0, a = 0) {
	  this._red = r;
	  this._green = g;
	  this._blue = b;
	  this._alpha = a;
	  this._colorValue = `rgba(${this.red},${this.green},${this.blue},${this.alpha})`;
	}

	public get red(): number {
	  return this._red;
	}

	public set red(red: number) {
	  this._red = red;
	}

	public get green(): number {
	  return this._green;
	}

	public set green(green: number) {
	  this._green = green;
	}

	public get blue(): number {
	  return this._blue;
	}

	public set blue(blue: number) {
	  this._blue = blue;
	}

	public get alpha(): number {
	  return this._alpha;
	}

	public set alpha(alpha: number) {
	  this._red = alpha;
	}

	public get rgba(): ColorValues {
	  return this._colorValue;
	}

	private set rgba(rgba: ColorValues) {
	  this._colorValue = rgba;
	}

	private setRGBA(r: number, g: number, b: number, a: number): void {
	  this._colorValue = `rgba(${r},${g},${b},${a})`;
	}

	static colorValues(r: number, g: number, b: number, a: number): ColorValues {
	  return {
	    r, g, b, a,
	  };
	}
}

export default Color;
