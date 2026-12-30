export function checkNoOverflow(): void {
  cy.window().then((win) => {
    expect(win.document.documentElement.scrollWidth).to.be.at.most(win.innerWidth);
  });
}
