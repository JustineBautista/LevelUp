package com.takoyaki.levelup;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Object() {
            // Keeps the screen on only while a timer runs.
            @android.webkit.JavascriptInterface
            public void keepOn(boolean on) { runOnUiThread(() -> web.setKeepScreenOn(on)); }
        }, "Android");
        web.setWebChromeClient(new WebChromeClient()); // enables confirm() and alert()
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
    }

    // Back button returns to Home first, then leaves the app.
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("goBack()", handled -> {
            if (!"true".equals(handled)) finish();
        });
    }
}
