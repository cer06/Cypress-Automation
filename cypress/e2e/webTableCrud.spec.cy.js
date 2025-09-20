import selectors from '../fixtures/webTable/page-element.json';
import userInfo from '../fixtures/webTable/userInfo.json';

describe('Registration Form Automation', () => {
  it('Register and validate studen information  ', function () {
    cy.visit('https://demoqa.com/webtables')

    cy.addEntryWebTable(selectors, userInfo);
    cy.validateUserInTable(selectors, userInfo);
    cy.editDepartmentUserInTable(selectors, userInfo);
    cy.validateUpdatedUserInTable(selectors, userInfo);
    cy.deleteUserInTable(selectors, userInfo);
    cy.validateUserInTableDeleted(userInfo);
  })
})

