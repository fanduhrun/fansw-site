# Word Quest Vocabulary

The canonical corpus is `data/sets/` plus `data/vocabulary-manifest.json`.
The website embeds the generated corpus; rebuild it after changing source data.

| Editorial study level | Primary words | Lessons |
|---|---:|---:|
| SSAT Elementary (current grades 3-4) | 452 | 25 |
| SSAT Middle (current grades 5-7) | 528 | 28 |
| SSAT Upper (current grades 8-11) | 404 | 21 |
| Vocabulary Challenge (enrichment) | 500 | 25 |
| Total | 1,884 | 99 |

All three SSAT levels combine Carryword and direct Princeton WordNet selections.
The additive expansion introduces 190 Elementary, 40 Middle, 80 Upper, and
300 separate enrichment words from the same pinned Carryword source.
Elementary broadens everyday and school vocabulary; Middle adds more demanding
academic verbs and distinctions; Upper adds less familiar reasoning and
character vocabulary. Vocabulary Challenge emphasizes uncommon, nuanced
language without claiming a measured difficulty rating.
The subsequent WordNet breadth review adds 40 Elementary, 100 Middle,
100 Upper, and 200 Challenge words across subject domains rather than
selecting another slice of the learner thesaurus.
The later expansion retains its word IDs, selected senses, study levels,
and lesson memberships. No learner-progress namespace was changed.

The 130
former advanced-academic words were individually reclassified: 65 to Middle
and 65 to Upper. These are
independent study recommendations, not official SSAT vocabulary lists,
source-provided age ratings, a calibrated difficulty scale, or a complete
exam-preparation curriculum. Grade bands follow the
[assessment provider's SSAT levels](https://www.admission.org/assessments/ssat/about-the-ssat).
Learners may review earlier levels; a word's study level is separate from
the learner's scored mastery.

Placement considers concreteness, familiarity, abstraction and reasoning:
Elementary emphasizes everyday language and accessible descriptive words;
Middle emphasizes academic verbs, context and contrasts;
Upper emphasizes abstract concepts, nuanced traits and less familiar terms.
This is editorial judgment, not a measured grade rating. Some
words intentionally appear below the level at which a learner might first
encounter them. Levels are not cumulative. Middle includes nine selected
Upper review words in addition to its primary words. They retain their
Upper memberships and share progress across both levels.

The Exam filter selects overlapping editorial level bands:

| Exam | Included levels | Words |
|---|---|---:|
| SSAT Elementary | Elementary | 452 |
| SSAT Middle; ISEE Lower | Elementary, Middle | 989 |
| SSAT Upper; ISEE Middle | Elementary, Middle, Upper | 1,384 |
| PSAT 8/9; ISEE Upper; PSAT/NMSQT; SAT; ACT | Middle, Upper | 932 |
| Vocabulary Challenge | Challenge only | 500 |

SSAT grades refer to current grade and ISEE to the grade being applied to.
These broad pools are recommendations, not individual word-level exam
classifications or evidence of exam coverage. Exam, Level, Lesson and
Mastery filters intersect. Progress is shared.
Vocabulary Challenge is a separate Exam / category choice, not the Challenge
test difficulty. It is excluded from the existing exam profiles; All exams
can include it, and Word level can refine it independently.

Lessons contain 15-20 words, with light themes and an editorial
sequence from foundations toward reasoning and mixed review. They are not
alphabetical slices or official SSAT lessons. Related terms are deliberately
compared in some lessons, but each includes varied meanings and tasks.
`data/lessons.json` is the canonical registry of permanent lesson IDs and
explicit word-ID memberships. All lessons supports mixed review; mastery
can further filter any lesson.

Future expansion appends new words to existing lessons or adds new lesson
IDs. It does not regenerate IDs or rebalance published memberships.
Lesson totals are derived from per-word progress, so new vocabulary starts
untested without erasing earlier mastery.

## Sources and adaptations

- 790 words from carryword's
  [English Learner Synonym Thesaurus](https://github.com/carryword/english-vocabulary/tree/91741957c8d23eb0feb7365678721b6d34cc7c65),
  under [MIT](licenses/carryword-MIT.txt).
  Its upstream beginner/intermediate/advanced tiers are learner tiers, not
  grade ratings. The source describes an AI-assisted drafting and audit process;
  its `verified` flag is provenance, not proof of official exam coverage.
  The expansion retains source senses/parts of speech and uses original examples.
- 1,094 records sourced directly from [Princeton WordNet Release 3.0](https://wordnetcode.princeton.edu/3.0/WordNet-3.0.tar.gz)
  under the [release's license](licenses/Princeton-WordNet-3.0.txt).
  Source archive SHA-256: `640db279c949a88f61f851dd54ebbb22d003f8b90b85267042ef85a3781d3a52`.
  Record offsets identify the selected senses in that release.
  This is 1,094 of 147,806 distinct normalized source lemmas (0.74%) and
  1,064 of 117,659 distinct synsets (0.90%). Several entries may reference
  the same synset, and a few original study senses cite only a headword.

WordNet records include a reviewed `sourceSynset` for the intended sense,
except explicitly marked original study senses.
Definitions, examples, clues/contrasts and levels
were newly written or selected for Word Quest. The modern figurative senses
of **abysmal** and **epiphany**, and the literary/artistic senses of
**imagery** and **chiaroscuro**, are explicitly marked with `sourceSenseNote`:
their headwords occur in the source, but those study senses are original
editorial definitions, not definitions supplied by the pinned WordNet.
Licensed adaptations remain available under their source terms; the
proprietary project license does not restrict those grants.
