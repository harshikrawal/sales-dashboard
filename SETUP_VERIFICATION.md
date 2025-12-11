# Setup Verification Checklist

Use this checklist to verify the assessment environment is set up correctly before giving it to the candidate.

## Pre-Assessment Checklist

- [ ] All dependencies installed (`npm install` completed successfully)
- [ ] Mock API server starts without errors (`npm run mock-api`)
- [ ] React app starts without errors (`npm run dev`)
- [ ] Application loads in browser at `http://localhost:3000`
- [ ] Mock API responds at `http://localhost:3001`
- [ ] Data displays in the dashboard
- [ ] Filters are visible and functional (even if buggy)
- [ ] No console errors on initial load
- [ ] All three tabs (Sales, Users, Analytics) are accessible

## Files to Verify

- [ ] `package.json` - All dependencies listed
- [ ] `mock-api/server.js` - API server file exists
- [ ] `src/` - All component files present
- [ ] `README.md` - Instructions for candidate
- [ ] `INSTRUCTIONS.md` - Task instructions

## Testing the Application

1. **Start the application:**

   ```bash
   npm start
   ```

2. **Verify API endpoints:**

   - Open `http://localhost:3001/api/sales` - Should return JSON data
   - Open `http://localhost:3001/api/users` - Should return JSON data
   - Open `http://localhost:3001/api/revenue` - Should return JSON data

3. **Test the dashboard:**
   - Sales table should display data
   - Filters should be visible
   - Tabs should switch between views
   - Statistics panel should show data

## Known Initial Issues (These are the bugs to be found)

The application should work but will have:

- Some filters not working correctly
- Performance issues with large datasets
- Potential memory leaks
- Some calculations might be incorrect

These are intentional and part of the assessment.

## If Something Doesn't Work

1. Check Node.js version (should be v16+)
2. Delete `node_modules` and reinstall
3. Check if ports 3000 and 3001 are available
4. Verify all files are present
5. Check console for specific errors

## Ready for Assessment

Once all items are checked, the environment is ready for the candidate.
