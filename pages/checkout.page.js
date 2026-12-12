import { $ } from '@wdio/globals';

// Page object del checkout: formulario (paso 1), resumen (paso 2) y mensaje final.
class CheckoutPage {
    // Paso 1: formulario.
    get firstName() { return $('[data-test="firstName"]'); }
    get lastName() { return $('[data-test="lastName"]'); }
    get postalCode() { return $('[data-test="postalCode"]'); }
    get continueButton() { return $('[data-test="continue"]'); }
    // Mensaje de error del formulario ("Error: First Name is required").
    get error() { return $('[data-test="error"]'); }

    // Paso 2: resumen del pedido.
    get itemName() { return $('[data-test="inventory-item-name"]'); }
    get subtotal() { return $('[data-test="subtotal-label"]'); }
    get finishButton() { return $('[data-test="finish"]'); }

    // Página final: "Thank you for your order!".
    get completeHeader() { return $('[data-test="complete-header"]'); }

    // Llena el formulario y pulsa Continue. Un valor vacío deja el campo vacío.
    async fillInformation(firstName, lastName, postalCode) {
        if (firstName) await this.firstName.setValue(firstName);
        if (lastName) await this.lastName.setValue(lastName);
        if (postalCode) await this.postalCode.setValue(postalCode);
        await this.continueButton.click();
    }

    // Termina la compra.
    async finish() {
        await this.finishButton.click();
    }
}

export default new CheckoutPage();
