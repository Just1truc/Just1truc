/**
 * Single source of truth for every piece of portfolio content.
 * Every number here is traceable to a repo, paper, model card or the CV —
 * the `source` notes say where, so they can be re-checked when they change.
 */

export interface Stat {
  /** Number animated by the count-up script; `display` is used verbatim when set. */
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Rendered instead of the number (for non-numeric values like "1,137 → 9"). */
  display?: string;
  label: string;
  context: string;
}

export interface Link {
  label: string;
  href: string;
}

/** Horizontal voxel bars: one row per item, lit cells ∝ value / max. */
export interface BarsChart {
  kind: 'bars';
  title: string;
  caption: string;
  unit: string;
  /** Axis maximum; defaults to the largest value. */
  max?: number;
  items: { label: string; value: number; display: string; muted?: boolean }[];
}

/** Vertical voxel columns showing a value shrinking step by step. */
export interface StepsChart {
  kind: 'steps';
  title: string;
  caption: string;
  unit: string;
  items: { label: string; value: number }[];
}

/** Bars whose values are milliseconds per step, replayed in real time. */
export interface RaceChart extends Omit<BarsChart, 'kind'> {
  kind: 'race';
}

export type Chart = BarsChart | RaceChart | StepsChart;

/** Voxel models drawn by VoxelSculpture. */
export type VoxelModel = 'ring' | 'halo' | 'chip';

export interface CaseStudy {
  id: string;
  index: string;
  name: string;
  kicker: string;
  status: { label: string; live?: boolean };
  period: string;
  /** Voxel model drawn in the card (see VoxelSculpture). */
  model: VoxelModel;
  headline: string;
  /** One line. May contain inline `<code>` markup. */
  summary: string;
  stats: { value: string; label: string }[];
  /** Measurement conditions, shown collapsed under the charts. */
  footnote?: string;
  charts: Chart[];
  flow?: string[];
  code?: string;
  tags: string[];
  links: Link[];
}

export interface Research {
  name: string;
  where: string;
  period: string;
  summary: string;
  /** Headline result, on a 0–100 % axis. */
  result?: BarsChart;
  /** Draw the routed binary memory tree. */
  treeDiagram?: boolean;
  /** Draw the per-speaker memory diagram. */
  speakerDiagram?: boolean;
  tags: string[];
  links: Link[];
}

export interface Repo {
  name: string;
  description: string;
  stars: number;
  language: string;
  href: string;
}

/** One row of the career timeline. Dates are fractional years (2024.5 = July 2024). */
export interface Role {
  role: string;
  company: string;
  start: number;
  /** Omitted = ongoing. */
  end?: number;
  /** A few words drawn on the bar. */
  note?: string;
  kind: 'work' | 'study';
  /** Résumé only: roles with bullets (or a detail line) appear on the PDF. */
  place?: string;
  detail?: string;
  bullets?: string[];
}

/** A project or paper on the résumé, with one headline number. */
export interface ResumeProject {
  name: string;
  org: string;
  period: string;
  metric: { value: string; label: string };
  bullets: string[];
}

