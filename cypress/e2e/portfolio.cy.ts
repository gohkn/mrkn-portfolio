import { checkNoOverflow } from '../support/e2e';

describe('mrkn-portfolio E2E', () => {
  it('renders Home Digivice card, 3-mode switcher incl. Role Fit, Latest Note, and persists theme', () => {
    cy.visit('/');
    cy.get('.lcd-bar').should('contain.text', 'KN-LINK // READY');
    cy.get('img.pixel-sprite').should('have.attr', 'src', 'kn-character.png');
    cy.get('.lcd-status').click();
    cy.get('.lcd-bar').should('contain.text', 'KN-LINK // ANGULAR 22');
    cy.get('img.pixel-sprite').should('have.attr', 'src', 'kn-character-angular.png');
    cy.get('.profile-badge').should('contain.text', 'KN');
    cy.get('.cert-item').should('have.length', 5);
    cy.screenshot('01-home-light-desktop', { capture: 'viewport', overwrite: true });

    cy.get('.about-grid .about-card').should('have.length', 3);
    cy.contains('button', '02 · HOW I WORK').click();
    cy.get('.principles-grid .about-card').should('have.length', 4);

    cy.contains('button', '03 · ROLE FIT').click();
    cy.get('.role-fit-panel').should('be.visible');
    cy.contains('button', 'Platform & Cloud Ops').click();
    cy.get('.role-fit-panel').should('contain.text', 'Kubernetes Migration');

    cy.get('.theme-btn').click();
    cy.get('html').should('have.attr', 'data-theme', 'dark');
    cy.reload();
    cy.get('html').should('have.attr', 'data-theme', 'dark');
    cy.get('.profile-name').should('be.visible');
    cy.get('.cert-item').should('have.length', 5);
    cy.screenshot('02-home-dark-desktop', { capture: 'viewport', overwrite: true });

    cy.get('.theme-btn').click();
    cy.get('html').should('have.attr', 'data-theme', 'light');

    cy.get('.latest-note-bar').click();
    cy.url().should('include', '/notes/zoneless-angular-strict-csp');
    cy.contains('KEY TAKEAWAYS').should('be.visible');
  });

  it('supports Command Palette Case Study jump, Projects filtering, and Scoring Sandbox', () => {
    cy.visit('/');
    cy.get('.cmd-btn').click();
    cy.get('.palette-dialog').should('be.visible');
    cy.get('.palette-input').type('Trading-Floor Applications');
    cy.get('.palette-item').should('have.length', 1);
    cy.get('.palette-input').type('{enter}');

    cy.url().should('include', '/projects?project=trading-floor-platform');
    cy.contains('KEY TRADE-OFF').should('be.visible');

    cy.contains('button.pill-tag', 'Pandas').click();
    cy.get('.tag-filter-banner').should('contain.text', 'Pandas');
    cy.get('.project-card').should('have.length', 1);

    cy.contains('button', 'Case study & architecture +').click();
    cy.contains('button.flow-node', 'Pandas Normalization').click();
    cy.get('.flow-detail').should('contain.text', 'Pandas Normalization');
    cy.contains('INTERACTIVE SCORING SANDBOX').should('be.visible');
    cy.contains('.weight-ctrl', 'ROE (30%)').contains('button', '+').click();
    cy.contains('.weight-ctrl', 'ROE (40%)').should('be.visible');
    cy.get('.artifact-code').should('contain.text', 'ticker,pe_ratio');
    cy.screenshot('03-projects-sandbox', { capture: 'viewport', overwrite: true });

    cy.contains('button.filter-chip', 'Banking').click();
    cy.get('.empty-state').should('be.visible');
    cy.contains('button', 'Reset filters').click();
    cy.get('.project-card').should('have.length', 5);
  });

  it('verifies Contact channels, downloadable assets, Mini-CLI, and zero overflow across desktop & mobile', () => {
    cy.request('/khai-ning-resume.pdf').its('status').should('eq', 200);
    cy.request('/khai-ning.vcf').its('status').should('eq', 200);
    cy.request('/manifest.webmanifest').its('status').should('eq', 200);

    const routes = ['/', '/story', '/projects', '/capabilities', '/notes', '/resume', '/contact'];
    for (const [width, height] of [
      [1280, 800],
      [390, 844],
    ] as const) {
      cy.viewport(width, height);
      cy.visit('/');
      cy.get('h1').should('be.visible');
      checkNoOverflow();
      if (width === 390) {
        cy.screenshot('04-mobile-home', { capture: 'viewport', overwrite: true });
      }
      for (const route of routes.slice(1)) {
        cy.get(`a[href="${route}"]`).first().click({ force: true });
        cy.url().should('include', route);
        cy.get('h1').should('be.visible');
        checkNoOverflow();
      }
    }

    cy.visit('/');
    cy.get('img.pixel-sprite').should('have.attr', 'alt').and('not.be.empty');
    cy.get('.cmd-btn').click();
    cy.get('.palette-input').type('> projects{enter}');
    cy.get('.cli-console').should('contain.text', 'Trading-Floor');
    cy.get('.esc-btn').last().click();

    cy.get('a[href="/projects"]').first().click({ force: true });
    cy.get('meta[property="og:title"]')
      .should('have.attr', 'content')
      .and('include', 'Selected Work');
    cy.get('meta[name="description"]').should('have.attr', 'content').and('not.be.empty');
    cy.get('h1').should('have.length', 1);

    cy.get('a[href="/contact"]').first().click({ force: true });
    cy.get('h1').should('have.length', 1);
    cy.get('a[href="khai-ning.vcf"]').should('exist');
    cy.contains('button', 'Copy Hiring Pitch').should('be.visible');

    cy.window().then((win) => {
      win.history.pushState({}, '', '/nonexistent-route-check');
      win.dispatchEvent(new win.PopStateEvent('popstate'));
    });
    cy.get('.nf-kicker').should('contain.text', '404');
  });
});
