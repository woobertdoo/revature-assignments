**Prompt:** 
You are a senior Java reviewer. List the code smells in this function, ranked by impact. Do not change the code

**Response:** 
Within `createCustomer()`:

1. No input validation — `name`, `email`, and `phone` are accepted unchecked. Invalid or blank values can be persisted.

2. Database operation not checked for success — `insertCustomer(cust)` has no result or exception handling, yet the code always prints "Customer created."

3. Coupled responsibilities — The method combines UI prompts, input handling, object construction, persistence, and output. This impairs testing and reuse.

4. Scanner lifecycle risk — `Scanner(System.in)` is stored as a field but never closed. Closing it locally could also close standard input.

5. Hard-coded text and values — User messages and wizard behavior are embedded directly, reducing maintainability and localization support.

6. Weak separation of presentation and domain logic — `BankingOperations` mixes console interaction with customer creation, making the persistence flow harder to unit test.

7. Primitive object construction can be clearer — `Customer` is created directly from strings with no validation or value-object types for email/phone.