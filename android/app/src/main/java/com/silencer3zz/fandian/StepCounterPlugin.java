package com.silencer3zz.fandian;

import android.Manifest;
import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(
    name = "StepCounter",
    permissions = {
        @Permission(alias = "activityRecognition", strings = { Manifest.permission.ACTIVITY_RECOGNITION })
    }
)
public class StepCounterPlugin extends Plugin implements SensorEventListener {
    private volatile PluginCall pendingCall;
    private SensorManager sensorManager;

    @PluginMethod
    public void readSteps(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && getPermissionState("activityRecognition") != PermissionState.GRANTED) {
            requestPermissionForAlias("activityRecognition", call, "activityRecognitionCallback");
            return;
        }
        readSensor(call);
    }

    @PermissionCallback
    private void activityRecognitionCallback(PluginCall call) {
        if (getPermissionState("activityRecognition") != PermissionState.GRANTED) {
            call.reject("需要允许身体活动权限才能读取手机计步器");
            return;
        }
        readSensor(call);
    }

    private void readSensor(PluginCall call) {
        if (pendingCall != null) {
            call.reject("计步器正在读取，请稍后再试");
            return;
        }
        sensorManager = (SensorManager) getContext().getSystemService(Context.SENSOR_SERVICE);
        Sensor sensor = sensorManager == null ? null : sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
        if (sensor == null) {
            call.reject("这台手机没有可用的硬件计步传感器");
            return;
        }
        pendingCall = call;
        if (!sensorManager.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL, new android.os.Handler(android.os.Looper.getMainLooper()))) {
            pendingCall = null;
            call.reject("无法启动手机计步传感器");
            return;
        }
        new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(()->{
            if(pendingCall==call){pendingCall=null;sensorManager.unregisterListener(this);call.reject("暂未收到计步数据，请走几步后重试");}
        },15000);

    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        PluginCall call = pendingCall;
        if (call == null) return;
        pendingCall = null;
        sensorManager.unregisterListener(this);
        JSObject result = new JSObject();
        result.put("steps", Math.max(0, Math.round(event.values[0])));
        try { result.put("boot",android.provider.Settings.Global.getInt(getContext().getContentResolver(), "boot_count", -1)); } catch (SecurityException ignored) {}
        result.put("scope", "since-reboot");
        call.resolve(result);
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {}

    @Override
    protected void handleOnDestroy() {
        if (sensorManager != null) sensorManager.unregisterListener(this);
        pendingCall = null;
        super.handleOnDestroy();
    }
}
