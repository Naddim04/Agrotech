"use client";

import * as ort from "onnxruntime-web";

let session: ort.InferenceSession | null = null;

/** Load ONNX model once */
export async function loadModel() {
  if (!session) {
    session = await ort.InferenceSession.create("/models/plant_disease_model.onnx", {
      executionProviders: ["wasm"],
    });
  }
  return session;
}

/** Safe canvas creation for browser + Next.js */
function getCanvas(width: number, height: number) {
  // OffscreenCanvas (fast, but may not exist on all browsers)
  if (typeof OffscreenCanvas !== "undefined") {
    return new OffscreenCanvas(width, height);
  }

  // Fallback for Safari / older browsers
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Preprocess: convert image → float32 tensor shape 1×3×224×224 */
export async function preprocessImage(file: File) {
  const img = await createImageBitmap(file);

  const canvas = getCanvas(224, 224);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, 224, 224);

  const { data } = ctx.getImageData(0, 0, 224, 224);
  const floatArr = new Float32Array(3 * 224 * 224);

  let p = 0;
  for (let i = 0; i < 224 * 224; i++) {
    floatArr[i] = data[p] / 255;              // R
    floatArr[i + 224 * 224] = data[p + 1] / 255; // G
    floatArr[i + 2 * 224 * 224] = data[p + 2] / 255; // B
    p += 4;
  }

  return new ort.Tensor("float32", floatArr, [1, 3, 224, 224]);
}

/** MAIN export — run ONNX model on user-uploaded plant image */
export async function scanPlant(file: File) {
  const model = await loadModel();
  const tensor = await preprocessImage(file);

  // Auto-detect input name
  const feeds: Record<string, ort.Tensor> = {};
  feeds[model.inputNames[0]] = tensor;

  // Run inference
  const outputMap = await model.run(feeds);

  // Auto-detect output name
  const outName = model.outputNames[0];
  const logits = outputMap[outName].data as Float32Array;

  // Softmax
  const exp = logits.map((x) => Math.exp(x));
  const sum = exp.reduce((a, b) => a + b, 0);
  const prob = exp.map((x) => x / sum);

  // Pick best class
  const maxIndex = prob.indexOf(Math.max(...prob));

  return {
    label: LABELS[maxIndex],
    confidence: prob[maxIndex],
    probabilities: prob, // optional: remove this if not needed
  };
}

/** 38 PlantVillage labels */
export const LABELS = [
  "Apple___Apple_scab",
  "Apple___Black_rot",
  "Apple___Cedar_apple_rust",
  "Apple___healthy",
  "Blueberry___healthy",
  "Cherry_(including_sour)___Powdery_mildew",
  "Cherry_(including_sour)___healthy",
  "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
  "Corn_(maize)___Common_rust_",
  "Corn_(maize)___Northern_Leaf_Blight",
  "Corn_(maize)___healthy",
  "Grape___Black_rot",
  "Grape___Esca_(Black_Measles)",
  "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
  "Grape___healthy",
  "Orange___Haunglongbing_(Citrus_greening)",
  "Peach___Bacterial_spot",
  "Peach___healthy",
  "Pepper,_bell___Bacterial_spot",
  "Pepper,_bell___healthy",
  "Potato___Early_blight",
  "Potato___Late_blight",
  "Potato___healthy",
  "Raspberry___healthy",
  "Soybean___healthy",
  "Squash___Powdery_mildew",
  "Strawberry___Leaf_scorch",
  "Strawberry___healthy",
  "Tomato___Bacterial_spot",
  "Tomato___Early_blight",
  "Tomato___Late_blight",
  "Tomato___Leaf_Mold",
  "Tomato___Septoria_leaf_spot",
  "Tomato___Spider_mites Two-spotted_spider_mite",
  "Tomato___Target_Spot",
  "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
  "Tomato___Tomato_mosaic_virus",
  "Tomato___healthy"
];