export const site = {
  name: 'Justin Duc',
  handle: 'Just1truc',
  title: 'AI Systems & Kernel Optimization Engineer',
  location: 'Lyon, France',
  status: 'Open to ML systems, inference & kernel roles',
  email: 'hyppoduc@gmail.com',
  cvPath: 'cv.pdf',
  description:
    'Justin Duc writes Triton & CUDA kernels and compilers that make models train and serve faster, from 8×H200 SFT runs to a 16 GB Blackwell card.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Just1truc' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/justin-duc' },
    { label: 'Hugging Face', href: 'https://huggingface.co/JustinDuc' },
  ] satisfies Link[],

  heroStats: [
    {
      value: 124,
      prefix: '$',
      suffix: 'k',
      label: 'less GPU cost per year, same training',
      context: 'Estimate · Nemotron 30B · 8×H200 nonstop at $4/GPU-hour',
    },
    {
      value: 5.9,
      decimals: 1,
      suffix: '×',
      label: 'faster photo → castable 3D',
      context: 'Vemoxel',
    },
    {
      value: 5.29,
      decimals: 2,
      suffix: '×',
      label: 'faster MoE fine-tuning',
      context: 'Halo · Olala 7A1B',
    },
    {
      value: 5.45,
      decimals: 2,
      suffix: '×',
      label: 'vs torch.compile',
      context: 'KernelLens · OPT-2.7B',
    },
  ] satisfies Stat[] as Stat[],

  stack: [
    'OpenAI Triton',
    'CUDA C++',
    'PTX',
    'TensorRT 8.6 → 11',
    'ONNX Runtime',
    'torch.compile',
    'Helion',
    'FSDP2',
    'CUDA Graphs',
    'Mamba-2',
    'MoE grouped GEMM',
    'FlashAttention',
    'Liger-Kernels',
    'FP8 / INT4',
    'Nsight Systems',
    'H200 · H100 · A100',
    'Blackwell sm_120a',
  ],

  cases: [
    {
      id: 'halo',
      index: '01',
      name: 'Halo Competition',
      kicker: 'Training throughput · White Circle',
      status: { label: 'Submitted · Dec 2026' },
      period: 'Dec 1 – 10, 2026',
      model: 'halo',
      headline: 'Three entries. Every step faster.',
      summary: 'Team lead. Same rows, same token IDs, same losses, just faster.',
      stats: [
        { value: '1.79×', label: 'Nemotron 30B SFT · 8×H200' },
        { value: '5.29×', label: 'Olala 7A1B SFT' },
        { value: '21.94×', label: 'gpt-oss tokenizer' },
        { value: '10 days', label: '$400k competition' },
      ],
      footnote:
        'Nemotron: geometric mean over 11 points (1k–32k tokens), 3 interleaved repeats each, 8×H200; best point 1.912× at 8k. Cost estimate: 8 GPUs × 8,760 h × $4/GPU-hour ≈ $280k a year; 1.79× faster means 44% less GPU time, about $124k. Olala: geometric mean over 9 points on one RTX PRO 6000, 9.49× at 1k shown. Tokenizer (built by @masterfl0w): tokens/s on 16 CPUs, every token id identical; Qwen3 never hits the cache. All measured with Halo’s compare.py against each base commit.',
      charts: [
        {
          kind: 'bars',
          title: 'Nemotron 30B',
          caption: 'tok/s/GPU',
          unit: 'tok/s/GPU',
          items: [
            { label: 'Base', value: 6600.1, display: '6,600', muted: true },
            { label: 'Ours', value: 11818.3, display: '11,818' },
          ],
        },
        {
          kind: 'race',
          title: 'Olala 7A1B',
          caption: 'one SFT step at 1k tokens, replayed in real time',
          unit: 'ms',
          items: [
            { label: 'Base', value: 5684, display: '5,684', muted: true },
            { label: 'Ours', value: 599, display: '599' },
          ],
        },
        {
          kind: 'bars',
          title: 'Tokenizer',
          caption: 'speedup · 16 CPUs',
          unit: '×',
          items: [
            { label: 'gpt-oss-20b', value: 21.94, display: '21.94×' },
            { label: 'Mistral Small 4', value: 19.66, display: '19.66×' },
            { label: 'Qwen3-4B', value: 2.14, display: '2.14×', muted: true },
          ],
        },
      ],
      tags: ['Triton', 'Mamba-2', 'Mamba-3', 'MoE', 'QuACK', 'FSDP2', 'CUDA Graphs', 'H200'],
      links: [
        { label: 'Writeup', href: 'https://justinduc-halo-writeup.static.hf.space/' },
        { label: 'Tokenizer writeup', href: 'https://floriangrima-halo-writeup.static.hf.space' },
        { label: 'Code', href: 'https://github.com/Just1truc/halo' },
      ],
    },
    {
      id: 'vemoxel',
      index: '02',
      name: 'Vemoxel',
      kicker: 'Image → 3D jewelry · Vemoxel',
      status: { label: 'Live', live: true },
      period: 'Dec 2025 – now',
      model: 'ring',
      headline: 'Photo in, castable ring out. 18 seconds.',
      summary: 'Bit-exact Triton kernels, velocity forecasting and MXFP8 behind an image → 3D jewelry generator on a consumer Blackwell card, and a trained 3D U-Net that rebuilds broken meshes as solid metal: every file closed, sized and ready to cast.',
      stats: [
        { value: '5.9×', label: 'faster to a castable file' },
        { value: '17.8 s', label: 'photo → STL (was 104.5 s)' },
        { value: '17/17', label: 'closed & manifold (was 0/15)' },
        { value: '0.05 mm', label: 'median ring-size error' },
      ],
      footnote: 'RTX 5060 Ti 16 GB. All stats: 17 real pieces, medians, same input and seed, against the open-source baseline run exactly as published (its files were 71 MB GLBs with a median 554 pinched edges; mine are ~4 MB STLs). Generation chart: 3D generation only, warm; OSS is the open-source model from its own checkout (texture included), then my pipeline (Ours) on the model’s own sampler code with each change added on top of the previous one: VRAM, image models, decoders and the 1024 model kept on the GPU; Exact, bit-exact fused Triton kernels (outputs hash-identical); Fcast, velocity forecast on 5 of the 1024 stage’s 12 steps; Int8, fp16 GEMMs and 8-bit attention (SageAttention) on the 1024 refiner; MXFP8, MXFP8 linears on it. The two structure stages stay bit-exact, since any rounding change there gives another piece. Clean-up: live site, click to result. Volume: real client rings cleaned, against their intact originals (the wrap thickens skins; the U-Net keeps the surface, with the wrap as fallback when its defect check fails).',
      charts: [{
        kind: 'steps',
        title: 'Generation time',
        caption: 'seconds · 17 pieces, median · each step stacks on the previous',
        unit: 's',
        items: [
          { label: 'OSS', value: 47.5 },
          { label: 'Ours', value: 33.4 },
          { label: 'VRAM', value: 32.8 },
          { label: 'Exact', value: 30.2 },
          { label: 'Fcast', value: 23.1 },
          { label: 'Int8', value: 16.4 },
          { label: 'MXFP8', value: 15.3 },
        ],
      },
      {
        kind: 'bars',
        title: 'Kernel throughput',
        caption: 'TFLOPS on RTX 5060 Ti · higher is better',
        unit: 'TFLOPS',
        items: [
          { label: 'Attention · FA2', value: 44, display: '44', muted: true },
          { label: 'Attention · mine', value: 79, display: '79' },
        ],
      },
      {
        kind: 'bars',
        title: 'Coarse stage',
        caption: 'seconds · output hash-identical to upstream',
        unit: 's',
        items: [
          { label: 'Upstream', value: 11, display: '9.5–11', muted: true },
          { label: 'Bit-exact', value: 7.7, display: '7.7' },
        ],
      },
      {
        kind: 'bars',
        title: 'Clean-up',
        caption: 'seconds · upload → castable file, live site',
        unit: 's',
        items: [
          { label: 'First version', value: 9.8, display: '9.8', muted: true },
          { label: 'Now', value: 4.0, display: '4.0' },
        ],
      },
      {
        kind: 'bars',
        title: 'Volume after clean-up',
        caption: '% off the intact piece · lower is better',
        unit: '%',
        items: [
          { label: 'SDF wrap', value: 3.6, display: '+1.4–3.6', muted: true },
          { label: '3D U-Net', value: 0.04, display: '0.04' },
        ],
      },
      {
        kind: 'bars',
        title: 'Pinned host RAM',
        caption: 'GB · weight streaming, lower is better',
        unit: 'GB',
        items: [
          { label: 'Pinned copies', value: 12.6, display: '12.6', muted: true },
          { label: 'flashpack', value: 1.05, display: '1.05' },
        ],
      }],
      tags: ['Triton', 'Blackwell', 'Diffusion Transformers', 'Flow matching', 'Sparse voxels', '3D U-Net'],
      links: [{ label: 'Live', href: 'https://vemoxel.com' }],
    },
    {
      id: 'kernellens',
      index: '03',
      name: 'KernelLens',
      kicker: 'Compiler · Galiad Research',
      status: { label: 'v2.0.1 on PyPI' },
      period: 'Feb – Oct 2026',
      model: 'chip',
      headline: 'Any <code>@triton.jit</code> kernel, deployed in one call.',
      summary: 'Research kernels in, native TensorRT and ONNX Runtime plugins out. Bit-exact.',
      stats: [
        { value: '5.45×', label: 'vs torch.compile' },
        { value: '0.00e+00', label: 'max diff' },
        { value: '16/16', label: 'TensorRT conformance' },
        { value: '1,137→9', label: 'lines of code' },
      ],
      footnote: 'OPT rows: A100-SXM4-80GB, fp32 prefill at S=512, TensorRT plugin path vs torch.compile. Flash block: two-layer block with a custom flash kernel. Parity is vs native Triton on LLaMA 3 RMSNorm, Qwen 2.5 RoPE, Liger SwiGLU & cross-entropy and FP8/INT4 GEMM. Verified on TensorRT 10.14–11.3, A100 and RTX 5060 Ti. Full tables in the Zenodo paper.',
      charts: [{
        kind: 'bars',
        title: 'Speedup vs torch.compile',
        caption: 'TensorRT path',
        unit: '×',
        items: [
          { label: 'Flash block', value: 1.99, display: '1.99×' },
          { label: 'OPT-125M', value: 3.18, display: '3.18×' },
          { label: 'OPT-1.3B', value: 4.62, display: '4.62×' },
          { label: 'OPT-2.7B', value: 5.45, display: '5.45×' },
        ],
      }],
      flow: ['@triton.jit', 'PTX + SymInt grid', 'ONNX custom node', 'C++ plugin', 'TRT / ORT engine'],
      code: `import kernel_lens as kl

engine = kl.compile(
    model, sample,
    backends=["onnx", "tensorrt"],
    dynamic_shapes=True,
)`,
      tags: ['Compiler', 'TensorRT', 'ONNX Runtime', 'PTX', 'C++', 'Triton'],
      links: [
        { label: 'GitHub', href: 'https://github.com/Just1truc/kernel_lens' },
        { label: 'PyPI', href: 'https://pypi.org/project/kernel-lens/' },
        { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.23654641' },
        { label: 'Docs', href: 'https://just1truc.github.io/kernel_lens/' },
      ],
    },
  ] satisfies CaseStudy[],

  research: [
    {
      name: 'Saute',
      where: 'Tsinghua University · first author, with Timothé Zheng & Paul Laban',
      period: 'Jan – Jun 2025',
      summary: 'Every speaker gets a linear-attention memory. Global dialogue context, linear cost.',
      speakerDiagram: true,
      result: {
        kind: 'bars',
        title: 'MLM accuracy',
        caption: 'SODA',
        unit: '%',
        max: 100,
        items: [
          { label: 'Saute · 48M', value: 85.55, display: '85.55%' },
          { label: 'Transformer · 51M', value: 80.84, display: '80.84%', muted: true },
        ],
      },
      tags: ['Linear attention', 'Dialogue', 'Speaker memory', 'PyTorch'],
      links: [
        { label: 'Paper', href: 'https://github.com/user-attachments/files/20689695/SAUTE_Speaker_Aware_Utterance_Embedding_Unit.pdf' },
        { label: 'Code', href: 'https://github.com/tzhengtek/saute' },
        { label: 'Model', href: 'https://huggingface.co/JustinDuc/saute' },
      ],
    },
    {
      name: 'TreaT',
      where: 'Tsinghua University · first author, with Shani Kagan',
      period: 'Jan – Jun 2025',
      summary: 'Binary search over linear-attention summaries: O(log N) retrieval.',
      result: {
        kind: 'bars',
        title: 'Accuracy vs teacher',
        caption: 'depth 4',
        unit: '%',
        max: 100,
        items: [
          { label: 'RVS (ours)', value: 89.16, display: '89.16%' },
          { label: 'Bilinear', value: 71.26, display: '71.26%', muted: true },
        ],
      },
      treeDiagram: true,
      tags: ['Tree attention', 'Distillation', 'Retrieval'],
      links: [{ label: 'GitHub', href: 'https://github.com/Just1truc/treat' }],
    },
  ] satisfies Research[],

  repos: [
    {
      name: 'Abricot-Norminette',
      description: 'Style checker used by EPITECH students across promotions.',
      stars: 44,
      language: 'Python',
      href: 'https://github.com/Just1truc/Abricot-Norminette',
    },
    {
      name: 'dtorch',
      description: 'PyTorch’s module and autograd system, rebuilt from scratch.',
      stars: 12,
      language: 'Python',
      href: 'https://github.com/Just1truc/dtorch',
    },
    {
      name: 'kernel_lens',
      description: 'Deploy any research model right away.',
      stars: 8,
      language: 'C++',
      href: 'https://github.com/Just1truc/kernel_lens',
    },
    {
      name: 'excalidraw-latex-gen',
      description: 'Browser extension that renders LaTeX inside Excalidraw.',
      stars: 7,
      language: 'JavaScript',
      href: 'https://github.com/Just1truc/excalidraw-latex-gen',
    },
    {
      name: 'hecaton',
      description: 'Self-hosted GPU access for your own machines.',
      stars: 4,
      language: 'Python',
      href: 'https://github.com/Just1truc/hecaton',
    },
    {
      name: 'treat',
      description: 'Sub-quadratic tree attention research framework.',
      stars: 4,
      language: 'Python',
      href: 'https://github.com/Just1truc/treat',
    },
  ] satisfies Repo[],

  /** Career timeline, newest first. Dates and bullets from Resume_2027. */
  timeline: [
    {
      role: 'Full-Stack AI Developer',
      company: 'Vemoxel',
      start: 2025.92,
      note: '47.5 → 15.3 s',
      kind: 'work',
      place: 'Lyon, France',
      bullets: [
        'Cut image → 3D generation from <b>47.5 s to 15.3 s</b> median on 17 pieces: bit-exact fused Triton kernels on the structure stages, velocity forecasting and MXFP8 on the refiner; wrote an fp16-accumulate attention kernel (<b>79 vs 44 TFLOPS</b>).',
        'Replaced pinned host weight copies with flashpack disk → VRAM streaming: pinned RAM <b>12.6 → 1.05 GB</b>, which ended the out-of-memory crashes on the server, with peak VRAM held at <b>7.8 GB</b> on a 16 GB card.',
        'Quantized the text-to-image model to MXFP8: weights <b>7.77 → 4.01 GB</b>, a 1024² image <b>6.1 → 3.4 s</b>.',
        'Trained a 10.8 M-parameter 3D U-Net that rebuilds broken AI meshes as solid metal (held-out IoU <b>0.981</b>): clean-up in <b>4 s</b>, surface kept, volume within <b>0.04 %</b>.',
        'Shipped it as <b>vemoxel.com</b>: photo → castable STL in <b>17.8 s</b> median, <b>5.9×</b> faster than the open-source baseline, <b>17/17</b> closed and manifold, sized to <b>0.05 mm</b>.',
      ],
    },
    { role: 'Head of AI Research', company: 'Galiad', start: 2026.08, note: 'KernelLens', kind: 'work' },
    {
      role: 'AI Optimization Consultant',
      company: 'Audioshake',
      start: 2025.67,
      end: 2026.25,
      note: '2.5× throughput',
      kind: 'work',
      place: 'Remote (California)',
      bullets: [
        'Engineered high-throughput inference pipelines across TensorRT 10.x, OpenAI Triton, Helion, torch.compile and ONNX on NVIDIA H100 and A100.',
        'Authored custom Triton operators for audio source separation models, maximizing Tensor Core utilization to reduce VRAM bandwidth.',
        'Built transpilation frameworks bridging Python <code>@triton.jit</code> operators to ONNX Runtime (OrtCustomOp) and TensorRT C++ plugins: up to <b>2.5×</b> throughput over eager PyTorch.',
      ],
    },
    { role: 'Intern Teacher', company: 'EPITECH', start: 2025.67, end: 2026.17, note: '50+ students', kind: 'work' },
    {
      role: 'MSc Machine Learning',
      company: 'Tsinghua University',
      start: 2024.67,
      end: 2025.5,
      note: 'Saute · TreaT',
      kind: 'study',
      place: 'Beijing, China',
      detail: 'GPA 3.31/4 · Deep Learning, NLP, Algorithm Design, Big Data Systems, Quantitative Finance',
    },
    {
      role: 'AI Engineer',
      company: 'Wanadev',
      start: 2024.08,
      end: 2024.42,
      note: 'game balancing',
      kind: 'work',
      place: 'Lyon, France',
      bullets: [
        'Formulated game-balancing simulations and AI agent decision models for a commercial autobattler.',
        'Trained ViT models for fast battle-outcome prediction and anomaly detection with multinomial distributions, cutting balancing reports by <b>80%</b>.',
      ],
    },
    { role: 'Teacher', company: 'ISEG', start: 2024.0, end: 2024.25, kind: 'work' },
    {
      role: 'AI Full-Stack Developer',
      company: 'SNB Technologies',
      start: 2023.75,
      end: 2024.08,
      note: 'LLM chatbots',
      kind: 'work',
      place: 'Remote',
      bullets: [
        'Built admin tools and scalable analytics backends for enterprise conversational AI chatbots; fine-tuned LLMs with PEFT (LoRA).',
      ],
    },
    {
      role: 'ML Research Developer',
      company: 'POC',
      start: 2022.75,
      end: 2023.42,
      note: 'VQ-VAE',
      kind: 'work',
      place: 'Lyon, France',
      bullets: [
        'Led 6 months of research on VQ-VAE generative style transfer; partnered with Effiscience on neural-network feature interpretability.',
      ],
    },
    { role: 'Full-Stack Dev', company: 'Visiativ', start: 2022.42, end: 2023.0, kind: 'work' },
    {
      role: 'MSc Software Engineering',
      company: 'EPITECH',
      start: 2021.67,
      end: 2026.67,
      note: 'MSc · GPA 3.88/4',
      kind: 'study',
      place: 'Lyon, France',
      detail: 'GPA 3.88/4 · Software Engineering, Architecture and Systems',
    },
  ] satisfies Role[],

  award: {
    title: 'Pioneer Award 2024',
    detail: 'Chengdu80 International Fintech Hackathon, Tsinghua · a working fintech prototype in 80 hours',
    date: 'Oct 2024',
  },

  /** Content only the PDF résumé (src/pages/cv.astro) uses. */
  resume: {
    website: 'https://galiad-research.com',
    profile:
      'ML systems and kernel engineer with an MSc in Software Engineering (EPITECH) and an MSc in Machine Learning (Tsinghua). I make LLM and diffusion models train and serve faster with CUDA, OpenAI Triton, TensorRT and PyTorch-to-C++ compilation, and ship the custom GPU operators to production.',
    stats: [
      { value: '5.29×', label: 'MoE fine-tuning · Halo' },
      { value: '1,137→9', label: 'lines per kernel · KernelLens' },
      { value: '2.5×', label: 'inference · Audioshake' },
      { value: '+17.9%', label: 'accuracy · TreaT' },
    ],
    projects: [
      {
        name: 'Halo Competition',
        org: 'Team lead · White Circle · $400k',
        period: 'Dec 2026',
        metric: { value: '5.29×', label: 'Olala 7A1B SFT' },
        bullets: [
          'Led three training-throughput entries with identical rows, token IDs and losses: <b>1.79×</b> Nemotron 30B SFT on 8×H200 (geo-mean over 11 points), <b>5.29×</b> Olala 7A1B SFT.',
          'gpt-oss-20b tokenizer <b>21.94×</b> faster (built by teammate @masterfl0w), every token ID identical.',
        ],
      },
      {
        name: 'KernelLens: Triton-to-C++ compiler',
        org: 'Head of AI Research · Galiad',
        period: 'Feb – Oct 2026',
        metric: { value: '1.99×', label: 'attention block' },
        bullets: [
          'Open-source compiler turning <code>@triton.jit</code> kernels into native TensorRT (IPluginV2DynamicExt / IPluginV3) and ONNX Runtime (OrtCustomOp) C++ plugins via the CUDA Driver API.',
          'Per-kernel integration from <b>1,137 lines</b> of hand-written C++ to <b>9 lines</b> of Python, bit-exact (0.00e+00), <b>16/16</b> conformance on TensorRT 10.14–11.3, Blackwell and Ampere.',
          'TTFT nearly halved (7.85 → 4.14 ms); lowest prefill latency across OPT 125M–6.7B. On PyPI (kernel-lens 2.0.1); preprint on Zenodo, under review at MLSys 2027.',
        ],
      },
      {
        name: 'TreaT: tree attention',
        org: 'First author · Tsinghua',
        period: 'Jan – Jun 2025',
        metric: { value: '89.2%', label: 'depth 4 · +17.9%' },
        bullets: [
          'Binary memory-tree attention: O(N) hierarchical summaries and O(log N) content-adaptive routing instead of O(N²) dense comparisons.',
          'Data-driven gating (ReGLA-level at half the parameters) and reciprocal-value scoring: WikiText-2 distillation accuracy <b>+17.9%</b> at depth 4 (89.2% mean, 95.3% peak), <b>+12.1%</b> at depth 7.',
        ],
      },
      {
        name: 'Saute: speaker-aware utterance embeddings',
        org: 'First author · Tsinghua',
        period: 'Jan – Jun 2025',
        metric: { value: '85.6%', label: 'peak MLM · +4.7%' },
        bullets: [
          'Linear-attention Transformer with per-speaker outer-product memories: global dialogue context without quadratic cost.',
          'On 1.1M SODA dialogues, 3-layer Saute (48M) beat a 3-layer Transformer (51M) by <b>+2.2%</b> avg / <b>+4.7%</b> peak MLM accuracy.',
        ],
      },
    ] satisfies ResumeProject[],
    skills: [
      {
        group: 'Compilers & inference',
        items: ['CUDA C/C++', 'OpenAI Triton', 'TensorRT', 'ONNX Runtime', 'vLLM', 'torch.compile', 'PyTorch compiler', 'Liger-Kernels'],
      },
      {
        group: 'ML & architectures',
        items: ['PyTorch', 'Transformers', 'FlashAttention', 'PagedAttention', 'Linear & tree attention', 'KV-cache optimization', 'FP8 · INT8 · AWQ', 'FSDP', 'Distributed training', 'VQ-VAE'],
      },
      {
        group: 'Systems & infra',
        items: ['C/C++', 'Python', 'Linux', 'CMake', 'GCC/Clang', 'Concurrency', 'CPython', 'Docker', 'AWS', 'GitHub Actions'],
      },
    ],
  },
};
