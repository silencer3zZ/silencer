package com.silencer3zz.fandian;

import ai.onnxruntime.*;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.Base64;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.*;
import java.nio.FloatBuffer;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.*;
import java.util.concurrent.*;
import org.json.*;

@CapacitorPlugin(name="FoodVision")
public class FoodVision extends Plugin {
    private final ExecutorService worker=Executors.newSingleThreadExecutor();
    private OrtSession model;
    private final Map<String,float[]> labels=new LinkedHashMap<>();

    static void clearCameraTemps(Context context,long age){
        File dir=context.getExternalFilesDir(android.os.Environment.DIRECTORY_PICTURES);
        File[] files=dir==null?null:dir.listFiles();
        if(files!=null)for(File f:files) if(f.isFile() && f.getName().matches("JPEG_[0-9]{8}_[0-9]{6}_.+\\.jpg") && System.currentTimeMillis()-f.lastModified()>=age) f.delete();
    }
    @PluginMethod public void clearTemps(PluginCall call){clearCameraTemps(getContext(),0);call.resolve();}
    private void loadModel(Context context)throws Exception{
        if(model!=null)return;
        File path=new File(context.getNoBackupFilesDir(),"clip-583fd111.onnx");
        if(!path.isFile()){
            File tmp=File.createTempFile("clip",".tmp",context.getNoBackupFilesDir());
            try(InputStream in=context.getAssets().open("food-vision.onnx")){
                Files.copy(in,tmp.toPath(),StandardCopyOption.REPLACE_EXISTING);
                Files.move(tmp.toPath(),path.toPath(),StandardCopyOption.REPLACE_EXISTING);
            }finally{tmp.delete();}
        }
        try(BufferedReader r=new BufferedReader(new InputStreamReader(context.getAssets().open("food-vectors.json"),StandardCharsets.UTF_8))){
            JSONObject vectors=new JSONObject(r.readLine());
            Iterator<String> keys=vectors.keys();
            while(keys.hasNext()){
                String id=keys.next();
                JSONArray values=vectors.getJSONArray(id);
                float[] vec=new float[512];
                for(int i=0;i<512;i++)vec[i]=(float)values.getDouble(i);
                labels.put(id,vec);
            }
        }
        try(OrtSession.SessionOptions options=new OrtSession.SessionOptions()){
            options.setIntraOpNumThreads(2);
            options.setOptimizationLevel(OrtSession.SessionOptions.OptLevel.BASIC_OPT);
            model=OrtEnvironment.getEnvironment().createSession(path.getAbsolutePath(),options);
        }
    }

    private JSArray predict(String encoded, JSArray vectors, JSArray ranks)throws Exception{
        if(encoded.length()>350000)throw new IOException();
        byte[] bytes=Base64.decode(encoded,Base64.DEFAULT);
        Bitmap bitmap=BitmapFactory.decodeByteArray(bytes,0,bytes.length);
        if(bitmap==null||bitmap.getWidth()!=224||bitmap.getHeight()!=224)throw new IOException();
        int size=224*224;
        int[] pixels=new int[size];
        bitmap.getPixels(pixels,0,224,0,0,224,224);
        bitmap.recycle();
        float[] data=new float[3*size], mean={.48145466f,.4578275f,.40821073f}, std={.26862954f,.26130258f,.27577711f};
        for(int c=0;c<3;c++)for(int i=0;i<size;i++){
            float value=((pixels[i]>>(16-8*c))&255)/255f;
            data[c*size+i]=(value-mean[c])/std[c];
        }
        try(OnnxTensor input=OnnxTensor.createTensor(OrtEnvironment.getEnvironment(),FloatBuffer.wrap(data),new long[]{1,3,224,224});
            OrtSession.Result result=model.run(Collections.singletonMap("pixel_values",input))){
            float[] vision=((float[][])result.get("image_embeds").orElse(result.get(0)).getValue())[0];
            double sum=0;
            for(float v:vision)sum+=v*v;
            if(!Double.isFinite(sum)||sum<1e-9)throw new IOException();
            double norm=Math.sqrt(sum);
            JSArray embedding=new JSArray();
            for(float v:vision)embedding.put((int)Math.round(v/norm*10000));
            vectors.put(embedding);
            Map<String,Double> scores=new HashMap<>();
            for(Map.Entry<String,float[]> label:labels.entrySet()){
                double dot=0;
                for(int i=0;i<512;i++)dot+=vision[i]*label.getValue()[i];
                scores.put(label.getKey(),dot/norm);
            }
            List<String> order=new ArrayList<>(scores.keySet());
            order.sort((a,b)->Double.compare(scores.get(b),scores.get(a)));
            JSArray suggestions=new JSArray();
            JSArray rowScores=new JSArray();
            for(int i=0;i<6;i++){
                suggestions.put(order.get(i));
                rowScores.put(scores.get(order.get(i)).doubleValue());
            }
            ranks.put(rowScores);
            return suggestions;
        }
    }
    @PluginMethod public void classify(PluginCall call){
        JSArray images=call.getArray("images");
        if(images==null||images.length()<1||images.length()>4){call.reject("请选取一到四个区域");return;}
        Context ctx=getContext().getApplicationContext();
        worker.execute(()->{
            try{
                loadModel(ctx);
                JSArray rows=new JSArray(), vectors=new JSArray(), ranks=new JSArray();
                for(int i=0;i<images.length();i++)rows.put(predict(images.getString(i),vectors,ranks));
                JSObject value=new JSObject();
                value.put("rows",rows);
                value.put("vectors",vectors);
                value.put("scores",ranks);
                call.resolve(value);
            }catch(Exception|LinkageError e){call.reject("本机识别暂不可用，请手动选菜");}
        });
    }
    @Override protected void handleOnDestroy(){
        worker.execute(()->{if(model!=null)try{model.close();}catch(OrtException ignored){}});
        worker.shutdown();
        super.handleOnDestroy();
    }
}
