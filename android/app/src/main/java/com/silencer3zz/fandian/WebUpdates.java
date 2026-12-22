package com.silencer3zz.fandian;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Base64;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.*;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.util.concurrent.atomic.AtomicBoolean;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONObject;

@CapacitorPlugin(name="WebUpdates")
public class WebUpdates extends Plugin {
    private static final String ROOT="https://silencer3zz.github.io/silencer/";
    private static final String[] WEB={"index.html","app.js","meals.js","styles.css","privacy.html","manifest.webmanifest","icon.svg"};
    private static final AtomicBoolean checking=new AtomicBoolean();
    private static SharedPreferences prefs(Context c){return c.getSharedPreferences("signed-web-1",0);}
    private static File folder(Context c,long v){return new File(c.getNoBackupFilesDir(),"web-"+v);}
    private static byte[] read(InputStream stream,int max) throws IOException {
        try(InputStream in=stream; ByteArrayOutputStream out=new ByteArrayOutputStream()){
            byte[] b=new byte[16384]; int n;
            while((n=in.read(b))!=-1){
                if(out.size()+n>max) throw new IOException("Too large");
                out.write(b,0,n);
            }
            return out.toByteArray();
        }
    }
    private static byte[] asset(Context c,String name)throws IOException{
        return read(c.getAssets().open("public/"+name),2000000);
    }
    private static JSONObject manifest(Context c,byte[] bytes)throws Exception{
        JSONObject envelope=new JSONObject(new String(bytes,StandardCharsets.UTF_8));
        String data=envelope.getString("data");
        Signature sig=Signature.getInstance("SHA256withECDSA");
        sig.initVerify(KeyFactory.getInstance("EC").generatePublic(new X509EncodedKeySpec(asset(c,"web-public.der"))));
        sig.update(data.getBytes(StandardCharsets.UTF_8));
        if(!sig.verify(Base64.decode(envelope.getString("signature"),Base64.DEFAULT))) throw new SignatureException();
        JSONObject body=new JSONObject(data);
        if(body.getInt("channel")!=1) throw new IOException("Native upgrade needed");
        return body;
    }
    private static byte[] fetch(String path)throws Exception{
        HttpsURLConnection con=(HttpsURLConnection)new URL(ROOT+path).openConnection();
        con.setConnectTimeout(6500); con.setReadTimeout(10000); con.setUseCaches(false); con.setInstanceFollowRedirects(false);
        try{
            if(con.getResponseCode()!=200) throw new IOException("Unavailable");
            return read(con.getInputStream(),2000000);
        }finally{con.disconnect();}
    }
    private static String hash(byte[] bytes)throws Exception{
        StringBuilder hex=new StringBuilder();
        for(byte b:MessageDigest.getInstance("SHA-256").digest(bytes)) hex.append(String.format("%02x",b&255));
        return hex.toString();
    }
    static long bundled(Context c)throws Exception{
        return manifest(c,asset(c,"web-release.json")).getLong("version");
    }
    // Try a staged version once. Only a page that rendered successfully can promote itself.
    static long start(MainActivity a){
        try{
            SharedPreferences p=prefs(a); long base=bundled(a);
            long failed=p.getLong("trial",0);
            if(failed>0)p.edit().putLong("blocked",failed).remove("trial").commit();
            long good=Math.max(base,p.getLong("good",0)), pending=p.getLong("next",0);
            long v=good;
            if(pending>good && pending!=failed && new File(folder(a,pending),"index.html").isFile()){
                if(p.edit().remove("next").putLong("trial",pending).commit()) v=pending;
            }
            if(v>base && new File(folder(a,v),"index.html").isFile()) return v;
            return base;
        }catch(Exception ignored){return 0;}
    }
    @PluginMethod public void ready(PluginCall call){
        MainActivity a=(MainActivity)getActivity();
        SharedPreferences p=prefs(a);
        long v=a.webVersion;
        if(v>0 && p.getLong("trial",0)==v) p.edit().putLong("good",v).remove("trial").commit();
        a.runOnUiThread(()->a.pageReady=true);
        JSObject status=new JSObject();
        status.put("version",v); status.put("pending",p.getLong("next",0)>v);
        call.resolve(status);
    }
    @PluginMethod public void check(PluginCall call){
        if(!checking.compareAndSet(false,true)){call.reject("正在检查更新");return;}
        final MainActivity a=(MainActivity)getActivity();
        new Thread(()->{
            try{
                Context c=a.getApplicationContext();
                SharedPreferences p=prefs(c);
                JSONObject body=manifest(c,fetch("web-release.json?t="+System.currentTimeMillis()/60000));
                long v=body.getLong("version"), next=p.getLong("next",0);
                if(v==p.getLong("blocked",-1)) throw new IOException("Failed trial");
                if(v>Math.max(a.webVersion,Math.max(next,p.getLong("good",0)))){
                    File dir=folder(c,v);
                    if(!dir.mkdirs()&&!dir.isDirectory())throw new IOException();
                    for(String name:WEB){
                        String expected=body.getJSONObject("hashes").getString(name);
                        byte[] data=asset(c,name);
                        if(!hash(data).equals(expected)) data=fetch(name+"?v="+v);
                        if(!hash(data).equals(expected)) throw new IOException("Version mismatch");
                        Files.write(new File(dir,name).toPath(),data);
                    }
                    for(String name:new String[]{"supabase-config.js","native-bridge.bundle.js"})
                        Files.write(new File(dir,name).toPath(),asset(c,name));
                    if(!p.edit().putLong("next",v).commit())throw new IOException();
                    next=v;
                }
                File[] dirs=c.getNoBackupFilesDir().listFiles();
                if(dirs!=null) for(File d:dirs) if(d.getName().matches("web-[0-9]+") && d.isDirectory()
                    && !d.equals(folder(c,a.webVersion)) && !d.equals(folder(c,next)) && !d.equals(folder(c,p.getLong("good",0)))){
                    File[] files=d.listFiles();
                    if(files!=null)for(File f:files) if(f.isFile())f.delete();
                    d.delete();
                }
                JSObject result=new JSObject(); result.put("pending",next>a.webVersion);call.resolve(result);
            }catch(Exception ignored){call.reject("暂时无法更新，继续使用本机版本");}
            finally{checking.set(false);}
        },"WebUpdate").start();
    }
    @PluginMethod public void apply(PluginCall call){
        MainActivity a=(MainActivity)getActivity();
        if(prefs(a).getLong("next",0)<=a.webVersion){call.reject("没有待应用的更新");return;}
        call.resolve();
        a.runOnUiThread(a::recreate);
    }
}
