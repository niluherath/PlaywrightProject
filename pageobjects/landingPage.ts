import { BaseClass } from "./BaseClass";
import { HeaderTabs } from "./enums/HeaderTabs";

export class LandingPage extends BaseClass {
  async clickHeaderMenu(headerTab: HeaderTabs) {
    switch (headerTab) {
    case 'Demos':
      await this.page.getByRole('button', { name: 'Demos' }).click();
      break;
    case 'Tools':
      await this.page.getByRole('link', { name: 'Tools', exact: true }).click();
      break;
    case 'Tips':
      await this.page.getByRole('button', { name: 'Tips' }).click();
      break;
    case 'Test_Cases':
      await this.page.getByRole('button', { name: 'Test Cases' }).click();
      break;
    case 'API_Testing':
      await this.page.getByRole('button', { name: 'API Testing' }).click();
      break;
    case 'About':
      await this.page.getByRole('button', { name: 'About' }).click();
      break;
    default:
      throw new Error(`Cannot find the Tab`);
  }


  }
}
