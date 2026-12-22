"""Build the private, offline classifier. No user data is used in this step."""
from pathlib import Path
import hashlib, json, subprocess, tempfile
import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

assets = Path('android/app/src/main/assets')
assets.mkdir(parents=True, exist_ok=True)
repo = 'https://huggingface.co/Xenova/clip-vit-base-patch32/resolve/main/'

def download(path, target, digest):
    subprocess.run(['curl', '-fsSL', '--retry', '4', '--max-time', '200',
                    repo+path, '-o', str(target)], check=True)
    if hashlib.sha256(target.read_bytes()).hexdigest() != digest:
        raise ValueError('Unexpected file: '+path)

def unit(x):
    return x / np.maximum(np.linalg.norm(x, axis=-1, keepdims=True), 1e-9)

def embed(session, field, inputs):
    names = {info.name for info in session.get_inputs()}
    out = session.run(None, {k:v for k,v in inputs.items() if k in names})
    arrays = {o.name:value for o,value in zip(session.get_outputs(), out)}
    vec = arrays.get(field, out[0])
    assert vec.ndim == 2 and vec.shape[-1] == 512 and np.isfinite(vec).all()
    return unit(vec)

with tempfile.TemporaryDirectory() as tmp:
    text, tok = Path(tmp)/'text.onnx', Path(tmp)/'tokenizer.json'
    vision = assets/'food-vision.onnx'
    download('onnx/vision_model_quantized.onnx',vision,'583fd1110a514667812fee7d684952aaf82a99b959760c8d7dca7e0ab9839299')
    download('onnx/text_model_quantized.onnx',text,'73baab855d406190da9faa498cfedf65f15cf309f4cc7385b7b032e6d08e5c3a')
    download('tokenizer.json',tok,'f7f3b7af117d467b58374797691a6438d3e6b9e9cef800dfd5dced7f697a90cd')
    tokenizer = Tokenizer.from_file(str(tok))
    tokenizer.enable_padding(pad_id=49407, pad_token='<|endoftext|>')
    session = ort.InferenceSession(str(text))
    labels = dict(s.split(' ',1) for s in Path('scripts/foods-en.txt').read_text().splitlines() if s)
    vectors = []
    prompts = ('a photo of {}.', 'a close up photo of {} on a plate.')
    for prompt in prompts:
        result = []
        captions = [prompt.format(x) for x in labels.values()]
        for offset in range(0,len(labels),16):
            rows = tokenizer.encode_batch(captions[offset:offset+16])
            result.append(embed(session,'text_embeds',dict(
                input_ids=np.array([r.ids for r in rows],dtype=np.int64),
                attention_mask=np.array([r.attention_mask for r in rows],dtype=np.int64))))
        vectors.append(np.vstack(result))
    vec = unit(np.mean(vectors,axis=0))
    (assets/'food-vectors.json').write_text(json.dumps(dict(zip(labels,vec.astype(float).round(7).tolist())),allow_nan=False))
    img = ort.InferenceSession(str(vision))
    print('Vision outputs:',[o.name for o in img.get_outputs()])
    query = embed(img,'image_embeds',dict(pixel_values=np.zeros((1,3,224,224),np.float32)))
    assert np.isfinite(query@vec.T).all()
    print('Verified image and text encoders for',len(labels),'labels')
