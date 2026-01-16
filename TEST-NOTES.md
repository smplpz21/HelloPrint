Additional Tests
Duplicate Product Test

I chose this test because duplicating a product is a common user action when ordering similar items. It is important to ensure that the duplicated item keeps the same configuration, appears as a new cart entry, updates the cart count, and recalculates the total price correctly. If this feature breaks, users may place incorrect orders or be charged the wrong amount.

Edit Product Test

I chose this test to validate that users can modify products already added to the cart. This is important because users often change their minds before checkout. The test ensures that updated selections are saved correctly and that prices are recalculated properly. If this fails, users may unknowingly purchase the wrong configuration.

CI/CD Prioritization Strategy

In a real CI/CD pipeline, these tests would be prioritized based on business risk.

The main checkout flow and basic duplicate validation would run on every pull request as blocking tests or I can add it as smoke test, since they protect the core revenue path.

The edit product and full duplicate validation tests would run as part of the regression suite on merges to main or nightly builds.

Edge cases and extended scenarios would be scheduled or run on demand.

This approach keeps feedback fast for developers while still ensuring strong coverage of critical business functionality.
