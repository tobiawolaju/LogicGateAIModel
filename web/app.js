let session = null;
let modelReady = false;

async function loadModel() {
    const out = document.getElementById("out");
    const btn = document.getElementById("runBtn");

    out.innerText = "loading model...";
    out.className = "loading";
    btn.disabled = true;

    try {
        session = await ort.InferenceSession.create("../model/logic_gate.onnx");
        modelReady = true;

        out.innerText = "model ready";
        out.className = "";
        btn.innerText = "Run Inference";
        btn.disabled = false;

        console.log("model loaded");
    } catch (e) {
        out.innerText = "model load failed";
        out.className = "error";
        console.error(e);
    }
}

loadModel();

async function run() {
    const out = document.getElementById("out");

    if (!modelReady || session === null) {
        out.innerText = "model still loading";
        return;
    }

    const A = Number(document.getElementById("A").value);
    const B = Number(document.getElementById("B").value);
    const C = Number(document.getElementById("C").value);

    const inputTensor = new ort.Tensor(
        "float32",
        Float32Array.from([A, B, C]),
        [1, 3]
    );

    try {
        const results = await session.run({ input: inputTensor });
        const y = results.output.data[0];
        out.innerText = y > 0.5 ? "1" : "0";
        out.className = "";
    } catch (e) {
        out.innerText = "inference error";
        out.className = "error";
        console.error(e);
    }
}
