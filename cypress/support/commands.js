Cypress.Commands.add('fillAndSubmitRegistration', (selectors, userInfo) => {
    cy.get(selectors.registrationPage.firstName).type(userInfo.firstName);
    cy.get(selectors.registrationPage.lastName).type(userInfo.lastName);
    cy.get(selectors.registrationPage.email).type(userInfo.email);
    cy.get(selectors.registrationPage.genderMale).click();
    cy.get(selectors.registrationPage.mobileNumber).type(userInfo.mobileNumber);
    cy.get(selectors.registrationPage.dob).type('{selectall}').type(`${userInfo.dob}{enter}`);
    cy.get(selectors.registrationPage.subjects).type(`${userInfo.subjects}{enter}`);
    cy.get(selectors.registrationPage.hobbiesMusic).click();
    cy.get(selectors.registrationPage.currentAddress).type(userInfo.currentAddress);
    cy.get(selectors.registrationPage.submitBtn).click();
})

Cypress.Commands.add('verifyRegistrationSummary', (userInfo) => {
  const expectedData = {
    'Student Name': `${userInfo.firstName} ${userInfo.lastName}`,
    'Student Email': userInfo.email,
    'Gender': userInfo.genderMale,
    'Mobile': userInfo.mobileNumber,
    'Date of Birth': userInfo.dob,
    'Subjects': userInfo.subjects,
    'Hobbies': userInfo.hobbiesMusic,
    'Picture': '', 
    'Address': userInfo.currentAddress,
    'State and City': ''
  };

  Object.entries(expectedData).forEach(([label, value]) => {
    cy.contains('td', label)
      .next('td')
      .should('have.text', value);
  });
});


Cypress.Commands.add('addEntryWebTable', (selectors, userInfo) => {
    cy.get(selectors.webTableElements.addBtn).click();
    cy.get(selectors.webTableElements.firstName).type(userInfo.firstName);
    cy.get(selectors.webTableElements.lastName).type(userInfo.lastName);
    cy.get(selectors.webTableElements.email).type(userInfo.email);
    cy.get(selectors.webTableElements.age).type(userInfo.age);
    cy.get(selectors.webTableElements.salary).type(userInfo.salary);
    cy.get(selectors.webTableElements.department).type(userInfo.department);
    cy.get(selectors.webTableElements.submitBtn).click();
})


Cypress.Commands.add('validateUserInTable', (selectors, userInfo) => {
  // wait for the row containing the new user's email
  cy.contains(selectors.webTableElements.tableRow, userInfo.email, { timeout: 10000 })
    .parent() // go to the row container
    .within(() => {
      cy.contains(selectors.webTableElements.tableRow, userInfo.firstName).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.lastName).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.age).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.email).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.salary).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.department).should('exist');
    });
});

Cypress.Commands.add('editDepartmentUserInTable', (selectors,userInfo) => {
  // Locate the row by email (unique identifier)
  cy.contains(selectors.webTableElements.tableRow, userInfo.email, { timeout: 10000 })
    .parent() // go to the row container
    .within(() => {
      cy.get(selectors.webTableElements.editBtn).click();
    });
  cy.get(selectors.webTableElements.department).type('{selectall}').type(userInfo.departmentUpdate);
  cy.get(selectors.webTableElements.submitBtn).click();
});

Cypress.Commands.add('validateUpdatedUserInTable', (selectors, userInfo) => {
  // wait for the row containing the new user's email
  cy.contains(selectors.webTableElements.tableRow, userInfo.email, { timeout: 10000 })
    .parent() // go to the row container
    .within(() => {
      cy.contains(selectors.webTableElements.tableRow, userInfo.firstName).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.lastName).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.age).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.email).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.salary).should('exist');
      cy.contains(selectors.webTableElements.tableRow, userInfo.departmentUpdate).should('exist');
    });
});

Cypress.Commands.add('deleteUserInTable', (selectors, userInfo) => {
  // Locate the row by email (unique identifier)
  cy.contains(selectors.webTableElements.tableRow, userInfo.email, { timeout: 10000 })
    .parent() // go to the row container
    .within(() => {
      cy.get(selectors.webTableElements.deleteBtn).click();
    });
});

Cypress.Commands.add('validateUserInTableDeleted', (userInfo) => {
  // wait for the row containing the new user's email
  cy.contains(userInfo.email).should('not.exist');
  cy.contains(userInfo.firstName).should('not.exist');
  cy.contains(userInfo.lastName).should('not.exist');
});

