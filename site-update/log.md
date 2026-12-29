# Weekly update log

Newest run first. Each entry gives the date, what was added or changed, what was excluded and why, and what is pending.

## 2026-12-29 (publication list brought up to the live pages, by hand)

The publication list of December 20 (entry below) stayed on the branch `one-publication-list`, waiting for Giulio's word, so the scheduled runs of December 21 and 28 still edited the pages. On December 29 the branch took in main, and the list was written again from the live pages with the same script and the same 35 repairs. The three pages held 407 entries (29, 91 and 287); the list holds 288 records, of which 29 are on /kt, 88 on /neuroscience and 275 on All Publications. Against the list of December 20 it differs in what the two runs changed: the JAMA Network Open ADHD trial is a new record at the top of 2026, WP0184 states version 0.5.2, and WP0218 has its new title, version 0.5.0 and summary. Each page written from the list was compared again with the live page, as Markdown and as built: the differences are the repairs of the December 20 entry and nothing else (/kt 3 headings; /neuroscience 7 blocks removed or changed and 3 in their place; All Publications 32 and 19). The search box and the filters pass the same 30 checks in WebKit.

The December 28 run asked whether Compositional Symmetry as Compression (PMLR 282) belongs in All Publications. The list answers as the December 20 repairs did: the paper is on All Publications as well as on /kt, under the rule that every journal paper and preprint with Giulio among the authors is listed there.

## 2026-12-28 (scheduled run)

