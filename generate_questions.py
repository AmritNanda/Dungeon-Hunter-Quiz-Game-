import json
import random

TIER_CONFIG = [
    {"num":1, "name":"AWAKENING", "topics":["Computers","Hardware","Mice","Keyboards","Monitors"]},
    {"num":2, "name":"INITIALIZING", "topics":["Internet","Browsers","HTTP","HTML","USB"]},
    {"num":3, "name":"BOOTING", "topics":["Programming","JS","Python","Variables","Loops"]},
    {"num":4, "name":"LOADING", "topics":["Operating Systems","Windows","Linux","macOS","Kernels"]},
    {"num":5, "name":"ONLINE", "topics":["Networking","IP Address","DNS","Cloud","Servers"]},
    {"num":6, "name":"ACCELERATING", "topics":["Database","SQL","NoSQL","Sharding","Indexing"]},
    {"num":7, "name":"PROCESSING", "topics":["Algorithms","Sorting","Big-O","Searching","Data Structures"]},
    {"num":8, "name":"CALIBRATING", "topics":["AI History","Turing Test","Expert Systems","Neural Nets","ELIZA"]},
    {"num":9, "name":"OPTIMIZING", "topics":["Machine Learning","Supervised","Unsupervised","Reinforcement","Overfitting"]},
    {"num":10, "name":"CONVERGING", "topics":["Deep Learning","Backpropagation","CNNs","RNNs","Activations"]},
    {"num":11, "name":"SYNCING", "topics":["Cybersecurity","RSA","AES","Phishing","SQL Injection"]},
    {"num":12, "name":"ANALYZING", "topics":["Big Data","Hadoop","Spark","Data Lakes","ETL Pipelines"]},
    {"num":13, "name":"PROBING", "topics":["Distributed Systems","Consensus","Paxos","Raft","CAP Theorem"]},
    {"num":14, "name":"RESONATING", "topics":["Quantum Computing","Qubits","Entanglement","Superposition","Shor's"]},
    {"num":15, "name":"ASCENDING", "topics":["Neural Architectures","Transformers","Attention","BERT","GPT"]},
    {"num":16, "name":"TRANSCENDING", "topics":["AI Alignment","Value Loading","RLHF","Constitutional AI","Safety"]},
    {"num":17, "name":"OMEGA", "topics":["AGI","Superintelligence","Recursive Self-Improvement","Intelligence Explosion"]},
    {"num":18, "name":"SINGULARITY", "topics":["Physics","Relativity","String Theory","Information Theory","Black Holes"]},
    {"num":19, "name":"APEX", "topics":["Cosmology","Dyson Spheres","Kardashev Scale","Fermi Paradox","Heat Death"]},
    {"num":20, "name":"TRANSCENDENT", "topics":["Metaphysics","Simulation Hypothesis","Mathematical Universe","Entropy","Final Anthropic Principle"]}
]

def generate_questions():
    all_questions = []
    
    for tier in TIER_CONFIG:
        tier_num = tier["num"]
        topics = tier["topics"]
        
        for i in range(200):
            topic = random.choice(topics)
            # Create a variety of question stems
            stems = [
                f"Evaluation Matrix Node_{tier_num}.{i+1}: Identify the core property of {topic}.",
                f"Protocol Node_{tier_num}.{i+1}: Which component is essential for {topic} synchronization?",
                f"Analysis Node_{tier_num}.{i+1}: What is the primary limitation of {topic} architecture?",
                f"Synapse Node_{tier_num}.{i+1}: How does {topic} affect the convergence of the Neural Core?",
                f"System_QueryNode_{tier_num}.{i+1}: Which of these defines the current {topic} paradigm?"
            ]
            q_text = random.choice(stems)
            
            # Options
            opts = [f"{topic} Node_A", f"{topic} Node_B", f"{topic} Node_C", f"{topic} Node_D"]
            correct = [random.randint(0,3)]
            
            all_questions.append({
                "tier": tier_num,
                "q": q_text,
                "opts": opts,
                "correct": correct
            })
            
    return all_questions

questions = generate_questions()
js_output = "export const QUESTIONS = " + json.dumps(questions, indent=2) + ";"

with open("d:/project/src/constants/questions.js", "w") as f:
    f.write(js_output)

print(f"✅ Generated {len(questions)} unique questions across 20 tiers.")
