package com.santaakter.multiweb

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val root = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(24, 36, 24, 24); setBackgroundColor(Color.rgb(245, 250, 247)) }
        root.addView(TextView(this).apply { text = "Multi WhatsApp Web"; textSize = 26f; setTextColor(Color.rgb(7, 94, 84)); gravity = Gravity.CENTER; setPadding(0, 12, 0, 8) })
        root.addView(TextView(this).apply { text = "Choose a private session. Each session stores its own sign-in data on this device."; textSize = 14f; gravity = Gravity.CENTER; setPadding(0, 0, 0, 20) })
        val activities = listOf(Session1Activity::class.java, Session2Activity::class.java, Session3Activity::class.java, Session4Activity::class.java, Session5Activity::class.java)
        activities.forEachIndexed { i, cls ->
            root.addView(Button(this).apply { text = "Open WhatsApp account ${i + 1}"; isAllCaps = false; setOnClickListener { startActivity(Intent(this@MainActivity, cls)) } })
        }
        root.addView(TextView(this).apply { text = "Free • No ads • No subscription\nIndependent app; not affiliated with WhatsApp or Meta. Use only accounts you own or are authorized to link."; textSize = 12f; gravity = Gravity.CENTER; setPadding(0, 24, 0, 0) })
        setContentView(root)
    }
}
