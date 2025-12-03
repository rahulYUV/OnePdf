## Backend
## Testing
We have included a test script that simulates a full user flow (Start Task -> Upload Files -> Merge -> Download).

### What the test does:
1. Creates 2 dummy PDF files (`test1.pdf`, `test2.pdf`).
2. Calls `POST /api/task/start` to create a merge task.
3. Uploads the dummy PDFs to the task folder.
4. Calls `POST /api/task/process` to merge them.
5. Prints the `Download ID` of the final file.

### Verify Results:

Check the `processed` folder. You should see a new `.pdf` file there containing the merged content.
