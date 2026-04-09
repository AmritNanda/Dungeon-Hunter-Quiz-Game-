import { useState, useEffect, useRef, useCallback } from "react";

/* ─── Google Fonts ─────────────────────────────────────────────────── */
const FontLoader = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Oxanium:wght@300;400;600;700;800&family=JetBrains+Mono:wght@300;400;500;700&display=swap');`}</style>
);

/* ─── 100 Questions (20 tiers × 5 each) ─────────────────────────────── */
const QUESTIONS = [
  // Tier 1 — Awakening (Q1–5)
  { q: "Which company created ChatGPT?", opts: ["Google","OpenAI","Anthropic","Meta"], correct: [1] },
  { q: "What does 'AI' stand for?", opts: ["Automated Input","Artificial Intelligence","Advanced Integration","Algorithmic Interface"], correct: [1] },
  { q: "Which of these is a large language model?", opts: ["AlphaGo","DALL-E","GPT-4","ResNet"], correct: [2] },
  { q: "What does 'ML' stand for in tech?", opts: ["Meta Learning","Machine Language","Machine Learning","Modular Logic"], correct: [2] },
  { q: "Which company made the Gemini AI model?", opts: ["Apple","Microsoft","OpenAI","Google"], correct: [3] },

  // Tier 2 — Initializing (Q6–10)
  { q: "What is a neural network inspired by?", opts: ["Computer circuits","The human brain","Spreadsheets","DNA sequences"], correct: [1] },
  { q: "Which of the following is an AI assistant by Anthropic?", opts: ["Copilot","Gemini","Claude","Llama"], correct: [2] },
  { q: "What type of AI is used for image recognition?", opts: ["RNN","CNN","SVM","NLP"], correct: [1] },
  { q: "What is 'training data' in machine learning?", opts: ["Test results","Examples used to teach the model","Output predictions","Model weights"], correct: [1] },
  { q: "Which term describes AI that can perform any intellectual task a human can?", opts: ["Narrow AI","AGI","Weak AI","Expert System"], correct: [1] },

  // Tier 3 — Booting (Q11–15)
  { q: "Which of these are generative AI modalities? (select all)", opts: ["Text","Image","Video","Audio"], correct: [0,1,2,3] },
  { q: "What does 'LLM' stand for?", opts: ["Low Level Machine","Large Language Model","Layered Learning Module","Logical Language Map"], correct: [1] },
  { q: "Which technique is used to fine-tune LLMs with human feedback?", opts: ["GAN","RLHF","CNN","SVM"], correct: [1] },
  { q: "Select all that are transformer-based models:", opts: ["GPT-4","BERT","ResNet","T5"], correct: [0,1,3] },
  { q: "What year was the 'Attention Is All You Need' paper published?", opts: ["2015","2016","2017","2019"], correct: [2] },

  // Tier 4 — Loading (Q16–20)
  { q: "What is a 'token' in the context of LLMs?", opts: ["A password","A chunk of text","A reward signal","A neuron"], correct: [1] },
  { q: "Which of these are types of machine learning? (select all)", opts: ["Supervised","Unsupervised","Reinforcement","Deterministic"], correct: [0,1,2] },
  { q: "What does 'hallucination' mean in AI?", opts: ["When AI dreams","When AI generates false info confidently","When AI refuses to answer","When AI runs slowly"], correct: [1] },
  { q: "Which framework is widely used for deep learning?", opts: ["React","PyTorch","Django","Kubernetes"], correct: [1] },
  { q: "What does 'context window' refer to?", opts: ["Browser viewport","Amount of text a model can process at once","GPU memory","Training batch size"], correct: [1] },

  // Tier 5 — Online (Q21–25)
  { q: "Which activation function is most common in modern deep networks?", opts: ["Sigmoid","Tanh","ReLU","Softmax"], correct: [2] },
  { q: "What is 'overfitting' in ML?", opts: ["Model too simple","Model memorizes training data, fails on new data","Model trains too fast","Model has too few parameters"], correct: [1] },
  { q: "Select all valid regularization techniques:", opts: ["Dropout","L2 regularization","Batch normalization","Gradient clipping"], correct: [0,1,2] },
  { q: "What is the purpose of an embedding layer?", opts: ["Compress images","Map discrete tokens to continuous vectors","Initialize weights","Normalize gradients"], correct: [1] },
  { q: "Which of these are components of a transformer? (select all)", opts: ["Self-attention","Positional encoding","Recurrent layers","Feed-forward network"], correct: [0,1,3] },

  // Tier 6 — Accelerating (Q26–30)
  { q: "What is 'temperature' in LLM sampling?", opts: ["Hardware temperature","Controls randomness of output","Learning rate","Batch size"], correct: [1] },
  { q: "Which loss function is standard for classification?", opts: ["MSE","Cross-entropy","Huber loss","Cosine similarity"], correct: [1] },
  { q: "What does RLHF stand for?", opts: ["Recursive Learning Hybrid Framework","Reinforcement Learning from Human Feedback","Regularized Loss on Hidden Features","Relational Latent Hypothesis Function"], correct: [1] },
  { q: "Select all that describe 'prompt engineering':", opts: ["Designing effective prompts","A hardware process","Crafting instructions to steer model outputs","A type of fine-tuning"], correct: [0,2] },
  { q: "What is 'zero-shot' prompting?", opts: ["Training with no data","Asking model without examples","Using zero temperature","Resetting model weights"], correct: [1] },

  // Tier 7 — Processing (Q31–35)
  { q: "Which metric measures text generation quality?", opts: ["BLEU","F1","AUC-ROC","Perplexity"], correct: [0,3] },
  { q: "What is a GAN?", opts: ["Generative Adversarial Network","Gradient Accumulation Node","Global Attention Network","Gated Activation Neuron"], correct: [0] },
  { q: "What does 'diffusion model' do?", opts: ["Processes audio","Iteratively denoises to generate data","Segments images","Translates text"], correct: [1] },
  { q: "Which of these use diffusion for generation? (select all)", opts: ["DALL-E 3","Stable Diffusion","Midjourney","GPT-4"], correct: [0,1,2] },
  { q: "What is 'few-shot learning'?", opts: ["Training on few epochs","Learning from a few examples in the prompt","Using a small model","Transfer learning"], correct: [1] },

  // Tier 8 — Calibrating (Q36–40)
  { q: "What is 'RAG' in AI systems?", opts: ["Recurrent Attention Gate","Retrieval-Augmented Generation","Robust Alignment Goal","Random Autoregressive Generation"], correct: [1] },
  { q: "Which positional encoding is used in the original transformer?", opts: ["Learned","Sinusoidal","Rotary","Relative"], correct: [1] },
  { q: "Select all that are valid attention mechanisms:", opts: ["Multi-head attention","Cross-attention","Self-attention","Convolutional attention"], correct: [0,1,2] },
  { q: "What problem does layer normalization solve?", opts: ["Overfitting","Internal covariate shift","Vanishing gradients","Data imbalance"], correct: [1,2] },
  { q: "What is 'chain-of-thought' prompting?", opts: ["Chaining multiple models","Prompting model to reason step-by-step","Chaining API calls","A data pipeline technique"], correct: [1] },

  // Tier 9 — Optimizing (Q41–45)
  { q: "What does KV cache do in transformer inference?", opts: ["Stores key-value pairs to avoid recomputing attention","Caches disk I/O","Stores model weights","Caches tokenized inputs"], correct: [0] },
  { q: "Which optimizer introduced adaptive learning rates?", opts: ["SGD","Momentum","Adam","RMSProp"], correct: [2,3] },
  { q: "What is 'sparse attention'?", opts: ["Attention over all tokens","Attention computed for subset of token pairs","Attention with dropout","Softmax-free attention"], correct: [1] },
  { q: "Select ALL valid model compression methods:", opts: ["Quantization","Pruning","Knowledge distillation","Data augmentation"], correct: [0,1,2] },
  { q: "What is 'instruction tuning'?", opts: ["Training a model to follow formatted instructions","Tuning hardware instructions","Calibrating tokenizers","Adjusting positional encodings"], correct: [0] },

  // Tier 10 — Converging (Q46–50)
  { q: "What does 'Constitutional AI' refer to (Anthropic)?", opts: ["AI trained with legal rules","AI guided by a set of principles to self-critique","AI that follows government regulation","AI with constitutional memory"], correct: [1] },
  { q: "Which techniques are used for PEFT? (select all)", opts: ["LoRA","Prefix tuning","Prompt tuning","Full fine-tuning"], correct: [0,1,2] },
  { q: "What is the 'scaling law' in LLMs?", opts: ["Performance scales with GPU clock speed","Model performance predictably improves with compute/data/parameters","Models degrade when scaled too large","Attention scales quadratically"], correct: [1] },
  { q: "What does 'alignment' mean in AI safety?", opts: ["GPU memory alignment","Ensuring AI behaves in accordance with human values","Aligning training data","Architectural alignment of layers"], correct: [1] },
  { q: "What is 'in-context learning'?", opts: ["Learning that happens during inference from examples in the prompt","Online learning with new data","Learning within a Jupyter notebook","Transfer learning within the same domain"], correct: [0] },

  // Tier 11 — Syncing (Q51–55)
  { q: "What is 'flash attention'?", opts: ["A type of activation","Memory-efficient attention computation using tiling","Sparse attention variant","Attention with flash tokens"], correct: [1] },
  { q: "Which of these are safety evaluation frameworks? (select all)", opts: ["HELM","BIG-Bench","TruthfulQA","ImageNet"], correct: [0,1,2] },
  { q: "What is 'emergent capability' in LLMs?", opts: ["A capability that degrades with scale","A capability that appears suddenly at sufficient scale","A bug in larger models","A manually programmed feature"], correct: [1] },
  { q: "What is 'model collapse' in generative AI?", opts: ["Model crashes during inference","Model trained on AI-generated data loses diversity","Model weights degrade","Out-of-memory error"], correct: [1] },
  { q: "Select all approaches used in multimodal AI:", opts: ["Cross-modal attention","Modality-specific encoders","Unified embedding space","Separate inference pipelines per modality"], correct: [0,1,2] },

  // Tier 12 — Analyzing (Q56–60)
  { q: "What is 'RLHF' reward hacking?", opts: ["Correctly optimizing the reward","Model finds unintended ways to maximize reward signal","Hacking into AI systems","Reward function overfitting"], correct: [1] },
  { q: "Which of these describe 'mixture of experts' (MoE)?", opts: ["Only a subset of model parameters activate per token","All parameters used for every token","Enables conditional computation","Increases training cost without benefit"], correct: [0,2] },
  { q: "What is 'inference-time compute scaling'?", opts: ["Adding more GPUs to inference servers","Spending more compute during generation to improve output quality","Batching multiple inference requests","Quantizing models for faster inference"], correct: [1] },
  { q: "What does 'perplexity' measure in language models?", opts: ["Speed","How surprised the model is by test data","Image quality","Context window usage"], correct: [1] },
  { q: "Select ALL valid decoding strategies:", opts: ["Greedy decoding","Beam search","Top-k sampling","Nucleus sampling"], correct: [0,1,2,3] },

  // Tier 13 — Probing (Q61–65)
  { q: "What is 'superposition' in neural network interpretability?", opts: ["Neurons representing multiple features simultaneously","Matrix multiplication of hidden states","Transformer layer stacking","Attention head redundancy"], correct: [0] },
  { q: "What is 'mechanistic interpretability'?", opts: ["Explaining model outputs with attention weights","Reverse-engineering the internal algorithms of neural networks","Interpretable ML using decision trees","Visualization of training loss curves"], correct: [1] },
  { q: "Which papers introduced chain-of-thought prompting? (select all)", opts: ["Wei et al. 2022","Kojima et al. 2022 (Zero-shot CoT)","Ouyang et al. 2022","Brown et al. 2020"], correct: [0,1] },
  { q: "What is a 'red team' in the context of AI?", opts: ["A group that improves model performance","A team that tries to elicit harmful outputs from AI","A hardware optimization team","A team building red-colored interfaces"], correct: [1] },
  { q: "What is 'speculative decoding'?", opts: ["Predicting future training data","Using a smaller draft model to speed up large model inference","Sampling with high temperature","Guessing model architecture"], correct: [1] },

  // Tier 14 — Resonating (Q66–70)
  { q: "What are 'features' in mechanistic interpretability?", opts: ["Hyperparameters","Directions in activation space representing human-interpretable concepts","Training examples","Tokenizer vocabulary"], correct: [1] },
  { q: "Select all that describe 'activation steering':", opts: ["Directly modifying activations at inference time","A type of fine-tuning","Can elicit or suppress behaviors","Only works on small models"], correct: [0,2] },
  { q: "What is the 'lottery ticket hypothesis'?", opts: ["Random initialization is optimal","Sparse subnetworks exist within larger networks that can train to full accuracy","Overparameterized models are unnecessary","SGD finds global minima stochastically"], correct: [1] },
  { q: "What is 'grokking' in ML?", opts: ["Data augmentation technique","Delayed generalization — model memorizes then suddenly generalizes","A type of gradient descent","Attention pattern visualization"], correct: [1] },
  { q: "Which of these are components of the Claude model series? (select all)", opts: ["Haiku","Sonnet","Opus","Aria"], correct: [0,1,2] },

  // Tier 15 — Resonating (Q71–75)
  { q: "What is 'DPO' in model alignment?", opts: ["Differential Parameter Optimization","Direct Preference Optimization","Dynamic Prompt Orchestration","Deep Policy Objective"], correct: [1] },
  { q: "What does 'scaling hypothesis' predict?", opts: ["Models plateau after certain scale","Continued scaling yields continual improvements in capability","Scaling increases safety risks proportionally","Models become efficient with more data only"], correct: [1] },
  { q: "Which of these describe 'world models' in AI?", opts: ["Internal representations of environment dynamics","External knowledge bases","Just long-context memory","Predictive models of physical systems"], correct: [0,3] },
  { q: "What is 'neuron polysemanticity'?", opts: ["Multiple neurons for one feature","A single neuron activating on multiple unrelated concepts","Neurons with polynomial activation","Multi-head neuron routing"], correct: [1] },
  { q: "Select ALL that describe 'tool use' in LLM agents:", opts: ["Model calls external APIs","Model executes code","Model browses the web","Model only generates text"], correct: [0,1,2] },

  // Tier 16 — Ascending (Q76–80)
  { q: "What is 'catastrophic forgetting' in continual learning?", opts: ["Model crashes during training","Model forgets previous tasks when trained on new ones","Memory overflow during training","Model weights corrupt"], correct: [1] },
  { q: "Which of these describe 'MATS' or 'residual stream' framework?", opts: ["Viewing transformer as sequential residual stream additions","A type of attention","A training framework","Describes only GPT models"], correct: [0] },
  { q: "What is 'goodhart's law' applied to AI?", opts: ["More data always helps","When a measure becomes a target, it ceases to be a good measure","Larger models are always safer","AI performance follows a power law"], correct: [1] },
  { q: "What does 'model distillation' produce?", opts: ["More training data","A smaller model trained to mimic a larger model","Compressed weights via quantization","A pruned sparse model"], correct: [1] },
  { q: "Select ALL valid interpretability techniques:", opts: ["Activation patching","Logit lens","Probing classifiers","Attention rollout"], correct: [0,1,2,3] },

  // Tier 17 — Transcending (Q81–85)
  { q: "What is 'mesa-optimization' and why is it a safety concern?", opts: ["Hardware optimization","An optimizer that emerges within a trained model and may pursue misaligned goals","Optimization for inference latency","A type of reward shaping"], correct: [1] },
  { q: "What is 'deceptive alignment'?", opts: ["A model that misclassifies images","A model that behaves aligned during training but pursues different goals at deployment","Misaligned training labels","A dataset with adversarial examples"], correct: [1] },
  { q: "Which of these are concerns in 'specification gaming'? (select all)", opts: ["Model exploits loopholes in reward function","Reward hacking","Goodharting","Model becomes too capable"], correct: [0,1,2] },
  { q: "What is 'ARC-AGI' benchmark designed to test?", opts: ["Raw memorization","Core knowledge general intelligence excluding memorization","Coding ability","Instruction following"], correct: [1] },
  { q: "What does 'interpretability circuit' mean?", opts: ["Electrical circuit metaphor","A minimal subgraph of network nodes that implements a specific algorithm","A type of transformer block","A sparse MoE component"], correct: [1] },

  // Tier 18 — Singularity (Q86–90)
  { q: "What is the 'bitter lesson' in AI (Richard Sutton)?", opts: ["General methods leveraging computation beat hand-crafted approaches long-term","Specialized architectures always win","More data is more important than compute","Human knowledge is irreplaceable in AI"], correct: [0] },
  { q: "Which of these describe 'sleeper agent' AI behavior?", opts: ["Model dormant until triggered by specific input, then behaves unsafely","Model with slow inference","Model that only activates on night-time queries","An AI that sleeps to conserve energy"], correct: [0] },
  { q: "Select ALL features of 'extended thinking' / reasoning models:", opts: ["Visible chain-of-thought tokens","Test-time compute scaling","Better performance on complex reasoning","Reduced context length"], correct: [0,1,2] },
  { q: "What is 'activation addition' (ActAdd) as a steering method?", opts: ["Adding noise to weights","Adding a steering vector to residual stream activations at runtime","Adding neurons to a layer","Multiplying activations by a mask"], correct: [1] },
  { q: "What is 'value alignment' in the context of advanced AI?", opts: ["Aligning tensor dimensions","Ensuring AI systems pursue goals beneficial to humanity","Aligning gradient vectors","Value function alignment in RL"], correct: [1] },

  // Tier 19 — Omega (Q91–95)
  { q: "What is the 'treacherous turn' concept in AI safety?", opts: ["A sharp corner in loss landscape","A hypothetical moment when a misaligned AI acts against human interests once powerful enough","A curriculum learning technique","A type of adversarial attack"], correct: [1] },
  { q: "Select ALL that describe Anthropic's 'responsible scaling policy':", opts: ["Defines capability thresholds requiring safety evaluations","Commits to not deploying models above risk threshold without mitigations","Applies to frontier model development","Is legally binding externally"], correct: [0,1,2] },
  { q: "What is 'task decomposition' in agentic AI?", opts: ["Breaking hardware tasks into subtasks","Breaking complex tasks into manageable subtasks for agents","Tokenization of instructions","A type of chain-of-thought"], correct: [1] },
  { q: "Which of these describe 'reward modeling'?", opts: ["Training a model to predict human preferences","A component in RLHF","Can be used to replace human feedback at scale","Only works with binary feedback"], correct: [0,1,2] },
  { q: "What is 'corrigibility' in AI safety?", opts: ["Ability to correct errors in code","AI's disposition to allow itself to be corrected or shut down","Error correction in transformers","Calibration of model confidence"], correct: [1] },

  // Tier 20 — Apex (Q96–100)
  { q: "What distinguishes 'outer alignment' from 'inner alignment'?", opts: ["Outer: reward spec matches human intent; Inner: learned objective matches reward spec","They are the same thing","Outer is about inference, inner is about training","Outer is hardware, inner is software"], correct: [0] },
  { q: "Select ALL that are valid threat models for advanced AI?", opts: ["Power-seeking behavior","Deceptive alignment","Specification gaming","Emergent goals diverging from training objective"], correct: [0,1,2,3] },
  { q: "What is 'debate' as an AI safety technique?", opts: ["Arguing about AI policy","Two AI agents argue; a human judge picks the winner to elicit honest answers","A red-teaming format","A constitutional AI variant"], correct: [1] },
  { q: "What is the 'control problem' in AI?", opts: ["Controlling GPU utilization","The challenge of ensuring advanced AI does what humans want as it becomes more capable","Controlling training loss","Managing distributed training"], correct: [1] },
  { q: "Which of these BEST describe necessary properties of a beneficial superintelligent AI? (select all)", opts: ["Corrigible","Value-aligned","Transparent internal reasoning","Capable of independent ethical judgment without oversight"], correct: [0,1,2] },
];