Retitled WP0218 on /kt and in News: version 0.5.0 (December 24, [version DOI](https://doi.org/10.5281/zenodo.25609878)) is titled "Stable Patterns under Information Exchange: The Algorithmic Persistence Balance" (formerly "What Flows When Information Is Conserved?"). The /kt entry keeps the [concept DOI](https://doi.org/10.5281/zenodo.21976830), states the version and the former title, and has a summary rewritten from the new abstract, which now centers on the proof of the Algorithmic Persistence Balance. A December News item announces the new title; the August News item and its link label name the new title.

WP0006 (Compositional Symmetry as Compression) has version 1.0.0 in Calliope with its PMLR 282 venue; /kt already lists the PMLR paper and its Zenodo concept DOI and states no version, so nothing changed. The paper is not in All Publications on /stimulation; whether a workshop proceedings paper with an arXiv preprint belongs there is left for Giulio.

Sources: Calliope (61 public records with Ruffini among the authors), the Paper Fox tracker (no new rows), PubMed in place of OpenAlex (2 records entered since October 29, both already listed: JAMA Network Open ADHD trial and the Entropy regulator paper), and the bioRxiv tool for the 11 listed preprints (api.openalex.org and api.biorxiv.org are blocked from the cloud environment). None of the preprints has a new journal version; the medRxiv depression trial reports its Molecular Psychiatry version, already listed.

Excluded: nothing. Pending: the question on WP0006 in All Publications.

## 2026-12-21 (scheduled run)

Added the [JAMA Network Open trial of home-based tDCS in children and adolescents with ADHD](https://doi.org/10.1001/jamanetworkopen.2026.46972) (9, e2646972, December 2026) to All Publications on /stimulation, with a summary from the PubMed abstract, and to News. Updated WP0184 to [version 0.5.2](https://doi.org/10.5281/zenodo.25297571) on /neuroscience, in All Publications and in News; the title is unchanged, and the summary still matches the current abstract.

Sources: Calliope (61 public records with Ruffini among the authors), the Paper Fox tracker, PubMed in place of OpenAlex (3 records entered since October 22; the two Entropy papers are already listed), and the bioRxiv tool for the 11 listed preprints (api.openalex.org and api.biorxiv.org are blocked from the cloud environment). None of the preprints has a new journal version. The medRxiv depression trial (2025.02.12.25322157) reports its Molecular Psychiatry version, which All Publications already lists under 2026; the 2025 section still also lists the preprint as a separate entry, left for the publication-list cleanup in todo.md.

Excluded: nothing new. Pending: nothing new.

## 2026-12-20 (one publication list, by hand)

The lists of /kt, /neuroscience and All Publications moved into `content/publications.json`, one record per paper, from which the pages are now written (README.md, "Publication list"). The three pages held 406 entries (29, 91 and 286); the list holds 287 records, of which 29 are on /kt, 88 on /neuroscience and 274 on All Publications. A script merged the entries and applied the changes below; each built page was then compared, block by block, with the page as it was live, and every difference is one of these changes. Giulio approved the single list, the removal of the fragments and the search for addresses and years on December 20.

**Removed, not papers (9).** Fragments of reference lists and stray words that had been listed as papers on All Publications:

- Pascal 2145 Benquet, and Fabrice Wendling (was under 2024)
- Ab-1967 eye Mekonnen, Ricardo Salvador, Aureli Soria-Frisch, Carles Grau, Stephen Dunne, 1968 and Pedro C. … (was under 2013)
- graduate division (was under 1995)
- prodon, Mohit Chopra, Davide Cappon, and Alvaro Pascual-Leone (was under 1973)
- STIMULATION (was under Unknown)
- Fernando E 2041 Rosas, Narsis A Kiani, Adrián Ponce-Alvarez, Morten L Kringelbach, Robin 2042 Carhart-Harris, … (was under Unknown)
- 2126 plaisir, Ronald B. Postuma, Marta Castellano, and Aureli Soria-Frisch. Algorithmic 2127 complexity of … (was under Unknown)
- Al-1278 varo Pascual-Leone (was under Unknown)
- Group 2152 level montage optimization in transcranial electrical stimulation (was under Unknown)

**Removed, second copies (7).** The paper stays listed once:

- Complex spatiotemporal oscillations emerge from transverse instabilities in large-scale … (Unknown): second copy (repository address) of the entry under 2023, same summary
- Comparison between an exact and a heuristic neural mass model with second-order synapses (Unknown): second copy (repository address) of the entry under 2023, same summary
- Convolutional neural network MRI segmentation for fast and robust optimization of … (2020): second copy (file host) of the bioRxiv entry of 2020, same summary
- Information, complexity, brains and reality (2007): entry without a link; the paper is listed with its arXiv address under 2007
- Models, networks and algorithmic complexity. arXiv 2016 (Unknown): entry without a link; the paper is listed with its arXiv address under 2016
- Comparison of medical and consumer wireless EEG systems for use in clinical trials, … (2017): entry without a link; the paper is listed with its address under 2017
- Proxemics with Multiple Dynamic Characters in an Immersive Virtual Environment. ACM … (2010): entry without a link; the paper is listed with its address under 2010

**Addresses added (6).** Found in Crossref or OpenAlex, with Ruffini among the authors:

- Editorial overview: Neuromodulation: https://doi.org/10.1016/j.cobme.2018.12.001
- TH-199. Towards model-driven tES in epilepsy: From SEEG to optimized stimulation protocols: https://doi.org/10.1016/j.clinph.2022.07.385
- TH-230. Mechanistic understanding of Alzheimer's disease through hybrid brain models: …: https://doi.org/10.1016/j.clinph.2022.07.416
- N° 291–ERC Galvani–Pilot study 2: Impact of transcranial current stimulation on brain …: https://doi.org/10.1016/j.clinph.2023.03.273
- N° 110–Effects of a personalized tDCS protocol on magnetoencephalography source …: https://doi.org/10.1016/j.clinph.2023.03.113
- PARIS Interferometric Processor Analysis and Experimental Results: Theoretical …: https://arxiv.org/abs/physics/0011027; year 2000

**Years set (9).** Entries that All Publications filed under "Unknown":

- An Algorithmic Agent Model of Pure Awareness and Minimal Experiences: 2024 (PsyArXiv preprint, first version 2024 (10.31234/osf.io/fgxec_v1))
- An algorithmic information theory of consciousness (annotated): 2017 (annotated copy of the 2017 paper)
- Steady-state changes induced by external electric fields in different neocortical neuron …: 2022 (abstract of BARCCSYN 2022 (stated in its address))
- EFFECTS OF TRANSCRANIAL DIRECT CURRENT STIMULATION (tDCS) ON SENSORY EVOKED POTENTIALS: A …: 2010 (conference paper, Neurocomp 2010 (HAL hal-00553425))
- Closed-Loop tCS technology enabling treatment of disorders of consciousness: 2019 (file uploaded to ResearchGate in June 2019; no other date found)
- Strategies for targeting brain networks in consciousness using tCS: 2019 (file uploaded to ResearchGate in June 2019; no other date found (was under 2004 on /neuroscience))
- Project Presentation: 2008 (SAFERIDER deliverable D10.1, dated May 2008 on its cover)
- HIVE 2010 Abstract: 2010 (year stated in the title)
- PARIS Interferometric Processor Analysis and Experimental Results: 2000 (with its address, above)

**Listed on All Publications too (4).** Papers that only /kt or /neuroscience listed, against the rule that every journal paper and preprint is on All Publications:

- The Algorithmic Regulator: published in Entropy 28(3), 257 on February 26, 2026 (Crossref); /kt gave the arXiv preprint as the main link, under 2025, and All Publications did not list the paper
- Compositional Symmetry as Compression: Lie Pseudogroup Structure in Algorithmic Agents: a proceedings paper (PMLR 282) belongs on All Publications too
- The 2D Ising model, criticality and AIT: a bioRxiv preprint belongs on All Publications too
- Neural Encoding through Hierarchical Amplitude Modulation: a bioRxiv preprint belongs on All Publications too

**Other changes.** On /kt, The Algorithmic Regulator now has its Entropy DOI as the main link and stands under 2026 (it gave the arXiv preprint first, under 2025); Neural geometrodynamics stands under 2024 (Entropy 26, 90 appeared on January 22, 2024), not 2023; the preprint link of AIT Foundations of Structured Experience is set off with a dot like the others. On /neuroscience the section "2004" is gone: it held Strategies for targeting brain networks (now 2019) and two second copies. On All Publications the sections "1973" and most of "Unknown" are gone. Six records changed place within their year (2026, 2024, 2022) so that one order serves /kt and the lists.

**Left as they are, for Giulio to decide.** 9 records have no address (none was found): Laminar Neural Mass Model for Representing Alzheimer's … (2024); Transcranial Direct Current Stimulation Modulates … (2020); Deep networks using auto-encoders for PD prodromal analysis (2017); Optimized Multielectrode tDCS Modulates Corticolimbic … (2015); HIVE 2010 Abstract (2010); D3. 1 Visions, Roadmaps, the ERA [Issue I] (2007); New development of nano-and microsensors for monitoring of … (2005); EDUCATIONAL TUTORIAL A BRIEF INTRODUCTION TO REMOTE SENSING … (Unknown); Ionospheric GPS research projects at the IEEC-ESD (Unknown). Three records have no year: A Grand Challenge for Presence; EDUCATIONAL TUTORIAL A BRIEF INTRODUCTION TO REMOTE SENSING …; Ionospheric GPS research projects at the IEEC-ESD. Two entries may not belong: "Project Presentation" (2008) is a deliverable of the SAFERIDER project whose cover names two other authors, and "Clinical Trials and Investigations" (2020) is the contents page of a journal issue. 5 summaries are cut off after a word or two (for example "Objective."). These groups may each be one paper listed more than once (a preprint and its journal version, or two addresses of one article):

- Repeated net-tDCS of the hypothalamus appetite-control network … (2025) / Repeated net-tDCS of the hypothalamus appetite-control network … (2024)
- Local and distributed fMRI changes induced by 40 Hz gamma tACS of the … (2022) / Research Article Local and Distributed fMRI Changes Induced by 40Hz … (2022) / Local and distributed fMRI changes induced by 40Hz gamma tACS of the … (2021)
- Transcranial Direct Current Stimulation to the Left Dorsolateral … (2021) / Transcranial direct current stimulation to the left dorsolateral … (2021)
- Deep learning convolutional neural networks discriminate adult ADHD … (2020) / A deep learning approach with event-related spectral EEG data in … (2019)
- Clinical drivers for personalization of transcranial current … (2020) / Clinical Drivers for Personalization (2020)
- Algorithmic complexity of EEG for prognosis of neurodegeneration in … (2019) / Algorithmic complexity of EEG as a prognosis biomarker of … (2017)
- An algorithmic information theory of consciousness (2017) / An algorithmic information theory of consciousness (annotated) (2017)
- Optimized multielectrode tDCS modulates corticolimbic networks (2017) / Optimized Multielectrode tDCS Modulates Corticolimbic Networks: A … (2015)
- Conscious brain-to-brain communication using noninvasive technologies (2016) / Conscious brain-to-brain communication in humans using non-invasive … (2015) / Conscious brain-to-brain communication in humans using non-invasive … (2014)
- Effects of transcranial Direct Current Stimulation (tDCS) on cortical … (2013) / EFFECTS OF TRANSCRANIAL DIRECT CURRENT STIMULATION (tDCS) ON SENSORY … (2010) / Effects of transcranial direct current stimulation (tDCS) on sensory … (2010)
- Market Analysis of Presence Technologies and Applications: an Update (2009) / A market overview on Presence technologies and applications (2008)

The weekly job is unchanged except that it edits the list (site-update/README.md); `scripts/site_update_check.py` reads the list and follows the same 28 preprints as before.

## 2026-12-18 (local publication)

The [December preprint of WP0185](https://doi.org/10.5281/zenodo.25395408) includes the supplement. News and the two research lists now show version 0.14.0 with seven authors. The concept DOI resolves to this version. The [interactive essay](https://www.giulioruffini.com/blogs/the-beat-between-two-currents-blog.html) links to the specific version and its [own print edition](https://doi.org/10.5281/zenodo.25395029). These updates affect only WP0185 and WP0289.

## 2026-12-18 (first test run of the scheduled task, not published)

The run read Calliope, the Paper Fox tracker and the bioRxiv tool, prepared both held-back items (the JAMA Network Open ADHD trial in All Publications and News; WP0184 version 0.5.2) and built the site, but GitHub refused the push with 403: the Claude GitHub App has no access to this repository. OpenAlex and the bioRxiv API were unreachable from the cloud environment; the bioRxiv tool covered the 11 listed preprints. Nothing reached main, so the next run finds the same two items.

## 2026-12-18 (baseline, set up by hand)

`seen.json` records the 60 public Calliope records with Ruffini among the authors as of today, the Paper Fox rows with Ruffini among the authors, and the OpenAlex works since 2025-11-13. Two items were left out of the baseline on purpose, so that the first scheduled run has real work: the JAMA Network Open paper on home-based tDCS in children and adolescents with ADHD (10.1001/jamanetworkopen.2026.46972, in Paper Fox, missing from the site) and version 0.5.2 of WP0184 (the site states 0.5.1).

Excluded by policy: the posters WP0225 (ICMNS 2025) and WP0259 (BARCCSYN 2022); the correction to the Molecular Psychiatry multichannel tDCS trial (10.1038/s41380-026-03780-4).
