---
title: Common issues
---

# Common issues

This page covers initial checks for common REED V1 problems. It will be expanded as issues are confirmed through testing and support reports.

## REED does not install

- Confirm that the APK download completed.
- Check that your device has enough free storage.
- Confirm that the build supports your Android version.
- If Android reports a package conflict, check whether another build with a different signing key is already installed. Do not uninstall an existing app before considering whether its locally stored scripts need to be preserved.

## Floating teleprompter does not appear

Check whether REED has permission to display over other apps. Android device manufacturers may place this permission in different settings locations. Reopen the floating mode after enabling the permission.

## Camera does not work

Check that camera permission is enabled for REED in Android Settings. If the issue continues, close other apps that may be using the camera and reopen REED.

For support, record the device model, Android version, REED version, steps that caused the issue, and any exact error message.