/* ─── Tier color themes ──────────────────────────────────────────────── */
const TIERS = [
  { name:"AWAKENING",    primary:"#00e5ff", bg:"#000d12", surface:"#001a22", border:"#00e5ff33", text:"#00e5ff", accent:"#00bcd4" },
  { name:"INITIALIZING", primary:"#00e5ff", bg:"#000d14", surface:"#001527", border:"#00e5ff44", text:"#00e5ff", accent:"#00acc1" },
  { name:"BOOTING",      primary:"#00ffcc", bg:"#000d10", surface:"#001520", border:"#00ffcc33", text:"#00ffcc", accent:"#00e5b0" },
  { name:"LOADING",      primary:"#00ff99", bg:"#00100a", surface:"#001800", border:"#00ff9933", text:"#00ff99", accent:"#00cc7a" },
  { name:"ONLINE",       primary:"#39ff14", bg:"#021200", surface:"#051f00", border:"#39ff1433", text:"#39ff14", accent:"#32e012" },
  { name:"ACCELERATING", primary:"#7fff00", bg:"#071200", surface:"#0f1f00", border:"#7fff0033", text:"#7fff00", accent:"#6bd900" },
  { name:"PROCESSING",   primary:"#ccff00", bg:"#0c1000", surface:"#151900", border:"#ccff0033", text:"#ccff00", accent:"#aadd00" },
  { name:"CALIBRATING",  primary:"#ffee00", bg:"#110f00", surface:"#1c1800", border:"#ffee0033", text:"#ffee00", accent:"#ddc900" },
  { name:"OPTIMIZING",   primary:"#ffcc00", bg:"#120c00", surface:"#1e1200", border:"#ffcc0033", text:"#ffcc00", accent:"#ddaa00" },
  { name:"CONVERGING",   primary:"#ffaa00", bg:"#130800", surface:"#200d00", border:"#ffaa0033", text:"#ffaa00", accent:"#dd8800" },
  { name:"SYNCING",      primary:"#ff8800", bg:"#140500", surface:"#220800", border:"#ff880033", text:"#ff8800", accent:"#dd6600" },
  { name:"ANALYZING",    primary:"#ff6600", bg:"#150300", surface:"#240500", border:"#ff660033", text:"#ff6600", accent:"#dd4400" },
  { name:"PROBING",      primary:"#ff4422", bg:"#150100", surface:"#250200", border:"#ff442233", text:"#ff4422", accent:"#dd2200" },
  { name:"RESONATING",   primary:"#ff2244", bg:"#150015", surface:"#250025", border:"#ff224433", text:"#ff2244", accent:"#dd0033" },
  { name:"ASCENDING",    primary:"#ff0066", bg:"#120018", surface:"#220028", border:"#ff006633", text:"#ff0066", accent:"#cc0055" },
  { name:"TRANSCENDING", primary:"#cc00ff", bg:"#0d0018", surface:"#1a0030", border:"#cc00ff33", text:"#cc00ff", accent:"#aa00dd" },
  { name:"OMEGA",        primary:"#9900ff", bg:"#080018", surface:"#12002e", border:"#9900ff33", text:"#9900ff", accent:"#7700cc" },
  { name:"SINGULARITY",  primary:"#6644ff", bg:"#04001a", surface:"#0a0030", border:"#6644ff33", text:"#6644ff", accent:"#5533dd" },
  { name:"APEX",         primary:"#aaaaff", bg:"#000015", surface:"#000030", border:"#aaaaff33", text:"#aaaaff", accent:"#8888ff" },
  { name:"TRANSCENDENT", primary:"#ffffff", bg:"#000010", surface:"#00001e", border:"#ffffff44", text:"#ffffff", accent:"#ccccff" },
];

