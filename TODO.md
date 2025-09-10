# TODO: Fix send-verify-otp endpoint errors

- [x] Fix import in Server/routes/authRoutes.js: Add sendVerifyOtp to the import from authController.js
- [x] Fix sendVerifyOtp function in Server/controller/authController.js:
  - [x] Change mailOptions.to to user.email
  - [x] Change response.json to res.json
  - [x] Fix error message in catch block
- [x] Fix verifyEmail function in Server/controller/authController.js:
  - [x] Add user fetch: const user = await userModels.findById(userId);
  - [x] Add user existence check: if (!user) return res.json({success: false, message: "User not found"});
- [ ] Test the send-verify-otp endpoint after fixes
