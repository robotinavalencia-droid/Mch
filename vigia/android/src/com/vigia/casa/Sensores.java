package com.vigia.casa;

import android.Manifest;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothManager;
import android.bluetooth.le.BluetoothLeScanner;
import android.bluetooth.le.ScanCallback;
import android.bluetooth.le.ScanSettings;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.location.LocationManager;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.wifi.ScanResult;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.telephony.CellInfo;
import android.telephony.CellInfoGsm;
import android.telephony.CellInfoLte;
import android.telephony.CellInfoNr;
import android.telephony.CellInfoWcdma;
import android.telephony.TelephonyManager;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Lee radio y sensores en un hilo aparte; la página recoge un resumen cada décima de segundo. */
class Sensores implements SensorEventListener {
  static final long BLE_RENOVAR = 20 * 60_000; // Android degrada los escaneos de más de 30 min
  final Context ctx;
  final SensorManager sm;
  final WifiManager wifi;
  volatile boolean activo;
  private HandlerThread hilo;
  private Handler h;
  private BluetoothLeScanner ble;
  private List<String> pedidos = Arrays.asList();

  // Todo lo que sigue se toca con el candado de esta clase
  private double acMedia = -1, ve, presion, iman, lux = -1;
  private int vn, rssi = -127, wn, sn, nc = -1, cel = -200;
  private Map<String, Integer> redes = new HashMap<>();
  private final Map<String, int[]> bleAcum = new HashMap<>();
  private final Map<String, Long> bleVistos = new HashMap<>();

  Sensores(Context c) {
    ctx = c;
    sm = c.getSystemService(SensorManager.class);
    wifi = c.getApplicationContext().getSystemService(WifiManager.class);
  }

  boolean hay(int tipo) { return sm != null && sm.getDefaultSensor(tipo) != null; }
  boolean tiene(String p) { return ctx.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }

  String info() {
    try {
      return new JSONObject().put("presion", hay(Sensor.TYPE_PRESSURE)).put("luz", hay(Sensor.TYPE_LIGHT)).put("iman", hay(Sensor.TYPE_MAGNETIC_FIELD)).toString();
    } catch (JSONException e) { return "{}"; }
  }

  /** Devuelve, por sensor, true o el motivo por el que no pudo empezar. */
  synchronized String empezar(String csv) {
    parar();
    pedidos = Arrays.asList(csv.split(","));
    hilo = new HandlerThread("sensores");
    hilo.start();
    h = new Handler(hilo.getLooper());
    activo = true;
    JSONObject r = new JSONObject();
    try {
      escuchar(r, "vibra", Sensor.TYPE_ACCELEROMETER, 20_000);
      escuchar(r, "presion", Sensor.TYPE_PRESSURE, 100_000);
      escuchar(r, "luz", Sensor.TYPE_LIGHT, 100_000);
      escuchar(r, "iman", Sensor.TYPE_MAGNETIC_FIELD, 100_000);
      if (pedidos.contains("wifi")) r.put("wifi", wifi == null ? "Este celular no tiene wifi" : (Object) true);
      if (pedidos.contains("redes")) {
        if (wifi == null) r.put("redes", "Este celular no tiene wifi");
        else if (!tiene(Manifest.permission.ACCESS_FINE_LOCATION)) r.put("redes", "Falta el permiso de ubicación precisa");
        else {
          IntentFilter f = new IntentFilter(WifiManager.SCAN_RESULTS_AVAILABLE_ACTION);
          if (Build.VERSION.SDK_INT >= 33) ctx.registerReceiver(alEscanear, f, null, h, Context.RECEIVER_NOT_EXPORTED); else ctx.registerReceiver(alEscanear, f, null, h);
          registrado = true;
          r.put("redes", true);
        }
      }
      if (pedidos.contains("ble")) r.put("ble", empezarBle());
    } catch (JSONException e) { /* no ocurre con claves fijas */ }
    h.post(cadaMedioSegundo);
    h.post(cadaCincoSegundos);
    return r.toString();
  }

