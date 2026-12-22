package com.silencer3zz.fandian;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.ServerPath;
import java.io.File;

public class MainActivity extends BridgeActivity {
    long webVersion;
    boolean pageReady;

    @Override protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(StepCounterPlugin.class);
        registerPlugin(WebUpdates.class);
        registerPlugin(FoodVision.class);
        FoodVision.clearCameraTemps(this,3600000L);
        webVersion=WebUpdates.start(this);
        File dir=new File(getNoBackupFilesDir(),"web-"+webVersion);
        boolean trial=getSharedPreferences("signed-web-1",0).getLong("trial",-1)==webVersion;
        if(webVersion>0 && new File(dir,"index.html").isFile())
            bridgeBuilder.setServerPath(new ServerPath(ServerPath.PathType.BASE_PATH,dir.getAbsolutePath()));
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        if(trial) getWindow().getDecorView().postDelayed(()->{
            if(!pageReady && !isFinishing() && !isDestroyed()) recreate();
        },15000);
    }
}
