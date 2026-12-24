# Justin Duc
**AI Systems & Kernel Optimization Engineer** · Lyon, France

[hyppoduc@gmail.com](mailto:hyppoduc@gmail.com) · [Portfolio](https://just1truc.github.io/Just1truc/) · [LinkedIn](https://www.linkedin.com/in/justin-duc) · [GitHub](https://github.com/Just1truc) · [Hugging Face](https://huggingface.co/JustinDuc) · [Galiad](https://galiad-research.com)

📄 **[Download the PDF résumé](Justin_Duc_CV.pdf)**

ML systems and kernel engineer with an MSc in Software Engineering (EPITECH) and an MSc in Machine Learning (Tsinghua). I make LLM and diffusion models train and serve faster with CUDA, OpenAI Triton, TensorRT and PyTorch-to-C++ compilation, and ship the custom GPU operators to production.

---

## Experience

### Full-Stack AI Developer · Vemoxel
*Lyon, France · Apr 2026 – Present*
- Wrote fp16-accumulate Triton attention and GEMM kernels for the Diffusion Transformers of an image → 3D generator on a consumer Blackwell GPU (**79 vs 44** and **86 vs 48 TFLOPS**); with sampler forecasting and fusions, generation went from **62.8 s to 17.3 s**.
- Replaced pinned host weight copies with flashpack disk → VRAM streaming: pinned RAM **12.6 → 1.05 GB**, which ended the out-of-memory crashes on the server, with peak VRAM held at **7.8 GB** on a 16 GB card.
- Quantized the text-to-image model to MXFP8: weights **7.77 → 4.01 GB**, a 1024² image **6.1 → 3.4 s**.
- Invented proprietary algorithms for non-topological hole filling, orientation and ring sizing of 3D models (**0.05 mm** median size error).
- Shipped it as [vemoxel.com](https://vemoxel.com): photo to castable STL in **17.8 s** median, **5.9×** faster than the open-source baseline, **17/17** files closed and manifold.

### AI Optimization Consultant · Audioshake
*Remote (California) · Sep 2025 – Apr 2026*
- Engineered high-throughput inference pipelines across TensorRT 10.x, OpenAI Triton, Helion, torch.compile and ONNX on NVIDIA H100 and A100.
- Authored custom Triton operators for audio source separation models, maximizing Tensor Core utilization to reduce VRAM bandwidth.
- Built transpilation frameworks bridging Python `@triton.jit` operators to ONNX Runtime (OrtCustomOp) and TensorRT C++ plugins: up to **2.5×** throughput over eager PyTorch.

### AI Engineer · Wanadev
*Lyon, France · Feb 2024 – Jun 2024*
- Formulated game-balancing simulations and AI agent decision models for a commercial autobattler.
- Trained ViT models for fast battle-outcome prediction and anomaly detection with multinomial distributions, cutting balancing reports by **80%**.

### AI Full-Stack Developer · SNB Technologies
*Remote · Oct 2023 – Feb 2024*
- Built admin tools and scalable analytics backends for enterprise conversational AI chatbots; fine-tuned LLMs with PEFT (LoRA).

### ML Research Developer · POC
*Lyon, France · Oct 2022 – Jun 2023*
- Led 6 months of research on VQ-VAE generative style transfer; partnered with Effiscience on neural-network feature interpretability.

---

## Projects & Research

### Halo Competition · Team lead (White Circle, $400k) · Dec 2026
- Three training-throughput entries with identical rows, token IDs and losses: **1.79×** Nemotron 30B SFT on 8×H200, **5.29×** Olala 7A1B SFT.
- gpt-oss-20b tokenizer **21.94×** faster (built by teammate @masterfl0w). [Writeup](https://justinduc-halo-writeup.static.hf.space/)

### KernelLens: Triton-to-C++ Compiler · Head of AI Research (Galiad) · Feb – Oct 2026
- Open-source compiler turning `@triton.jit` kernels into native TensorRT (IPluginV2DynamicExt / IPluginV3) and ONNX Runtime (OrtCustomOp) C++ plugins via the CUDA Driver API.
- Per-kernel integration from **1,137 lines** of C++ to **9 lines** of Python, bit-exact, **16/16** conformance on TensorRT 10.14–11.3, Blackwell and Ampere.
- TTFT nearly halved (7.85 → 4.14 ms). On PyPI (`kernel-lens`); preprint on [Zenodo](https://doi.org/10.5281/zenodo.23654641), under review at MLSys 2027.

### TreaT: Tree Attention for Sub-Quadratic Retrieval · First author (Tsinghua) · Jan – Jun 2025
- Binary memory-tree attention: O(N) hierarchical summaries and O(log N) content-adaptive routing instead of O(N²) dense comparisons.
- WikiText-2 distillation accuracy **+17.9%** at depth 4 (89.2% mean, 95.3% peak), **+12.1%** at depth 7.

### Saute: Speaker-Aware Utterance Embeddings · First author (Tsinghua) · Jan – Jun 2025
- Linear-attention Transformer with per-speaker outer-product memories: global dialogue context without quadratic cost.
- On 1.1M SODA dialogues, 3-layer Saute (48M) beat a 3-layer Transformer (51M) by **+2.2%** avg / **+4.7%** peak MLM accuracy.

---

## Education
- **MSc Software Engineering, Architecture and Systems** · EPITECH, Lyon · Sep 2021 – Sep 2026 · GPA 3.88/4
- **MSc Machine Learning** · Tsinghua University, Beijing · Sep 2024 – Jul 2025 · GPA 3.31/4

## Awards & Languages
- **Pioneer Award 2024**, Chengdu80 International Fintech Hackathon (Tsinghua): a working fintech prototype in 80 hours.
- French (native) · English (fluent)

## Skills
**Compilers & inference:** CUDA C/C++, OpenAI Triton, TensorRT, ONNX Runtime, vLLM, torch.compile, PyTorch compiler, Liger-Kernels  
**ML & architectures:** PyTorch, Transformers, FlashAttention, PagedAttention, linear & tree attention, KV-cache optimization, FP8 · INT8 · AWQ, FSDP, distributed training  
**Systems & infra:** C/C++, Python, Linux, CMake, GCC/Clang, concurrency, CPython, Docker, AWS, GitHub Actions
