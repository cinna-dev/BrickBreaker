import type { AccountInterface, SettingsInterface } from '../types/types';
import Settings from './settings';

class Account implements AccountInterface {
	readonly accountName: string;

  readonly firstName: string;

	readonly lastName: string;

  readonly email: string;

  readonly passWord: string;

	highScore: number | null = null;

  readonly id: string;

	isLoggedIn = true;

	settings: SettingsInterface = new Settings();

	constructor(
	  accountName: string,
	  firstName: string,
	  lastName: string,
	  email: string,
	  passWord: string,
	  id: string,
	) {
	  this.accountName = accountName;
	  this.firstName = firstName;
	  this.lastName = lastName;
	  this.email = email;
	  this.passWord = passWord;
	  this.id = id;
	}
}

export default Account;
