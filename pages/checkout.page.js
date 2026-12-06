// Page object del checkout: formulario, resumen y mensaje final.
class CheckoutPage {
    // Campos del formulario y botón Continue.
    get firstName() { return $('#first-name'); }
    get lastName() { return $('#last-name'); }
    get postalCode() { return $('#postal-code'); }
    get continueButton() { return $('#continue'); }
    // Botón Finish (en la página de resumen).
    get finishButton() { return $('#finish'); }
    // Mensaje final: "Thank you for your order!".
    get completeHeader() { return $('.complete-header'); }

    // Llena el formulario y pulsa Continue.
    async fillInformation(firstName, lastName, postalCode) {
        await this.firstName.setValue(firstName);
        await this.lastName.setValue(lastName);
        await this.postalCode.setValue(postalCode);
        await this.continueButton.click();
    }

    // Termina la compra.
    async finish() {
        await this.finishButton.click();
    }
}

export default new CheckoutPage();
