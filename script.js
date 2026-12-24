// Tell iPhone and computer visitors that the app is for Android
if (!/Android/i.test(navigator.userAgent)) {
  document.getElementById('note').textContent =
    'This app is for Android only. Open this page on an Android phone to install it.';
}
