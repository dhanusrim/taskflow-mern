# Code0 Usage Documentation

## Activity 1 – Backend Code Review

- **Task:** Asked Code0 to review the TaskFlow MERN backend CRUD implementation and identify bugs, validation problems, and error-handling improvements.
- **Code0 Assistance:** Identified issues involving unsafe update fields, title validation, MongoDB ID validation, inconsistent error handling, and exposure of internal error messages.
- **Independent Verification:** Reviewed the controller code and compared the findings with the existing Express routes and Mongoose model.
- **Outcome:** Identified important backend improvements and prepared a safer implementation.

## Activity 2 – Independent Code Review

- **Task:** Asked Code0 to review the updated `taskController.js` without changing any files.
- **Code0 Assistance:** Confirmed that update fields are allowlisted, title and description types are validated, MongoDB IDs are checked, and validation errors are separated from server errors.
- **Independent Verification:** Inspected the updated controller and compared its implementation against each of Code0's checks.
- **Outcome:** Confirmed that the requested safeguards were implemented. Code0 also suggested optional improvements such as field length limits and stricter unknown-field validation.

## Additional Activities

Further Code0 activities will be documented here after they are performed and independently verified.

## Activity 3 – API Development and Testing

- **Task:** Asked Code0 to review the Express API routes and their connection to the task controller.
- **Code0 Assistance:** Confirmed that GET, POST, PUT, and DELETE routes were correctly configured under `/api/tasks`. It provided PowerShell commands and expected HTTP responses for testing.
- **Independent Verification:** Used PowerShell `Invoke-RestMethod` to test all four endpoints:
  - GET returned the existing tasks successfully.
  - POST created a task named "Review API".
  - PUT updated its status to "Completed".
  - DELETE successfully removed the test task.
- **Outcome:** All four CRUD endpoints worked successfully. API integration was independently verified.

