# LogicGateAIModel

A minimal **end‑to‑end neural network system** that learns conditional logic (OR / AND), exports to **ONNX**, and runs **entirely in the browser** using `onnxruntime-web` (WASM).

No backend. No Python at runtime. No magic.

This project exists to demonstrate **mechanistic understanding of ML systems**, not model complexity.

---

## What This Project Shows

* Designing a neural network from first principles
* Using a control input (`C`) to switch learned behavior
* Training in PyTorch, exporting to ONNX
* Running inference in the browser via WebAssembly
* Correct handling of async model lifecycle (load → ready → run)
* Clean separation of concerns: training vs inference vs UI

This is how real ML systems are *thought about*, even when the task is trivial.

---

## Problem Definition

Inputs:

* `A ∈ {0,1}`
* `B ∈ {0,1}`
* `C ∈ {0,1}` (control signal)

Behavior:

* `C = 0` → OR gate (`A OR B`)
* `C = 1` → AND gate (`A AND B`)

Output:

* `Y ∈ {0,1}`

The model is trained on the full truth table (8 samples).

---

## Model Architecture

* Input: 3 values `(A, B, C)`
* Hidden layer: 1 layer, 3 neurons, ReLU
* Output layer: 1 neuron, Sigmoid

This is the smallest MLP that reliably learns conditional logic.

---

## Runtime Architecture

```
Python (training only)
   ↓ export
ONNX model
   ↓ load
Browser (onnxruntime‑web + WASM)
   ↓
User inference
```

Deliberately **no backend**:

* model is tiny
* inference is fast
* no private data
* fewer failure modes

This is an architectural decision, not a shortcut.

---

## Project Structure

```
LogicGateAIModel/
├── model/
│   └── logic_gate.onnx
│
├── web/
│   ├── index.html
│   └── app.js
│
├── train/
│   └── train_and_export.py
│
├── colabnote/
│   └── colabnote.ipynb
│
└── README.md
```

---

## How to Run

### 1. Train and export the model (once)

```bash
pip install torch onnx
python train/train_and_export.py
```

This generates `model/logic_gate.onnx`.

---

### 2. Serve the project (static HTTP)

Browsers block WASM + ONNX over `file://`. You must use HTTP.

```bash
python -m http.server
```

Open:

```
http://localhost:8000/web/index.html
```

---

## UI Behavior

* Button is **disabled** until model finishes loading
* Status text reflects runtime state (`loading`, `ready`, `running`)
* Inference is guarded against race conditions

This mirrors real production inference lifecycle handling.

---

## Example

| A | B | C | Output  |
| - | - | - | ------- |
| 1 | 0 | 0 | 1 (OR)  |
| 1 | 0 | 1 | 0 (AND) |
| 1 | 1 | 1 | 1 (AND) |

---

## Why This Is a Strong Portfolio Project

This project demonstrates:

* Systems thinking (not notebook ML)
* Runtime awareness (WASM, async loading)
* Correct use of ONNX as a deployment boundary
* Architectural restraint (no unnecessary backend)
* Ability to reason about neurons, layers, and control signals

It trades scale for **clarity**.

---

## Possible Extensions

* WebGPU backend comparison (latency)
* Visualize hidden neuron activations
* Quantize the ONNX model
* Add XOR or noisy inputs
* Replace numeric inputs with token embeddings

---

## License

MIT
