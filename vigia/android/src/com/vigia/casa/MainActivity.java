package com.vigia.casa;

import android.Manifest;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

/** Muestra la página de Vigía y le presta los sensores que un navegador no puede leer. */
public class MainActivity extends Activity {
  static final String HOST = "vigia.local", INICIO = "https://" + HOST + "/";
  WebView web;
  Sensores sensores;
  TextToSpeech voz;
  volatile boolean vozLista;
  static long ultimaCaida = -60_000;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    sensores = new Sensores(this);
    NotificationChannel c = new NotificationChannel("avisos", "Avisos de Vigía", NotificationManager.IMPORTANCE_HIGH);
    c.setSound(null, null); // la página ya toca el pitido y dice el mensaje
    NotificationChannel t = new NotificationChannel("info", "Estado de Vigía", NotificationManager.IMPORTANCE_LOW);
    getSystemService(NotificationManager.class).createNotificationChannels(Arrays.asList(c, t));
    voz = new TextToSpeech(this, s -> {
      if (s != TextToSpeech.SUCCESS || voz == null) return;
      if (voz.setLanguage(new Locale("es", "MX")) < 0) voz.setLanguage(new Locale("es"));
      vozLista = true;
    });

    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        if (!HOST.equals(r.getUrl().getHost())) return null;
        String p = r.getUrl().getPath();
        if (p == null || p.isEmpty() || p.equals("/")) try {
          return new WebResourceResponse("text/html", "utf-8", getAssets().open("index.html"));
        } catch (IOException e) { /* cae al 404 */ }
        return new WebResourceResponse("text/plain", "utf-8", 404, "No existe", null, new ByteArrayInputStream(new byte[0]));
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (HOST.equals(r.getUrl().getHost())) return false;
        if ("https".equals(r.getUrl().getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (RuntimeException e) { /* sin navegador */ }
        return true; // nada de fuera se carga aquí dentro, junto al puente
      }
      /** Si Android cierra el motor web (falla o falta memoria), avisa en vez de cerrarse en silencio. */
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        boolean vigilaba = sensores.activo, reciente = SystemClock.elapsedRealtime() - ultimaCaida < 60_000;
        ultimaCaida = SystemClock.elapsedRealtime();
        sensores.parar();
        if (vigilaba) notificar("La vigilancia se detuvo por un fallo. Abre Vigía y vuelve a empezar.", true);
        if (reciente) finish(); else recreate();
        return true;
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public void onPermissionRequest(PermissionRequest q) {
        if (!HOST.equals(q.getOrigin().getHost())) { q.deny(); return; }
        List<String> ok = new ArrayList<>();
        for (String x : q.getResources()) {
          if (x.equals(PermissionRequest.RESOURCE_AUDIO_CAPTURE) && tiene(Manifest.permission.RECORD_AUDIO)) ok.add(x);
          if (x.equals(PermissionRequest.RESOURCE_VIDEO_CAPTURE) && tiene(Manifest.permission.CAMERA)) ok.add(x);
        }
        if (ok.size() == q.getResources().length) q.grant(ok.toArray(new String[0])); else q.deny();
      }
    });
    web.addJavascriptInterface(new Puente(), "VigiaNativo");

    FrameLayout raiz = new FrameLayout(this);
    raiz.setBackgroundColor(getColor(R.color.mar));
    raiz.addView(web);
    raiz.setOnApplyWindowInsetsListener((v, in) -> { // no quedar debajo de la barra de estado, la cámara o el teclado
      if (Build.VERSION.SDK_INT >= 30) {
        android.graphics.Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
        v.setPadding(i.left, i.top, i.right, i.bottom);
      } else v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
      return in;
    });
    setContentView(raiz);
    web.loadUrl(INICIO);
  }

  boolean tiene(String p) { return checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }

  static List<String> permisosPara(String csv, int sdk) {
    List<String> k = Arrays.asList(csv.split(",")), p = new ArrayList<>();
    if (k.contains("sonar") || k.contains("sonido")) p.add(Manifest.permission.RECORD_AUDIO);
    if (k.contains("camara")) p.add(Manifest.permission.CAMERA);
    if (k.contains("redes") || (k.contains("ble") && sdk < 31)) { p.add(Manifest.permission.ACCESS_COARSE_LOCATION); p.add(Manifest.permission.ACCESS_FINE_LOCATION); }
    if (k.contains("ble") && sdk >= 31) p.add(Manifest.permission.BLUETOOTH_SCAN);
    if (sdk >= 33) p.add(Manifest.permission.POST_NOTIFICATIONS);
    return p;
  }

  void permisosListos() { web.evaluateJavascript("window.__permisos&&window.__permisos()", null); }

  @Override public void onRequestPermissionsResult(int n, String[] p, int[] r) { permisosListos(); }

  void notificar(String texto, boolean fuerte) {
    PendingIntent abrir = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    Notification n = new Notification.Builder(this, fuerte ? "avisos" : "info").setSmallIcon(R.drawable.aviso).setColor(getColor(R.color.mar))
        .setContentTitle("Vigía").setContentText(texto).setStyle(new Notification.BigTextStyle().bigText(texto)).setContentIntent(abrir).setAutoCancel(true).build();
    try { getSystemService(NotificationManager.class).notify(fuerte ? 1 : 2, n); } catch (SecurityException e) { /* sin permiso de avisos */ }
  }

  @Override protected void onStop() {
    super.onStop();
    if (sensores.activo && !isChangingConfigurations()) notificar("La vigilancia está en pausa. Abre Vigía para seguir.", true);
  }

  @Override protected void onDestroy() {
    sensores.parar();
    if (voz != null) voz.shutdown();
    voz = null;
    web.destroy();
    super.onDestroy();
  }

  /** Lo que la página puede pedirle al celular. */
  class Puente {
    @JavascriptInterface public String info() { return sensores.info(); }
    @JavascriptInterface public void pedir(String csv) {
      List<String> f = permisosPara(csv, Build.VERSION.SDK_INT);
      f.removeIf(MainActivity.this::tiene);
      runOnUiThread(() -> { if (f.isEmpty()) permisosListos(); else requestPermissions(f.toArray(new String[0]), 7); });
    }
    @JavascriptInterface public String empezar(String csv) { return sensores.empezar(csv); }
    @JavascriptInterface public void parar() { sensores.parar(); }
    @JavascriptInterface public String leer() { return sensores.leer(); }
    @JavascriptInterface public void decir(String t) { TextToSpeech v = voz; if (v != null && vozLista) v.speak(t, TextToSpeech.QUEUE_ADD, null, "v"); }
    @JavascriptInterface public void avisar(String t, boolean fuerte) { notificar(t, fuerte); }
    @JavascriptInterface public void ajustes() {
      runOnUiThread(() -> startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getPackageName(), null))));
    }
    @JavascriptInterface public void compartir(String t) {
      runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Invitar un celular")));
    }
    @JavascriptInterface public void pantalla(boolean encendida) {
      runOnUiThread(() -> { if (encendida) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); });
    }
    @JavascriptInterface public void oscuro(boolean si) {
      runOnUiThread(() -> { WindowManager.LayoutParams l = getWindow().getAttributes(); l.screenBrightness = si ? 0.01f : WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE; getWindow().setAttributes(l); });
    }
  }
}