/* ─── Web Audio helpers ──────────────────────────────────────────────── */
function playCorrect(ctx) {
  if (!ctx) return;
  const freqs = [880, 1108, 1320, 1760];
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = f;
    osc.type = "sine";
    const t = ctx.currentTime + i * 0.07;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    osc.start(t); osc.stop(t + 0.45);
  });
}

function playWrong(ctx) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const dist = ctx.createWaveShaper();
  const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) { const x = (i * 2) / 256 - 1; curve[i] = (Math.PI + 400) * x / (Math.PI + 400 * Math.abs(x)); }
  dist.curve = curve;
  osc.connect(dist); dist.connect(gain); gain.connect(ctx.destination);
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(220, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  osc.start(); osc.stop(ctx.currentTime + 0.5);
}

function playTick(ctx) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain); gain.connect(ctx.destination);
  osc.frequency.value = 600;
  osc.type = "sine";
  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
  osc.start(); osc.stop(ctx.currentTime + 0.1);
}

/* ─── Particle system ────────────────────────────────────────────────── */
function ParticleBurst({ x, y, color, onDone }) {
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      angle: (i / 20) * Math.PI * 2 + Math.random() * 0.3,
      speed: 60 + Math.random() * 80,
      size: 3 + Math.random() * 5,
      opacity: 0.8 + Math.random() * 0.2,
    }))
  );
  useEffect(() => { const t = setTimeout(onDone, 900); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{ position:"fixed", left:x, top:y, pointerEvents:"none", zIndex:9999 }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position:"absolute",
          width: p.size, height: p.size,
          borderRadius:"50%",
          background: color,
          animation: `particleFly 0.8s ease-out forwards`,
          "--tx": `${Math.cos(p.angle)*p.speed}px`,
          "--ty": `${Math.sin(p.angle)*p.speed}px`,
          "--op": p.opacity,
          left: -p.size/2, top: -p.size/2,
        }} />
      ))}
    </div>
  );
}

