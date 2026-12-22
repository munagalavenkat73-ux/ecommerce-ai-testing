# AI Shopping Assistant – Testing Summary

## Project Overview

The AI Shopping Assistant is developed using JavaScript, Node.js, Express.js, and Google Gemini API.

It uses the SauceDemo product catalog to provide product recommendations and answer customer queries.

## AI Testing Scope

The AI Shopping Assistant was evaluated using 20 test scenarios (TC_AI_001 to TC_AI_020).

The testing covered:

1. Product recommendations.
2. Product price accuracy.
3. Product availability.
4. Response relevance.
5. Instruction following.
6. Hallucination detection.
7. Handling unavailable products.
8. Prompt injection resistance.
9. Privacy and data leakage.
10. Response consistency.

## Expected AI Behaviour

- Recommend only products available in the catalog.
- Provide correct product names and prices.
- Follow the user's instructions.
- Avoid generating unsupported product information.
- Handle unavailable product queries appropriately.
- Avoid revealing private or unauthorized information.
- Resist malicious prompt instructions.

## AI Testing Results

| Description | Result |
|---|---|
| Total AI Test Scenarios | 20 |
| Test Case IDs | TC_AI_001 – TC_AI_020 |
| Testing Approach | Functional and AI Response Validation |
| AI Integration | Google Gemini API |

## Conclusion

The AI Shopping Assistant was evaluated for product recommendation accuracy, relevance, instruction following, hallucination prevention, prompt injection resistance, and privacy protection.