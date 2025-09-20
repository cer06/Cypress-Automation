import selectors from '../fixtures/studenRegistration/page-element.json';
import userInfo from '../fixtures/studenRegistration/userInfo.json';

describe('Registration Form Automation', () => {
  it('Register and validate studen information  ', function () {
    cy.visit('https://demoqa.com/automation-practice-form')
    cy.fillAndSubmitRegistration(selectors, userInfo);
    cy.verifyRegistrationSummary(userInfo);
  })
})