  private void escuchar(JSONObject r, String k, int tipo, int us) throws JSONException {
    if (!pedidos.contains(k)) return;
    Sensor s = sm == null ? null : sm.getDefaultSensor(tipo);
    r.put(k, s != null && sm.registerListener(this, s, us, h) ? (Object) true : "Este celular no tiene este sensor");
  }

  private Object empezarBle() {
    if (!tiene(Build.VERSION.SDK_INT >= 31 ? Manifest.permission.BLUETOOTH_SCAN : Manifest.permission.ACCESS_FINE_LOCATION)) return "Falta el permiso de dispositivos cercanos";
    BluetoothManager m = ctx.getSystemService(BluetoothManager.class);
    BluetoothAdapter a = m == null ? null : m.getAdapter();
    if (a == null) return "Este celular no tiene Bluetooth";
    if (!a.isEnabled() || a.getBluetoothLeScanner() == null) return "Enciende el Bluetooth y vuelve a empezar";
    ble = a.getBluetoothLeScanner();
    escanearBle();
    h.postDelayed(renovarBle, BLE_RENOVAR);
    return true;
  }

  private void escanearBle() {
    try { ble.startScan(null, new ScanSettings.Builder().setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY).build(), alVerBle); } catch (RuntimeException e) { /* Bluetooth apagado a mitad */ }
  }
  private void pararBle() { try { if (ble != null) ble.stopScan(alVerBle); } catch (RuntimeException e) { /* ya estaba apagado */ } }

  private final Runnable renovarBle = new Runnable() {
    @Override public void run() { pararBle(); escanearBle(); h.postDelayed(this, BLE_RENOVAR); }
  };

  private final ScanCallback alVerBle = new ScanCallback() {
    @Override public void onScanResult(int t, android.bluetooth.le.ScanResult r) { bleVisto(r.getDevice().getAddress(), r.getRssi(), System.currentTimeMillis()); }
  };

  synchronized void bleVisto(String id, int fuerza, long t) {
    if (fuerza >= 0 || fuerza < -110) return; // 127 = sin dato
    int[] a = bleAcum.computeIfAbsent(id, k -> new int[2]);
    a[0] += fuerza;
    a[1]++;
    bleVistos.put(id, t);
  }

  private boolean registrado;
  private final BroadcastReceiver alEscanear = new BroadcastReceiver() {
    @Override public void onReceive(Context c, Intent i) {
      if (!i.getBooleanExtra(WifiManager.EXTRA_RESULTS_UPDATED, false)) return;
      Map<String, Integer> m = new HashMap<>();
      try { for (ScanResult s : wifi.getScanResults()) m.put(s.BSSID, s.level); } catch (SecurityException e) { return; }
      synchronized (Sensores.this) { redes = m; sn++; }
    }
  };

  @SuppressWarnings("deprecation") // sigue siendo la forma de leer la fuerza sin pedir ubicación
  private final Runnable cadaMedioSegundo = new Runnable() {
    @Override public void run() {
      if (wifi != null) {
        int r = wifi.getConnectionInfo() == null ? -127 : wifi.getConnectionInfo().getRssi();
        synchronized (Sensores.this) { rssi = r; wn++; }
      }
      h.postDelayed(this, 500);
    }
  };

  @SuppressWarnings("deprecation") // startScan está limitado, pero no hay sustituto
  private final Runnable cadaCincoSegundos = new Runnable() {
    @Override public void run() {
      if (registrado) wifi.startScan();
      if (tiene(Manifest.permission.ACCESS_FINE_LOCATION)) antenas();
      h.postDelayed(this, 5000);
    }
  };

  private void antenas() {
    TelephonyManager t = ctx.getSystemService(TelephonyManager.class);
    int n = -1, mejor = -200;
    try {
      List<CellInfo> l = t == null ? null : t.getAllCellInfo();
      if (l != null) {
        n = l.size();
        for (CellInfo c : l) {
          int d = c instanceof CellInfoLte ? ((CellInfoLte) c).getCellSignalStrength().getDbm()
              : c instanceof CellInfoNr ? ((CellInfoNr) c).getCellSignalStrength().getDbm()
              : c instanceof CellInfoWcdma ? ((CellInfoWcdma) c).getCellSignalStrength().getDbm()
              : c instanceof CellInfoGsm ? ((CellInfoGsm) c).getCellSignalStrength().getDbm() : -200;
          if (d < 0 && d > mejor) mejor = d;
        }
      }
    } catch (RuntimeException e) { /* sin SIM o sin permiso */ }
    synchronized (this) { nc = n; cel = mejor; }
  }

  @Override public synchronized void onSensorChanged(SensorEvent e) { dato(e.sensor.getType(), e.values); }
  @Override public void onAccuracyChanged(Sensor s, int a) {}

  synchronized void dato(int tipo, float[] v) {
    if (tipo == Sensor.TYPE_ACCELEROMETER) {
      double m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
      acMedia = acMedia < 0 ? m : acMedia + .1 * (m - acMedia);
      ve += (m - acMedia) * (m - acMedia);
      vn++;
    } else if (tipo == Sensor.TYPE_PRESSURE) presion = v[0];
    else if (tipo == Sensor.TYPE_LIGHT) lux = v[0];
    else if (tipo == Sensor.TYPE_MAGNETIC_FIELD) iman = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
  }

  boolean conectado() {
    ConnectivityManager c = ctx.getSystemService(ConnectivityManager.class);
    NetworkCapabilities n = c == null ? null : c.getNetworkCapabilities(c.getActiveNetwork());
    return n != null && n.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) && n.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
  }

  private boolean ubicacion() { LocationManager l = ctx.getSystemService(LocationManager.class); return l != null && l.isLocationEnabled(); }

  synchronized String leer() {
    try {
      JSONObject o = new JSONObject().put("ve", ve).put("vn", vn).put("rssi", rssi).put("wn", wn).put("sn", sn).put("lux", lux).put("red", conectado()).put("ubic", ubicacion());
      ve = 0;
      vn = 0;
      if (presion > 0) o.put("p", presion);
      if (iman > 0) o.put("mag", iman);
      if (Build.VERSION.SDK_INT >= 30 && wifi != null) o.put("freno", wifi.isScanThrottleEnabled());
      if (sn > 0) {
        JSONArray a = new JSONArray();
        for (Map.Entry<String, Integer> e : redes.entrySet()) a.put(new JSONArray().put(e.getKey()).put(e.getValue()));
        o.put("redes", a).put("nr", redes.size());
      }
      if (ble != null) {
        JSONArray a = new JSONArray();
        for (Map.Entry<String, int[]> e : bleAcum.entrySet()) a.put(new JSONArray().put(e.getKey()).put(e.getValue()[0]).put(e.getValue()[1]));
        bleAcum.clear();
        long t = System.currentTimeMillis();
        bleVistos.values().removeIf(x -> t - x > 30_000);
        o.put("ble", a).put("nb", bleVistos.size());
      }
      if (nc >= 0) o.put("nc", nc).put("cel", cel);
      return o.toString();
    } catch (JSONException e) { return "{}"; }
  }

  synchronized void parar() {
    activo = false;
    if (sm != null) sm.unregisterListener(this);
    if (registrado) ctx.unregisterReceiver(alEscanear);
    registrado = false;
    pararBle();
    ble = null;
    if (h != null) h.removeCallbacksAndMessages(null);
    if (hilo != null) hilo.quitSafely();
    hilo = null;
    acMedia = -1;
    ve = presion = iman = 0;
    lux = -1;
    vn = wn = sn = 0;
    rssi = -127;
    nc = -1;
    redes = new HashMap<>();
    bleAcum.clear();
    bleVistos.clear();
  }
}