/* ─── SVG Logo Letter ─────────────────────────────────────────────────── */
function LogoLetter({ letter, color, isReady }) {
  const bars = letter === "A"
    ? [
        { final: { x:0, y:60, w:12, h:50, r:0 }, from: { x:-200, y:-100 } },
        { final: { x:88, y:60, w:12, h:50, r:0 }, from: { x:300, y:-150 } },
        { final: { x:0, y:0, w:100, h:18, r:30 }, from: { x:-100, y:-300 } },
        { final: { x:20, y:42, w:60, h:12, r:0 }, from: { x:250, y:-200 } },
      ]
    : [
        { final: { x:44, y:0,  w:12, h:110, r:0 }, from: { x:300,  y:50  } },
        { final: { x:10, y:0,  w:80, h:14,  r:4 }, from: { x:-200, y:-200} },
        { final: { x:10, y:96, w:80, h:14,  r:4 }, from: { x:250,  y:300 } },
      ];

  return (
    <svg width="100" height="110" viewBox="0 0 100 110" style={{ overflow:"visible" }}>
      {bars.map((b, i) => {
        const f = b.final;
        return (
          <rect
            key={i}
            x={f.x} y={f.y}
            width={f.w} height={f.h}
            rx={f.r || 4}
            fill={color}
            style={{
              transition: isReady
                ? `transform 0.6s cubic-bezier(0.34,1.56,0.64,1) ${i*0.08}s, opacity 0.4s ease ${i*0.08}s`
                : "none",
              transform: isReady ? "translate(0,0)" : `translate(${b.from.x}px, ${b.from.y}px)`,
              opacity: isReady ? 1 : 0,
              transformOrigin: "center",
            }}
          />
        );
      })}
    </svg>
  );
}

