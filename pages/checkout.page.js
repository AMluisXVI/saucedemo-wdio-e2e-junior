import { $ } from '@wdio/globals';

/**
 * Page object del checkout. Agrupa las tres pantallas de la compra:
 * 1. /checkout-step-one.html  formulario con nombre, apellido y código postal
 * 2. /checkout-step-two.html  resumen del pedido
 * 3. /checkout-complete.html  mensaje final
 */
class CheckoutPage {
    /** Rutas de las tres pantallas del checkout. */
    paths = {
        information: '/checkout-step-one.html',
        overview: '/checkout-step-two.html',
        complete: '/checkout-complete.html',
    };

    // Paso 1: formulario.
    get firstName() { return $('[data-test="firstName"]'); }
    get lastName() { return $('[data-test="lastName"]'); }
    get postalCode() { return $('[data-test="postalCode"]'); }
    get continueButton() { return $('[data-test="continue"]'); }
    /** Mensaje de error del formulario, p. ej. "Error: First Name is required". */
    get error() { return $('[data-test="error"]'); }

    // Paso 2: resumen del pedido.
    get itemName() { return $('[data-test="inventory-item-name"]'); }
    /** Total sin impuestos, p. ej. "Item total: $29.99". */
    get subtotal() { return $('[data-test="subtotal-label"]'); }
    get finishButton() { return $('[data-test="finish"]'); }

    /** Título de la página final: "Thank you for your order!". */
    get completeHeader() { return $('[data-test="complete-header"]'); }

    /**
     * Llena el formulario y pulsa Continue.
     * Un valor vacío deja el campo sin tocar (para probar los mensajes de error).
     * @param {string} firstName nombre
     * @param {string} lastName apellido
     * @param {string} postalCode código postal
     * @returns {Promise<void>}
     */
    async fillInformation(firstName, lastName, postalCode) {
        if (firstName) await this.firstName.setValue(firstName);
        if (lastName) await this.lastName.setValue(lastName);
        if (postalCode) await this.postalCode.setValue(postalCode);
        await this.continueButton.click();
    }

    /**
     * Termina la compra (botón Finish del resumen).
     * @returns {Promise<void>}
     */
    async finish() {
        await this.finishButton.click();
    }
}

export default new CheckoutPage();
