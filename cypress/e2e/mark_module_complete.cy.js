describe("Mark Module Complete (Budgetting)", () => {
  beforeEach(() => {
    cy.visit("/budgetting");
    cy.get('[data-cy="module-list"]', { timeout: 10000 }).should("be.visible");
  });

  it("should mark the first section as complete", () => {
    cy.get('[data-cy^="module-card-"]').first().as("card");

    // Assert badge not visible in THIS card (so test will fail before implementation)
    cy.get("@card").find('[data-cy="completed-badge"]').should("not.exist");

    // Click mark complete INSIDE THIS card
    cy.get("@card").find('[data-cy="mark-complete"]').click();

    // Now badge should appear in THIS card
    cy.get("@card").find('[data-cy="completed-badge"]').should("be.visible");
  });
});
