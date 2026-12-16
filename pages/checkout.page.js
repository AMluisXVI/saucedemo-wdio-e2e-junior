import { $ } from '@wdio/globals';

class CheckoutPage {
    paths = {
        information: '/checkout-step-one.html',
        overview: '/checkout-step-two.html',
        complete: '/checkout-complete.html',
    };

    get firstName() { return $('[data-test="firstName"]'); }
    get lastName() { return $('[data-test="lastName"]'); }
    get postalCode() { return $('[data-test="postalCode"]'); }
    get continueButton() { return $('[data-test="continue"]'); }
    get error() { return $('[data-test="error"]'); }

    get itemName() { return $('[data-test="inventory-item-name"]'); }
    get subtotal() { return $('[data-test="subtotal-label"]'); }
    get finishButton() { return $('[data-test="finish"]'); }

    get completeHeader() { return $('[data-test="complete-header"]'); }

    async fillInformation({ firstName, lastName, postalCode }) {
        if (firstName) await this.firstName.setValue(firstName);
        if (lastName) await this.lastName.setValue(lastName);
        if (postalCode) await this.postalCode.setValue(postalCode);
        await this.continueButton.click();
    }

    async finish() {
        await this.finishButton.click();
    }
}

export default new CheckoutPage();
