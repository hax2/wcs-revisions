const revisions = [
  {
    "slug": "abstract",
    "label": "Abstract",
    "section": "Abstract",
    "title": "A clearer opening question",
    "note": "The abstract now asks whose words a model rules out before introducing the Word Coverage Score. It also names both datasets and explains what happens when the candidate pool grows.",
    "pages": [
      "1",
      "1"
    ],
    "original": [
      "How does the writing of frontier language models differ from that of smaller models, and where does human writing lie? We investigate these relationships through lexical reachability: whether the words in a text remain among a smaller model’s plausible continuations. Using the Word Coverage Score (WCS) (Awad et al., 2026), we compare human writing with three tiers of machine-generated text across two domains and four scorer families. A clear hierarchy emerges: small-model writing is most reachable, followed by large open-weight and frontier proprietary writing, with human writing least reachable under the main scoring configuration. This ordering persists across domains and scorer families, placing frontier writing closer to human writing than to small-model writing on this measure. Yet the distance depends strongly on how plausible continuations are defined: expanding the candidate pool restores over 80% of the human coverage lost to truncation in two tested scorers, while the separation under the scorers’ shipped generation defaults widens in the four-scorer baseline. A modest same-family advantage adds a further dimension. Together, these results reveal a structured relationship between human and machine writing."
    ],
    "revised": [
      "When a language model suggests what to write next, its decoding filter rules out some words before it samples a continuation. Whose word choices does this exclude most often? We use the Word Coverage Score to measure how often a model keeps every piece of a word available as it reads an answer. We compare human answers and answers from three groups of language models on 50 Reddit ELI5 questions and 50 Wikipedia questions about computer science and AI. Across four families of scoring models, a filter that starts with the 100 most likely next tokens gives the highest coverage to small open-weight models, followed by large open-weight models, proprietary frontier models and human writers. The gap depends on the filter. Expanding the initial pool to 1,000 tokens recovers more than four fifths of the human coverage lost to truncation for two tested scorers. With the full vocabulary, the average gap between human and frontier answers nearly disappears on ELI5. Scorers also show a modest advantage for answers from their own model family."
    ],
    "highlights": [
      [
        "How does the writing of frontier language models differ from that of smaller models, and where does human writing lie?",
        "lexical reachability",
        "expanding the candidate pool restores over 80%"
      ],
      [
        "Whose word choices does this exclude most often?",
        "50 Reddit ELI5 questions and 50 Wikipedia questions",
        "Expanding the initial pool to 1,000 tokens recovers more than four fifths"
      ]
    ]
  },
  {
    "slug": "opening",
    "label": "Opening example",
    "section": "Introduction",
    "title": "Three ways to explain conditioner",
    "note": "The introduction opens with three answers to the same question. A reader can see the differences in word choice before encountering the terminology.",
    "pages": [
      "1",
      "1"
    ],
    "original": [
      "Modern natural language ecosystems are populated by text from human authors, compact locally deployed open-weight models, massive open-weight mixture-of-experts (MoE) models, and closed frontier systems. These generators differ in the text they produce, yet not always as much as one might expect: at the level of whole answers, open-ended responses from different models can be strikingly homogeneous, converging toward similar content and phrasing (Jiang et al., 2025)."
    ],
    "revised": [
      "Asked how hair conditioner works, a Reddit contributor begins, “Shampoo is like 100 grit sandpaper.” Given the same question from HC3 (Guo et al., 2023), Qwen3.5-9B compares hair to “tiny, slippery spaghetti strands.” GPT-6 Astra describes “a tiny rope covered in overlapping roof tiles.” All three answers rely on analogies. Could a writing assistant have suggested the words each writer chose?"
    ],
    "highlights": [
      [
        "Modern natural language ecosystems",
        "massive open-weight mixture-of-experts (MoE) models"
      ],
      [
        "100 grit sandpaper",
        "tiny, slippery spaghetti strands",
        "a tiny rope covered in overlapping roof tiles"
      ]
    ]
  },
  {
    "slug": "motivation",
    "label": "Why it matters",
    "section": "Introduction",
    "title": "Why word choice matters",
    "note": "An autocomplete example connects the research question to a practical decision. Which texts should a team use to evaluate a writing assistant?",
    "pages": [
      "1",
      "1"
    ],
    "original": [
      "But similar answers need not mean similar words. At the lexical level we ask a sharper question: which words of a text remain among the plausible continuations of a model that did not write it, and does the answer depend on who wrote the text and on who reads it?"
    ],
    "revised": [
      "Consider a team testing an autocomplete system. At each step, the system keeps only the 100 most likely next tokens, the pieces of text a language model predicts. If a piece of a word falls outside that list, the system cannot suggest the word in that context, however well it fits the analogy. Testing on answers from similar models could overstate how often the system leaves a human writer’s intended words available."
    ],
    "highlights": [
      [
        "which words of a text remain among the plausible continuations"
      ],
      [
        "a team testing an autocomplete system",
        "overstate how often the system leaves a human writer’s intended words available"
      ]
    ]
  },
  {
    "slug": "context",
    "label": "Context effects",
    "section": "Introduction",
    "title": "One word, two outcomes",
    "note": "The human answer uses “wood” twice. Llama rules it out the first time and keeps it the second time. This example makes the role of context visible.",
    "pages": [
      "1",
      "1"
    ],
    "original": [
      "Existing distributional comparisons typically rely on token-level cross-entropy (perplexity) or surface n-gram overlap. However, cross-entropy averages log-probabilities across the entire sequence, conflating high-probability modal phrasing with extreme tail events and obscuring how practical decoding filters (such as top-p nucleus sampling (Holtzman et al., 2020), top-k truncation, or temperature scaling) prune the set of reachable continuations at inference time."
    ],
    "revised": [
      "Studies of whole answers find that different models often converge on similar ideas and phrasing (Jiang et al., 2025). At the word level, even a single writer can use the same word twice with different results. In the human answer above, Llama-3.1-8B-Instruct excludes wood in “a filthy wood surface” but keeps it in “the grain of the wood” under our main filter. At the first occurrence, a token needed for wood falls outside the top 100. At the second, the word survives even after the filter narrows the list further."
    ],
    "highlights": [
      [
        "cross-entropy averages log-probabilities",
        "prune the set of reachable continuations"
      ],
      [
        "a filthy wood surface",
        "the grain of the wood",
        "falls outside the top 100"
      ]
    ]
  },
  {
    "slug": "structure",
    "label": "Research questions",
    "section": "Introduction",
    "title": "Two questions guide the introduction",
    "note": "The revised introduction defines source, scorer and teacher forcing in plain language. Two research questions and a short preview of the results replace the four-item contribution list and section roadmap.",
    "pages": [
      "1–2",
      "1–2"
    ],
    "original": [
      "We study this problem through the lens of candidate-pool reachability. Given a scoring model s and a source response g(q) to prompt q, we ask: if model s is teacher-forced on g(q), what fraction of the words in g(q) have all of their constituent sub-tokens survive s’s step-wise candidate-pool filter? This quantity is the Word Coverage Score (WCS), introduced by Awad et al. (2026) to measure how decoding filters prune human vocabulary; we apply it here to machine-generated sources as well as human writing. Because any model with accessible logits can act as a scorer and any text generator can act as a source, evaluating a set of scorers 𝒮 across a set of sources 𝒢 produces a directional scorer-by-source reachability matrix. Figure 1 outlines the evaluation pipeline, and Figure 2 summarizes the resulting tier structure.",
      "In this paper, we extend WCS from human writing to the contemporary LLM landscape and ask an open question: when small open-weight models read text from other sources, how does reachability vary with who wrote the text, and how much does the answer depend on the candidate-pool filter used to read it? A natural hypothesis is that as generators grow more capable, their writing becomes less familiar to the small open models through which the field reads machine text, converging toward human writing through that lens; our audit measures the reachability patterns this hypothesis invokes, not capability itself. We make four contributions:",
      "A reachability audit of the current generator landscape. We extend WCS from human-only sources to a directional scorer-by-source audit spanning human writing and three machine generator tiers (small open-weight, large open-weight, and frontier proprietary), read by open-weight scorers from four model families over two domains and four candidate-pool filter families; every scorer-by-source cell of the primary configuration is reported in the appendices.",
      "A consistent three-tier generator hierarchy. Small open-weight writing is the most reachable source tier and human writing the least under the main scoring configuration, with frontier proprietary text the closest machine tier to human; the ordering holds under the main configuration in both domains and all four scorer families, and most of the difference between small and frontier writing is already present at the large open-weight tier.",
      "A mechanistic account of filter effects. Separating top-K truncation from nucleus concentration shows how the candidate-pool definition drives the measured differences: widening the pool from top-100 to top-1000 restores over 80% of the human coverage lost to truncation on two tested scorers, and exact full-vocabulary nuclei shrink the difference between human and frontier writing further and can reverse its sign.",
      "A same-family reachability advantage. Scorers reach text from their own model family somewhat better than other families’ text in every measured condition of the original family audit, a modest associational effect that shared tokenization and overlapping training data may explain.",
      "Section 2 positions the work against related analyses, Section 3 defines the score and filter families, Section 4 reports the tier hierarchy and ablations, and Section 5 discusses interpretation and confounds; the appendices carry the full matrices, contrasts, and validation tables."
    ],
    "revised": [
      "We call a word reachable when the filter keeps every piece needed to produce it. This distinction is easy to miss in a measure such as perplexity, which summarizes how probable a whole sequence is. A model can assign a word some probability and still rule it out when deciding what to generate. The Word Coverage Score (WCS) of Awad et al. (2026) measures the fraction of words that remain reachable.",
      "We extend WCS from human writing to comparisons across writers and models. We call the writer of an answer its source and the model evaluating it the scorer. The scorer reads the original answer one token at a time. Even if it rules out a token, we give it that token before testing the next one. This procedure, called teacher forcing, lets us follow the writer’s wording throughout the answer (Figure 1).",
      "For a given scorer and prompt, whose words remain available most often? How much does that change when we widen the set of candidates? We compare human answers with those of small open-weight, large open-weight and proprietary frontier models in two domains. Each row of our matrix represents a source and each column a scorer. This design also lets us examine whether scorers cover more words from models in their own family.",
      "With an initial pool of 100 tokens, human answers have the lowest average coverage in both domains (Figure 2). Frontier answers come closest to them. Widening the pool to 1,000 restores much of the lost human coverage. For the team evaluating autocomplete, this means that the choice of test writers and the size of the candidate pool can both affect the estimate. WCS measures which words the system could offer. How often it would actually suggest them is a separate question."
    ],
    "highlights": [
      [
        "directional scorer-by-source reachability matrix",
        "We make four contributions"
      ],
      [
        "the writer of an answer its source",
        "the model evaluating it the scorer",
        "whose words remain available most often?",
        "How much does that change when we widen the set of candidates?"
      ]
    ]
  },
  {
    "slug": "calculation",
    "label": "Worked WCS example",
    "section": "Methods · §3.1",
    "title": "How to calculate a coverage score",
    "note": "The paper now works through one complete human answer. Each answer contributes its own fraction to the average, so long responses carry the same weight as short ones.",
    "pages": [
      "4",
      "2"
    ],
    "original": [
      "Given a scoring model and a source text, the Word Coverage Score (WCS) (Awad et al., 2026) is the fraction of the text’s words that survive the scorer’s decoding filter under teacher forcing: a word is covered if every one of its subword pieces lies inside the scorer’s candidate pool at that position, and lost otherwise. Each cell of the scorer-by-source matrix averages this fraction over prompts, and Appendix A gives a Zipf-adjusted taxonomy of the lost words. Concretely, a scorer might place the inside its nucleus at one decoding position and a less frequent but contextually appropriate word just outside it; the first word is covered, the second is lost. The score therefore depends on the triple of source, scorer, and filter rather than on the text alone, which is why every result below names all three."
    ],
    "revised": [
      "We split each answer at whitespace and check every token that overlaps each word. If even one token fails the filter, the entire word counts as lost. We divide the number of covered words by the total number of words in that answer (Awad et al., 2026), then average the answer scores over prompts. Each prompt therefore carries equal weight. For example, the Llama scorer keeps 153 of the 173 words in the human answer about conditioner under our main filter. That answer contributes a score of 153/173 = 0.8844 (rounded), regardless of the lengths of the other answers. Appendix A breaks down losses by word frequency and category."
    ],
    "highlights": [
      [
        "the fraction of the text’s words that survive the scorer’s decoding filter"
      ],
      [
        "153 of the 173 words",
        "153/173 = 0.8844",
        "Each prompt therefore carries equal weight."
      ]
    ]
  },
  {
    "slug": "standard-deviation",
    "label": "Second example",
    "section": "Methods · §3.1",
    "title": "Explaining standard deviation",
    "note": "The earlier example described an unnamed word that might fail. The new passage shows which words actually failed in answers by a human and Claude, alongside a phrase from Qwen that passed.",
    "pages": [
      "4",
      "3"
    ],
    "original": [
      "Concretely, a scorer might place the inside its nucleus at one decoding position and a less frequent but contextually appropriate word just outside it; the first word is covered, the second is lost."
    ],
    "revised": [
      "Consider how three writers explain standard deviation (ELI5 item 2243). The human writer proposes to “measure America’s height.” Claude Opus 5.5 asks readers to “line up all the kids in your school by height.” Qwen3.5-9B imagines “throwing darts at a giant target.” With Llama-3.1-8B-Instruct as scorer and our main filter, America’s and line each lose a token at the top-100 step. Every word in the quoted darts phrase survives. Even a common verb such as line can be hard to anticipate in context."
    ],
    "highlights": [
      [
        "a less frequent but contextually appropriate word just outside it"
      ],
      [
        "measure America’s height",
        "line up all the kids in your school by height",
        "throwing darts at a giant target"
      ]
    ]
  },
  {
    "slug": "filters",
    "label": "Decoding filters",
    "section": "Methods · §3.2",
    "title": "Two ways a word can drop out",
    "note": "The main filter now comes first. The reader can follow “wood” and “grit” through different stages before comparing the four filter variants.",
    "pages": [
      "4",
      "3–4"
    ],
    "original": [
      "We evaluate four filter families, illustrated in Figure 3 and defined formally in Appendix B: realistic (top-p nucleus over a renormalized top-K candidate pool; K=100 baseline, K=1000 in validation), strict (unnormalized top-K), strict_full (exact full-vocabulary nucleus with no top-K truncation), and scorer_default (each scorer’s native inference configuration: the shipped generation_config.json, the model-card non-thinking variant, and an unscaled T=1.0 variant).",
      "Each family isolates a different source of coverage loss. The realistic configuration (Figure 3A) reproduces the lens of a served model: logits pass through a fixed top-K window, the survivors are renormalized to sum to one, and the nucleus threshold p is applied to that rescaled distribution, so a word can fail by sitting outside the window or by falling outside the nucleus after renormalization. The strict variant (Figure 3B) removes renormalization, isolating its effect alone, and strict_full (Figure 3C) removes the window as well, giving a truncation-free reference that separates candidate-window truncation from nucleus concentration. The scorer_default family (Figure 3D) replaces the standardized audit configuration with each scorer’s shipped generation settings, whose temperature scaling sharpens the distribution when T<1 before truncation."
    ],
    "revised": [
      "Our main filter first keeps the K=100 most likely next tokens and rescales their probabilities to sum to one. Starting with the most likely token, it keeps adding candidates until their cumulative probability exceeds p=0.99. This second step is called nucleus sampling (Holtzman et al., 2020). A word can thus fail in two ways. A token can miss the initial list, as in the first occurrence of wood, or it can make the list and miss the nucleus, as grit does in the opening sentence.",
      "We vary these steps separately (Figure 3, Appendix B). The realistic filter uses both steps, with K=1000 in the wider-window test. The strict filter skips rescaling. The strict_full filter applies the nucleus rule to the entire vocabulary. Finally, scorer_default tests each model’s shipped settings and variants that change temperature or the probability threshold."
    ],
    "highlights": [
      [
        "renormalized top-K candidate pool",
        "outside the nucleus after renormalization"
      ],
      [
        "the K=100 most likely next tokens",
        "exceeds p=0.99",
        "first occurrence of wood",
        "miss the nucleus, as grit does"
      ]
    ]
  },
  {
    "slug": "wider-pool",
    "label": "Top 100 vs. 1,000",
    "section": "Results · §4.4",
    "title": "Which answers gain the most words?",
    "note": "The revised results return to the conditioner question. Widening the pool restores 12 words in the human answer, eight in GPT-6 Astra’s answer and one in Qwen’s.",
    "pages": [
      "6",
      "6"
    ],
    "original": [
      "Why does human reachability increase more than machine reachability when moving from realistic (top-100 renormalized) to strict_full (exact full-vocabulary nucleus)? When a scorer’s distribution is high-entropy (flat), the top-100 candidates capture less than p=0.99 of the total probability mass (M₁₀₀<0.99). Renormalizing by M₁₀₀ truncates valid tail tokens of rank >100 that would otherwise lie inside the true full-vocabulary p=0.99 nucleus."
    ],
    "revised": [
      "Return to the conditioner question (ELI5 item 15228). With Llama-3.1-8B-Instruct as scorer and p=0.99, widening the initial pool from 100 to 1,000 tokens raises coverage from 153 to 165 of the human answer’s 173 words. GPT-6 Astra gains eight words (248 to 256 of 271) and Qwen3.5-9B gains one (364 to 365 of 377). These counts cover the complete answers. The human answer gains the most even though it is the shortest.",
      "Why does widening the pool help? When many continuations are plausible, the top 100 tokens can carry much less than 99% of the probability. Rescaling those 100 to sum to one lets the filter reach its threshold early. A wider pool can admit new tokens and keep more of the original 100."
    ],
    "highlights": [
      [
        "top-100 candidates capture less than p=0.99",
        "truncates valid tail tokens"
      ],
      [
        "153 to 165",
        "248 to 256",
        "364 to 365"
      ]
    ]
  },
  {
    "slug": "reversal",
    "label": "Ranking reversal",
    "section": "Results · §4.4",
    "title": "The averages switch places",
    "note": "Across 50 ELI5 questions, the human average overtakes the proprietary frontier average when Llama’s pool widens. These figures describe that scorer with the probability threshold held at 0.99.",
    "pages": [
      "7",
      "6"
    ],
    "original": [
      "The inversion under strict_full is the informative case. GPT-6 Astra triggers relatively sharp next-token distributions in the small scorers, so wider windows barely help, yet the words it selects often sit below the nucleus cutoff of the full vocabulary. Human writing shows the opposite profile: flatter distributions with real tail mass that a top-100 window cuts off and a top-1000 window largely restores. Reachability under a truncated filter therefore conflates two distinct quantities, the probability mass a source places beyond the window and how often its chosen words clear the nucleus, and this validation experiment separates them.",
      "In practice, widening the window from 100 to 1000 candidates recovers most, but not all, of the WCS that human text loses to truncation, so even a generous top-1000 deployment still excludes a slice of the human tail that exact nucleus scoring would keep."
    ],
    "revised": [
      "The human and frontier averages can even switch places. Across the 50 ELI5 questions, Llama-3.1-8B-Instruct covers 91.96% of human words and 93.36% of frontier words on average at K=100. At K=1000, the corresponding means are 95.71% and 94.93% (Table 12). Only the filter has changed."
    ],
    "highlights": [
      [
        "Human writing shows the opposite profile",
        "a top-1000 window largely restores"
      ],
      [
        "91.96%",
        "93.36%",
        "95.71%",
        "94.93%"
      ]
    ]
  },
  {
    "slug": "layout",
    "label": "Submission layout",
    "section": "Formatting",
    "title": "More room for the appendix tables",
    "note": "Both versions have eight pages of main content, eight figures and 21 tables. The revised layout gives the dense tables more space and keeps the appendix prose in two columns.",
    "pages": [
      "8–23",
      "8–26"
    ],
    "original": [
      "The conclusion ends on page 8. A forced page break moves Limitations to page 9.",
      "The appendices start on page 11 and use a single column for prose. The full paper runs to 23 pages."
    ],
    "revised": [
      "Limitations follows the conclusion on page 8. The references begin on the same page.",
      "The appendices start on page 10. Two columns of prose wrap around full-width tables and figures. The full paper runs to 26 pages."
    ],
    "highlights": [
      [
        "page 9",
        "a single column",
        "23 pages"
      ],
      [
        "page 8",
        "Two columns",
        "26 pages"
      ]
    ]
  }
];
