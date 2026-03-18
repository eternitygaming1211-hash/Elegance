# Email Verification Implementation TODO

## Status: In Progress

### [x] Step 1: Update firebase.js ✅
- Added imports: signIn/signOut/sendEmailVerification/onAuthStateChanged
- Exported functions: registerUser, signInUser, sendVerificationEmail, onAuthChange, logoutUser ✅

### [x] Step 2: Update register.html ✅
- Imports registerUser, sendVerificationEmail from firebase.js
- Sends verification email after register
- Shows verification info UI, stores pendingEmail
- No auto-login/redirect, removed demo fallback ✅

### [ ] Step 3: Update login.html
- Import signInUser
- After signIn: check user.emailVerified
- If not verified: sendVerificationEmail, prompt to check email
- If verified: localStorage loggedIn=true, redirect

### [ ] Step 4: Update index.html
- Import auth, onAuthChange
- On load: protect pages - if !user || !user.emailVerified → redirect login.html
- Update logout: signOut(auth)

### [x] Step 0: Create this TODO.md ✅

### [ ] Step 5: Testing
- Register new user → check Firebase console email sent
- Login unverified → blocked, resend prompt
- Verify email → login success → index access
- Logout → signOut → redirect

### [ ] Step 6: Cleanup
- Remove demo fallbacks
- Style verification UI elements
- attempt_completion