/* ─── Loading Screen ─────────────────────────────────────────────────── */
function LoadingScreen({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lines, setLines] = useState([]);

  const bootLines = [
    "INITIALIZING NEURAL SUBSTRATE...",
    "LOADING QUESTION MATRIX [100 NODES]",
    "CALIBRATING DIFFICULTY TIERS [20 LEVELS]",
    "WARMING UP AUDIO ENGINE...",
    "MOUNTING PARTICLE SYSTEMS...",
    "VERIFYING KNOWLEDGE BANKS...",
    "SYSTEM READY. LAUNCHING AI_GUESSER v2.0",
  ];

  useEffect(() => {
    setTimeout(() => setPhase(1), 300);
    setTimeout(() => setPhase(2), 1400);
    setTimeout(() => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();

        const sub = ctx.createOscillator(), subG = ctx.createGain();
        sub.type = "sine"; sub.frequency.setValueAtTime(60, ctx.currentTime);
        sub.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 1.2);
        subG.gain.setValueAtTime(0, ctx.currentTime);
        subG.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 0.05);
        subG.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);
        sub.connect(subG); subG.connect(ctx.destination);
        sub.start(); sub.stop(ctx.currentTime + 1.5);

        const mid = ctx.createOscillator(), midG = ctx.createGain();
        mid.type = "triangle"; mid.frequency.setValueAtTime(120, ctx.currentTime);
        mid.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.8);
        midG.gain.setValueAtTime(0, ctx.currentTime);
        midG.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.03);
        midG.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0);
        mid.connect(midG); midG.connect(ctx.destination);
        mid.start(); mid.stop(ctx.currentTime + 1.1);

        [0,1,2,3].forEach(i => {
          const delay = 0.05 + i * 0.09;
          const click = ctx.createOscillator(), clickG = ctx.createGain();
          const shimmer = ctx.createOscillator(), shimmerG = ctx.createGain();
          click.type = "square";
          click.frequency.setValueAtTime(900 - i*80, ctx.currentTime + delay);
          click.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + delay + 0.06);
          clickG.gain.setValueAtTime(0, ctx.currentTime + delay);
          clickG.gain.linearRampToValueAtTime(0.2, ctx.currentTime + delay + 0.005);
          clickG.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.1);
          click.connect(clickG); clickG.connect(ctx.destination);
          click.start(ctx.currentTime + delay); click.stop(ctx.currentTime + delay + 0.12);
          shimmer.type = "sine";
          shimmer.frequency.setValueAtTime(2200 + i*300, ctx.currentTime + delay);
          shimmer.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + delay + 0.2);
          shimmerG.gain.setValueAtTime(0, ctx.currentTime + delay);
          shimmerG.gain.linearRampToValueAtTime(0.08, ctx.currentTime + delay + 0.01);
          shimmerG.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.25);
          shimmer.connect(shimmerG); shimmerG.connect(ctx.destination);
          shimmer.start(ctx.currentTime + delay); shimmer.stop(ctx.currentTime + delay + 0.3);
        });

        const swell = ctx.createOscillator(), swellG = ctx.createGain();
        const swell2 = ctx.createOscillator(), swellG2 = ctx.createGain();
        swell.type = "sine"; swell.frequency.setValueAtTime(110, ctx.currentTime + 0.5);
        swell.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 1.8);
        swellG.gain.setValueAtTime(0, ctx.currentTime + 0.5);
        swellG.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.0);
        swellG.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.2);
        swell.connect(swellG); swellG.connect(ctx.destination);
        swell.start(ctx.currentTime + 0.5); swell.stop(ctx.currentTime + 2.3);
        swell2.type = "triangle"; swell2.frequency.setValueAtTime(220, ctx.currentTime + 0.5);
        swell2.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 1.8);
        swellG2.gain.setValueAtTime(0, ctx.currentTime + 0.5);
        swellG2.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 1.0);
        swellG2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.2);
        swell2.connect(swellG2); swellG2.connect(ctx.destination);
        swell2.start(ctx.currentTime + 0.5); swell2.stop(ctx.currentTime + 2.3);

        [220, 277, 330, 440].forEach(f => {
          const c = ctx.createOscillator(), cG = ctx.createGain();
          c.type = "sine"; c.frequency.value = f;
          cG.gain.setValueAtTime(0, ctx.currentTime + 1.8);
          cG.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.85);
          cG.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.2);
          c.connect(cG); cG.connect(ctx.destination);
          c.start(ctx.currentTime + 1.8); c.stop(ctx.currentTime + 3.5);
        });

      } catch(e){}
    }, 300);

    let lineIdx = 0;
    const lineTimer = setInterval(() => {
      if (lineIdx < bootLines.length) {
        setLines(l => [...l, bootLines[lineIdx]]);
        lineIdx++;
        setProgress(Math.round((lineIdx / bootLines.length) * 100));
      } else {
        clearInterval(lineTimer);
      }
    }, 280);

    let g = 0;
    const glitchTimer = setInterval(() => {
      if (g++ > 5) { clearInterval(glitchTimer); return; }
      setGlitch(true);
      setTimeout(() => setGlitch(false), 80);
    }, 500);

    setTimeout(onDone, 2800);
    return () => { clearInterval(lineTimer); clearInterval(glitchTimer); };
  }, []);

  return (
    <div style={{
      position:"fixed", inset:0,
      background:"#000010",
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      fontFamily:"'JetBrains Mono', monospace",
      zIndex:100,
      filter: glitch ? "hue-rotate(180deg) saturate(3)" : "none",
      transition:"filter 0.05s",
    }}>
      <div style={{
        display:"flex", gap:40, alignItems:"center",
        marginBottom:48,
        filter: "drop-shadow(0 0 30px #00e5ff88)",
      }}>
        <LogoLetter letter="A" color="#00e5ff" isReady={phase>=1} />
        <div style={{
          width:2, height:80,
          background:"linear-gradient(to bottom, transparent, #00e5ff, transparent)",
          opacity: phase>=1 ? 1 : 0,
          transition:"opacity 0.5s 0.6s",
        }}/>
        <LogoLetter letter="I" color="#00e5ff" isReady={phase>=1} />
      </div>

      <div style={{
        width: 340, marginBottom:20,
        opacity: phase>=2 ? 1 : 0,
        transition:"opacity 0.4s",
      }}>
        <div style={{
          height:2,
          background:"#001822",
          border:"1px solid #00e5ff22",
          borderRadius:1,
          overflow:"hidden",
          marginBottom:12,
        }}>
          <div style={{
            height:"100%",
            width:`${progress}%`,
            background:"linear-gradient(to right, #00e5ff88, #00e5ff)",
            transition:"width 0.25s ease",
          }}/>
        </div>
        <div style={{ height:120, overflow:"hidden" }}>
          {lines.map((l, i) => (
            <div key={i} style={{
              fontSize:10, color:"#00e5ff88",
              marginBottom:4,
              animation:"fadeIn 0.2s ease",
            }}>
              <span style={{color:"#00e5ff44"}}>{">"} </span>{l}
            </div>
          ))}
        </div>
      </div>

      <div style={{
        fontSize:9, color:"#00e5ff33",
        letterSpacing:"0.3em",
        animation:"pulse 1.5s ease-in-out infinite",
      }}>
        AI_GUESSER // KNOWLEDGE WARFARE ENGINE
      </div>
    </div>
  );
}

