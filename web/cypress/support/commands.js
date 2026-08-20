Cypress.Commands.add('login', () => {
  cy.visit('http://localhost:3000');

  cy.get('#email')
    .should('be.visible')
    .type('4dm@gmail.com');

  cy.get('#password')
    .should('be.visible')
    .type('4DM');

  cy.contains('button', 'Entrar')
    .should('be.visible')
    .click();

  cy.wait(3000);
});
