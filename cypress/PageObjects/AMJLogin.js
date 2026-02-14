class Login {
    
  Visit() {
    cy.visit("https://dev.aims-nextgen.com/sign-in");
  }
  EmailFieldSelecter(email) {
    return cy.get('[name="loginInput"]').type(email);
  }

  NextButtonSelector() {
    cy.get("button").click();
  }

  EmailMessageSelector(message) {
    cy.get(".ml-3.mr-12").should("be.visible").and("have.text", message);
  }

  PasswordFieldSelector(password) {
    cy.get('[name="password"]').type(password);
  }

  LoginButtonSelector() {
    cy.get(".mt-10.login-button").click();
  }

  PasswordMessageSelector(errmessage2) {
    cy.get(".ml-3.mr-12").should("be.visible").and("have.text", errmessage2);
  }

  AfterLoginMessageSeelector(expected) {
    cy.get(
      ".block.antialiased.tracking-normal.font-sans.text-2xl.font-semibold.leading-snug.manrope-600.text-black"
    ).should("be.visible", "have.text", expected);
  }
}

export default Login;