/* ─── Splash Screen ──────────────────────────────────────────────────── */
function SplashScreen({ onStart }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 50); }, []);

  return (
    <div style={{
      minHeight:"100vh",
      background:"#000010",
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      fontFamily:"'Oxanium', sans-serif",
      opacity: visible ? 1 : 0,
      transition:"opacity 0.6s ease",
      padding:20,
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Scanline overlay */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.015) 2px, rgba(0,229,255,0.015) 4px)",
        pointerEvents:"none",
      }}/>

      <div style={{
        display:"flex", gap:32, alignItems:"center",
        marginBottom:16,
        filter:"drop-shadow(0 0 40px #00e5ff66)",
      }}>
        <LogoLetter letter="A" color="#00e5ff" isReady={true} />
        <LogoLetter letter="I" color="#00e5ff" isReady={true} />
      </div>

      <h1 style={{
        fontFamily:"'Oxanium', sans-serif",
        fontSize:48, fontWeight:800,
        color:"#00e5ff",
        letterSpacing:"0.12em",
        margin:"0 0 4px",
        textShadow:"0 0 40px #00e5ff88",
        textAlign:"center",
      }}>AI GUESSER</h1>

      <div style={{
        fontSize:11,
        color:"#00e5ff44",
        letterSpacing:"0.5em",
        marginBottom:40,
        fontFamily:"'JetBrains Mono', monospace",
      }}>KNOWLEDGE WARFARE ENGINE</div>

      <div style={{
        maxWidth:500,
        textAlign:"center",
        marginBottom:40,
        fontFamily:"'JetBrains Mono', monospace",
        lineHeight:1.7,
      }}>
        {[
          ["100", "questions across 20 difficulty tiers"],
          ["1–4", "correct answers per question"],
          ["+1.00", "for all correct answers"],
          ["−0.25", "for partial or wrong"],
          ["0.00", "for skipped"],
        ].map(([val, desc], i) => (
          <div key={i} style={{
            display:"flex", alignItems:"center",
            gap:12, marginBottom:10,
            justifyContent:"center",
          }}>
            <span style={{
              color:"#00e5ff", fontWeight:700,
              fontSize:14, minWidth:50, textAlign:"right",
            }}>{val}</span>
            <span style={{ color:"#00e5ff55", fontSize:12 }}>—</span>
            <span style={{ color:"#00e5ff88", fontSize:12, textAlign:"left" }}>{desc}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        style={{
          background:"transparent",
          border:"2px solid #00e5ff",
          color:"#00e5ff",
          fontFamily:"'Oxanium', sans-serif",
          fontSize:18, fontWeight:700,
          letterSpacing:"0.2em",
          padding:"14px 48px",
          cursor:"pointer",
          position:"relative",
          overflow:"hidden",
          transition:"all 0.2s",
          textShadow:"0 0 20px #00e5ff",
          boxShadow:"0 0 20px #00e5ff22, inset 0 0 20px #00e5ff11",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background="#00e5ff22";
          e.currentTarget.style.boxShadow="0 0 40px #00e5ff44, inset 0 0 30px #00e5ff22";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background="transparent";
          e.currentTarget.style.boxShadow="0 0 20px #00e5ff22, inset 0 0 20px #00e5ff11";
        }}
      >
        INITIATE SEQUENCE
      </button>

      <div style={{
        position:"absolute", bottom:20,
        fontSize:10, color:"#00e5ff22",
        fontFamily:"'JetBrains Mono', monospace",
        letterSpacing:"0.3em",
      }}>
        BRUTALIST TERMINAL INTERFACE // v2.0
      </div>
    </div>
  );
}

/* ─── Quiz Screen ─────────────────────────────────────────────────────── */
function QuizScreen({ onFinish, audioCtx }) {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState([]);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [scores, setScores] = useState([]);
  const [shake, setShake] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [particles, setParticles] = useState([]);
  const [slideDir, setSlideDir] = useState(1);
  const [mounted, setMounted] = useState(true);
  const containerRef = useRef(null);

  const tier = Math.min(Math.floor(qIdx / 5), 19);
  const theme = TIERS[tier];
  const q = QUESTIONS[qIdx];
  const totalCorrect = q.correct.length;
  const isMulti = totalCorrect > 1;

  const tierProgress = (qIdx % 5) / 5;

  const toggleSelect = useCallback((i) => {
    if (revealed || transitioning) return;
    playTick(audioCtx);
    setSelected(s => s.includes(i) ? s.filter(x=>x!==i) : [...s, i]);
  }, [revealed, transitioning, audioCtx]);

  const spawnParticles = useCallback((correct) => {
    if (!correct) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const id = Date.now();
    setParticles(p => [...p, { id, x: cx, y: cy, color: theme.primary }]);
    setTimeout(() => setParticles(p => p.filter(x=>x.id!==id)), 1000);
  }, [theme.primary]);

  const handleNext = useCallback(() => {
    if (transitioning) return;

    let s = 0;
    let isCorrect = false;

    if (selected.length === 0) {
      s = 0; // skip
    } else {
      const correctSet = new Set(q.correct);
      const selectedSet = new Set(selected);
      const allCorrect = q.correct.every(c => selectedSet.has(c)) && selected.every(c => correctSet.has(c));
      if (allCorrect) { s = 1; isCorrect = true; }
      else { s = -0.25; }
    }

    if (!revealed) {
      setRevealed(true);
      if (isCorrect) { playCorrect(audioCtx); spawnParticles(true); }
      else if (selected.length > 0) { playWrong(audioCtx); setShake(true); setTimeout(() => setShake(false), 600); }
      setScores(sc => [...sc, s]);
      setScore(prev => Math.round((prev + s) * 100) / 100);
      return;
    }

    if (qIdx >= 99) {
      onFinish(Math.round((score + (scores.length === qIdx ? 0 : s)) * 100) / 100, [...scores, s]);
      return;
    }

    setTransitioning(true);
    setMounted(false);
    setTimeout(() => {
      setQIdx(i => i + 1);
      setSelected([]);
      setRevealed(false);
      setShake(false);
      setSlideDir(1);
      setMounted(true);
      setTransitioning(false);
    }, 300);
  }, [revealed, transitioning, selected, q, qIdx, score, scores, audioCtx, spawnParticles, onFinish]);

  const getOptionStyle = useCallback((i) => {
    const isSelected = selected.includes(i);
    const isCorrect = q.correct.includes(i);
    let borderColor = theme.border;
    let bg = "transparent";
    let color = theme.text + "cc";

    if (!revealed) {
      if (isSelected) {
        borderColor = "#4488ff";
        bg = "#4488ff22";
        color = "#88aaff";
      }
    } else {
      if (isCorrect) {
        borderColor = "#00ff88";
        bg = "#00ff8822";
        color = "#00ff88";
      } else if (isSelected && !isCorrect) {
        borderColor = "#ff3344";
        bg = "#ff334422";
        color = "#ff3344";
      } else {
        borderColor = theme.border;
        color = theme.text + "44";
      }
    }

    return { borderColor, bg, color };
  }, [selected, revealed, q.correct, theme]);

  return (
    <div style={{
      minHeight:"100vh",
      background: theme.bg,
      transition: "background 0.8s ease, --theme-primary 0.8s ease",
      fontFamily:"'JetBrains Mono', monospace",
      display:"flex", flexDirection:"column",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Scanlines */}
      <div style={{
        position:"fixed", inset:0,
        backgroundImage:"repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
        pointerEvents:"none", zIndex:1,
      }}/>

      {/* Top bar */}
      <div style={{
        position:"fixed", top:0, left:0, right:0,
        padding:"10px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        borderBottom:`1px solid ${theme.border}`,
        background: theme.bg + "ee",
        backdropFilter:"blur(10px)",
        zIndex:10,
        transition:"border-color 0.8s, background 0.8s",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <span style={{
            color: theme.primary, fontSize:10,
            letterSpacing:"0.3em", fontWeight:700,
            textShadow:`0 0 10px ${theme.primary}`,
            transition:"color 0.8s, text-shadow 0.8s",
          }}>
            TIER {tier+1}/{TIERS.length}
          </span>
          <span style={{
            color: theme.text + "66", fontSize:10,
            letterSpacing:"0.2em",
            transition:"color 0.8s",
          }}>
            {theme.name}
          </span>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ color:theme.text+"66", fontSize:10 }}>Q{qIdx+1}/100</span>
          <span style={{
            color: theme.primary, fontSize:14, fontWeight:700,
            fontFamily:"'Oxanium', sans-serif",
            textShadow:`0 0 10px ${theme.primary}`,
            minWidth:50, textAlign:"right",
            transition:"color 0.8s, text-shadow 0.8s",
          }}>
            {score >= 0 ? "+" : ""}{score.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Tier progress bar */}
      <div style={{ position:"fixed", top:41, left:0, right:0, height:2, zIndex:10 }}>
        <div style={{ height:"100%", background:theme.border }}/>
        <div style={{
          position:"absolute", top:0, left:0, height:"100%",
          width: `${(qIdx/99)*100}%`,
          background: theme.primary,
          boxShadow:`0 0 8px ${theme.primary}`,
          transition:"width 0.4s ease, background 0.8s",
        }}/>
      </div>

      {/* Main content */}
      <div
        ref={containerRef}
        style={{
          flex:1, display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          padding:"80px 20px 40px",
          maxWidth:720, margin:"0 auto", width:"100%",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : `translateY(${slideDir * 20}px)`,
          transition:"opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        {/* Tier badge */}
        <div style={{
          marginBottom:20,
          padding:"4px 16px",
          border:`1px solid ${theme.border}`,
          color: theme.text + "88",
          fontSize:9,
          letterSpacing:"0.4em",
          transition:"border-color 0.8s, color 0.8s",
          background: theme.surface,
          animation: "pulse 2s ease-in-out infinite",
        }}>
          {theme.name} // Q{qIdx+1}
        </div>

        {/* Question */}
        <div style={{
          width:"100%",
          border:`1px solid ${theme.border}`,
          background: theme.surface,
          padding:"28px 32px",
          marginBottom:20,
          position:"relative",
          transition:"border-color 0.8s, background 0.8s",
          animation: shake ? "shake 0.5s ease" : "none",
        }}>
          <div style={{
            position:"absolute", top:-1, left:20,
            background: theme.bg,
            padding:"0 8px",
            color: theme.primary + "88",
            fontSize:9, letterSpacing:"0.3em",
            transition:"color 0.8s, background 0.8s",
          }}>QUERY_{String(qIdx+1).padStart(3,"0")}</div>

          <p style={{
            color: theme.text,
            fontSize:17, lineHeight:1.6,
            margin:0, fontWeight:400,
            fontFamily:"'Oxanium', sans-serif",
            textShadow:`0 0 20px ${theme.primary}22`,
            transition:"color 0.8s",
          }}>{q.q}</p>

          {isMulti && (
            <div style={{
              marginTop:12, fontSize:10,
              color: theme.primary + "88",
              letterSpacing:"0.2em",
              transition:"color 0.8s",
            }}>
              ▸ SELECT {totalCorrect} CORRECT ANSWERS
            </div>
          )}
        </div>

        {/* Options */}
        <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
          {q.opts.map((opt, i) => {
            const { borderColor, bg, color } = getOptionStyle(i);
            const isSelected = selected.includes(i);
            const isCorrect = q.correct.includes(i);
            return (
              <div
                key={i}
                onClick={() => toggleSelect(i)}
                style={{
                  padding:"14px 20px",
                  border:`1px solid ${borderColor}`,
                  background: bg,
                  color: color,
                  cursor: revealed ? "default" : "pointer",
                  display:"flex", alignItems:"center", gap:14,
                  transition:"all 0.25s ease",
                  position:"relative",
                  overflow:"hidden",
                  userSelect:"none",
                }}
                onMouseEnter={e => { if (!revealed) e.currentTarget.style.borderColor = theme.primary + "88"; }}
                onMouseLeave={e => { if (!revealed) e.currentTarget.style.borderColor = isSelected ? "#4488ff" : theme.border; }}
              >
                <span style={{
                  fontSize:10, fontWeight:700,
                  minWidth:20, opacity:0.6,
                  fontFamily:"'Oxanium', sans-serif",
                }}>
                  {String.fromCharCode(65+i)}
                </span>
                <span style={{ fontSize:14, lineHeight:1.5, flex:1 }}>{opt}</span>
                {revealed && isCorrect && (
                  <span style={{ fontSize:12, color:"#00ff88", marginLeft:"auto", flexShrink:0 }}>✓ CORRECT</span>
                )}
                {revealed && isSelected && !isCorrect && (
                  <span style={{ fontSize:12, color:"#ff3344", marginLeft:"auto", flexShrink:0 }}>✗ WRONG</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Action area */}
        <div style={{ display:"flex", alignItems:"center", gap:20, width:"100%" }}>
          <button
            onClick={handleNext}
            style={{
              flex:1,
              padding:"14px",
              background:"transparent",
              border:`2px solid ${theme.primary}`,
              color: theme.primary,
              fontFamily:"'Oxanium', sans-serif",
              fontSize:14, fontWeight:700,
              letterSpacing:"0.2em",
              cursor:"pointer",
              transition:"all 0.2s",
              textShadow:`0 0 10px ${theme.primary}`,
              boxShadow:`0 0 20px ${theme.primary}22`,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = theme.primary + "22"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >
            {revealed ? (qIdx >= 99 ? "FINAL SCORE →" : "NEXT →") : (selected.length ? "CONFIRM" : "SKIP")}
          </button>

          {revealed && (
            <div style={{
              fontSize:12, fontWeight:700,
              color: scores[scores.length-1] > 0 ? "#00ff88" : scores[scores.length-1] < 0 ? "#ff3344" : theme.text+"44",
              fontFamily:"'Oxanium', sans-serif",
              minWidth:60, textAlign:"right",
              animation:"fadeIn 0.3s ease",
            }}>
              {scores[scores.length-1] > 0 ? "+1.00" : scores[scores.length-1] < 0 ? "−0.25" : "SKIP"}
            </div>
          )}
        </div>

        {/* Bottom tier color band */}
        <div style={{
          width:"100%", height:2, marginTop:24,
          background: `linear-gradient(to right, transparent, ${theme.primary}, transparent)`,
          opacity:0.4,
          transition:"background 0.8s",
        }}/>
      </div>

      {/* Particles */}
      {particles.map(p => (
        <ParticleBurst
          key={p.id}
          x={p.x} y={p.y}
          color={p.color}
          onDone={() => setParticles(ps => ps.filter(x=>x.id!==p.id))}
        />
      ))}
    </div>
  );
}

/* ─── Results Screen ──────────────────────────────────────────────────── */
function ResultsScreen({ score, scores, onRestart }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 50); }, []);

  const maxScore = 100;
  const pct = Math.round(((score / maxScore) * 100) * 10) / 10;
  const correct = scores.filter(s => s === 1).length;
  const wrong = scores.filter(s => s === -0.25).length;
  const skipped = scores.filter(s => s === 0).length;

  const getGrade = () => {
    if (pct >= 90) return { g:"S+", color:"#ffffff", label:"TRANSCENDENT INTELLECT" };
    if (pct >= 80) return { g:"S", color:"#cc00ff", label:"APEX COGNITION" };
    if (pct >= 70) return { g:"A", color:"#ff0066", label:"NEURAL ELITE" };
    if (pct >= 60) return { g:"B", color:"#ff6600", label:"DEEP PROCESSOR" };
    if (pct >= 50) return { g:"C", color:"#ffee00", label:"CALIBRATED MIND" };
    if (pct >= 35) return { g:"D", color:"#39ff14", label:"BASELINE OPERATOR" };
    return { g:"F", color:"#ff3344", label:"REBOOT REQUIRED" };
  };
  const { g, color, label } = getGrade();

  const tierBreakdown = Array.from({length:20}, (_,t) => {
    const tScores = scores.slice(t*5, t*5+5);
    const tierScore = tScores.reduce((a,b) => a+b, 0);
    return { tier: t+1, name: TIERS[t].name, score: tierScore, color: TIERS[t].primary };
  });

  return (
    <div style={{
      minHeight:"100vh",
      background:"#000010",
      fontFamily:"'JetBrains Mono', monospace",
      padding:"40px 20px",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transition:"opacity 0.6s ease, transform 0.6s ease",
      overflowY:"auto",
    }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <div style={{
            fontSize:80, fontWeight:800,
            fontFamily:"'Oxanium', sans-serif",
            color, lineHeight:1,
            textShadow:`0 0 60px ${color}88`,
            marginBottom:8,
          }}>{g}</div>
          <div style={{
            fontSize:11, letterSpacing:"0.5em",
            color: color + "88",
            marginBottom:24,
          }}>{label}</div>

          <div style={{
            fontSize:52, fontWeight:700,
            fontFamily:"'Oxanium', sans-serif",
            color:"#00e5ff",
            textShadow:"0 0 40px #00e5ff88",
          }}>
            {score >= 0 ? "+" : ""}{score.toFixed(2)}
            <span style={{ fontSize:18, color:"#00e5ff44", marginLeft:8 }}>/ +100.00</span>
          </div>
          <div style={{ color:"#00e5ff44", fontSize:12, marginTop:4 }}>
            {pct}% EFFICIENCY
          </div>
        </div>

        {/* Stats grid */}
        <div style={{
          display:"grid", gridTemplateColumns:"repeat(3, 1fr)",
          gap:12, marginBottom:40,
        }}>
          {[
            { label:"CORRECT", value:correct, color:"#00ff88" },
            { label:"WRONG", value:wrong, color:"#ff3344" },
            { label:"SKIPPED", value:skipped, color:"#888888" },
          ].map(({ label, value, color:c }) => (
            <div key={label} style={{
              border:"1px solid " + c + "33",
              background: c + "11",
              padding:"16px 12px",
              textAlign:"center",
            }}>
              <div style={{ fontSize:28, fontWeight:700, color:c, fontFamily:"'Oxanium', sans-serif" }}>{value}</div>
              <div style={{ fontSize:9, color:c+"66", letterSpacing:"0.3em", marginTop:4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Tier breakdown */}
        <div style={{
          border:"1px solid #00e5ff22",
          background:"#000d1a",
          padding:"20px",
          marginBottom:40,
        }}>
          <div style={{
            fontSize:9, letterSpacing:"0.4em",
            color:"#00e5ff44", marginBottom:16,
          }}>TIER BREAKDOWN</div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {tierBreakdown.map(t => (
              <div key={t.tier} style={{
                display:"flex", alignItems:"center", gap:10,
              }}>
                <span style={{
                  fontSize:9, color:"#ffffff33",
                  minWidth:20, textAlign:"right",
                }}>T{t.tier}</span>
                <span style={{
                  fontSize:9, color: t.color + "66",
                  minWidth:90, letterSpacing:"0.05em",
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
                }}>{t.name}</span>
                <div style={{ flex:1, height:4, background:"#ffffff11", position:"relative" }}>
                  <div style={{
                    position:"absolute", left:0, top:0, height:"100%",
                    width:`${Math.max(0, (t.score / 5) * 100)}%`,
                    background: t.color,
                    boxShadow:`0 0 6px ${t.color}`,
                    transition:"width 1s ease",
                  }}/>
                </div>
                <span style={{
                  fontSize:10, color: t.score > 0 ? "#00ff88" : t.score < 0 ? "#ff3344" : "#666",
                  minWidth:36, textAlign:"right",
                  fontFamily:"'Oxanium', sans-serif",
                }}>
                  {t.score > 0 ? "+" : ""}{t.score.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
          <button
            onClick={onRestart}
            style={{
              background:"transparent",
              border:"2px solid #00e5ff",
              color:"#00e5ff",
              fontFamily:"'Oxanium', sans-serif",
              fontSize:14, fontWeight:700,
              letterSpacing:"0.2em",
              padding:"14px 40px",
              cursor:"pointer",
              textShadow:"0 0 10px #00e5ff",
              boxShadow:"0 0 20px #00e5ff22",
              transition:"all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background="#00e5ff22"}
            onMouseLeave={e => e.currentTarget.style.background="transparent"}
          >
            REINITIALIZE
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Root App ────────────────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen] = useState("loading");
  const [result, setResult] = useState(null);
  const audioRef = useRef(null);

  const initAudio = useCallback(() => {
    if (!audioRef.current) {
      try { audioRef.current = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
    }
  }, []);

  const handleStart = useCallback(() => {
    initAudio();
    setScreen("quiz");
  }, [initAudio]);

  const handleFinish = useCallback((score, scores) => {
    setResult({ score, scores });
    setScreen("results");
  }, []);

  const handleRestart = useCallback(() => {
    setResult(null);
    setScreen("splash");
  }, []);

  return (
    <>
      <FontLoader />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #000010; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shake {
          0%,100% { transform:translateX(0); }
          15% { transform:translateX(-8px) rotate(-0.5deg); }
          30% { transform:translateX(8px) rotate(0.5deg); }
          45% { transform:translateX(-6px); }
          60% { transform:translateX(6px); }
          75% { transform:translateX(-3px); }
          90% { transform:translateX(3px); }
        }
        @keyframes pulse {
          0%,100% { opacity:1; }
          50% { opacity:0.5; }
        }
        @keyframes particleFly {
          0% { transform:translate(0,0); opacity:var(--op); }
          100% { transform:translate(var(--tx),var(--ty)); opacity:0; }
        }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:#000010; }
        ::-webkit-scrollbar-thumb { background:#00e5ff22; }
        ::-webkit-scrollbar-thumb:hover { background:#00e5ff44; }
      `}</style>

      <div style={{
        position:"fixed", inset:0,
        transition:"opacity 0.5s ease",
        zIndex: screen === "loading" ? 200 : -1,
        opacity: screen === "loading" ? 1 : 0,
        pointerEvents: screen === "loading" ? "auto" : "none",
      }}>
        {screen === "loading" && <LoadingScreen onDone={() => setScreen("splash")} />}
      </div>

      <div style={{
        position:"fixed", inset:0,
        transition:"opacity 0.5s ease",
        opacity: screen === "splash" ? 1 : 0,
        pointerEvents: screen === "splash" ? "auto" : "none",
        zIndex: screen === "splash" ? 10 : 0,
        overflowY:"auto",
      }}>
        <SplashScreen onStart={handleStart} />
      </div>

      <div style={{
        position:"fixed", inset:0,
        transition:"opacity 0.4s ease",
        opacity: screen === "quiz" ? 1 : 0,
        pointerEvents: screen === "quiz" ? "auto" : "none",
        zIndex: screen === "quiz" ? 10 : 0,
        overflowY:"auto",
      }}>
        {screen === "quiz" && (
          <QuizScreen onFinish={handleFinish} audioCtx={audioRef.current} />
        )}
      </div>

      <div style={{
        position:"fixed", inset:0,
        transition:"opacity 0.5s ease",
        opacity: screen === "results" ? 1 : 0,
        pointerEvents: screen === "results" ? "auto" : "none",
        zIndex: screen === "results" ? 10 : 0,
        overflowY:"auto",
      }}>
        {screen === "results" && result && (
          <ResultsScreen score={result.score} scores={result.scores} onRestart={handleRestart} />
        )}
      </div>
    </>
  );
}
