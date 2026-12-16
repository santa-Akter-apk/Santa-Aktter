package com.santaakter.multiweb

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.LinearLayout
import android.widget.TextView

abstract class WaSessionActivity(private val profile: String, private val label: String) : Activity() {
    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        // Must be called before any WebView is created in this process.
        WebView.setDataDirectorySuffix(profile)
        super.onCreate(savedInstanceState)
        val layout = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        val header = TextView(this).apply { text = "$label  •  Back"; textSize = 16f; setPadding(18, 16, 18, 16); setOnClickListener { finish() } }
        val web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.databaseEnabled = true
        web.settings.allowFileAccess = false
        web.settings.allowContentAccess = false
        web.settings.javaScriptCanOpenWindowsAutomatically = false
        web.webViewClient = WebViewClient()
        web.webChromeClient = WebChromeClient()
        CookieManager.getInstance().setAcceptCookie(true)
        layout.addView(header, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
        layout.addView(web, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        setContentView(layout)
        web.loadUrl("https://web.whatsapp.com/")
    }
    @Deprecated("Deprecated in Android") override fun onBackPressed() {
        val web = (window.decorView as? ViewGroup)?.let { findWebView(it) }
        if (web?.canGoBack() == true) web.goBack() else super.onBackPressed()
    }
    private fun findWebView(group: ViewGroup): WebView? {
        for (i in 0 until group.childCount) { val v = group.getChildAt(i); if (v is WebView) return v; if (v is ViewGroup) findWebView(v)?.let { return it } }
        return null
    }
}
class Session1Activity : WaSessionActivity("wa_profile_1", "Account 1")
class Session2Activity : WaSessionActivity("wa_profile_2", "Account 2")
class Session3Activity : WaSessionActivity("wa_profile_3", "Account 3")
class Session4Activity : WaSessionActivity("wa_profile_4", "Account 4")
class Session5Activity : WaSessionActivity("wa_profile_5", "Account 5")
