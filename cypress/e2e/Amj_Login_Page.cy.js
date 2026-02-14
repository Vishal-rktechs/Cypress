/// <reference types="cypress" />
const data = require("../fixtures/AMJLogin.json");

describe("", () => {
  it("Verify that login page is visible and the UI is correct", () => {
    cy.visit("https://dev.aims-nextgen.com/sign-in");

    cy.get(".inline-block.w-72").should("be.visible");
    cy.get(".block.antialiased.tracking-normal")
      .should("be.visible")
      .and("have.text", "Sign In");
  });

  data.forEach(
    ({ description, email, message, password, errmessage2, expected }) => {
      it(description, () => {
        cy.AMJLogin(email, message, password, errmessage2, expected);
      });
    }
  );
});
