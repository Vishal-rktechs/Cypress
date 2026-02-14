/// <reference types="cypress" />
// import Login from "../PageObjects/Login";

// const ln = new Login();

// Cypress.Commands.add("enterCredentials", (user, password, message) => {
//   // Visit the login page
//   ln.Visit();
//   ln.title().should("have.text", "Login");
//   cy.wait(500); // Wait for page load animations
//   cy.matchImageSnapshot("login-page-loaded"); // Snapshot after page load

//   if (user === "" && password === "" && message) {
//     // Case: Both fields empty
//     ln.buttonClick();
//     ln.usernameFieldError().should("have.text", message);
//     ln.passwordFieldError().should("have.text", message);
//     cy.wait(500); // Wait for error messages to render
//     cy.matchImageSnapshot("both-fields-empty-error"); // Snapshot after clicking with both fields empty
//   } else if ((user === "" || password === "") && message) {
//     // Case: One field empty
//     const selector =
//       user !== "" ? ln.usernameSelector() : ln.passwordSelector();
//     const data = user !== "" ? user : password;
//     selector.type(data);
//     ln.buttonClick();
//     if (user === "") {
//       ln.usernameFieldError().should("have.text", message);
//     } else {
//       ln.passwordFieldError().should("have.text", message);
//     }
//   } else if (user !== "" && password !== "" && message) {
//     // Case: Both fields filled
//     ln.usernameSelector().type(user);
//     ln.passwordSelector().type(password);
//     ln.buttonClick();
//     cy.wait(500); // Wait for login attempt UI changes
//     cy.url().then((url) => {
//       if (url.includes("dashboard")) {
//         ln.pageTitle().should("be.visible").and("have.text", message);
//         cy.wait(1000); // Wait for dashboard render
//         cy.matchImageSnapshot("dashboard-success"); // Snapshot for successful login
//       } else {
//         ln.errorSelector().should("be.visible").and("have.text", message);
//         cy.wait(1000); // Wait for error message
//         cy.matchImageSnapshot("login-error"); // Snapshot for login failure
//       }
//     });
//   }
// });

import Login from "../PageObjects/AMJLogin";

const ln = new Login();

Cypress.Commands.add(
  "AMJLogin",
  (email, message, password, errmessage2, expected) => {
    ln.Visit();
    if (email) {
      ln.EmailFieldSelecter(email);
    }

    ln.NextButtonSelector();

    if (message) {
      ln.EmailMessageSelector(message);
    }

    if (password) {
      ln.PasswordFieldSelector(password);
    }
    ln.LoginButtonSelector();
    if (errmessage2) {
      ln.PasswordMessageSelector(errmessage2);
    }

    if (expected) {
      ln.AfterLoginMessageSeelector(expected);
    }
  }
);
