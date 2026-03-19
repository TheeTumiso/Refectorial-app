// 
//  PLAYWRIGHT TEST SUITE - FACTORIAL APPLICATION
//
//
//  Application Under Test:
// http://qainterview.pythonanywhere.com/
//
//  Purpose:
// This test suite automates validation of the factorial
// calculator functionality using Playwright.
//
//  Tools Used:
// - Playwright Test Runner
// - JavaScript (Node.js)
//
//  What is Covered:
//  Valid inputs (1, 2, 19, 5 with spaces)
//  Invalid inputs (negative numbers, alphabets, symbols)
//  Edge cases (large numbers, decimals, empty input)
//
//  Key Test Scenarios:
// - TC_01: Factorial of 1 → 1
// - TC_02: Factorial of 2 → 2
// - TC_03: Negative input (-1) → Validation error
// - TC_04: Factorial of 19 → 121645100408832000
// - TC_05: Large number (600) → App handles gracefully
// - TC_06: Empty input → Validation error
// - TC_07: Alphabet input (ab) → Validation error
// - TC_08: Input with spaces (" 5 ") → 120
// - TC_09: Only space → Validation error
// - TC_10: Special characters (@#) → Validation error
// - TC_11: Mixed input (4@) → Validation error
// - TC_12: Decimal (4.9) → Validation error
// - TC_13: Decimal (0.9) → Validation error
// - TC_14: Incomplete decimal (0.) → Validation error
//
//  How to Run Tests:
// 1. Install dependencies:
//      npm install
//
// 2. Install browsers:
//      npx playwright install
//
// 3. Run all tests:
//      npx playwright test
//
// 4. Run in headed mode:
//      npx playwright test --headed
//
// 5. View report:
//      npx playwright show-report
//
//  Notes:
// - Factorial is only defined for non-negative integers.
// - Input validation is critical for application reliability.
// - Large number handling may depend on system limitations.
//
//  Author:
// (Tumiso)
//
// =====================================================