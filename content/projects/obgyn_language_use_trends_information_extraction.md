Title: Language Use Trends in OBGYN Research
Date: 2024-01-01
Category: projects
Slug: obgyn-language-use-trends-information-extraction
Tags: Information Extraction, Natural Language Processing 
Summary: Used MetaMap to map terms in the abstract to MeSH terms 
Project: Language Use Trends in OBGYN Research
Project_slug: obgyn-language-use-trends
Section: Information Extraction
Section_order: 22
Status: published

### Filtering

I created a controlled vocabulary from a subset of MESH terms which were related to OBGYN. 

&nbsp;

I processed the paper titles and abstracts using MetaMap in a Python script to identify the the concepts and terms in this controlled vocabulary. Extra conditions were added for some terms that were ambiguous.

&nbsp;

Using the concepts extracted and the controlled vocabulary I filtered down the 4.8 million papers to 955,626.

### Classifying the Papers

We were interested in the trends in gendered language so three classes were created: gendered, gender neutral, and transgender. The assignment of multiple classes was allowed. Using the MetaMap concepts along with extra conditions to reduce false-positive matches we identified language belonging to these classes. 

&nbsp;

A set of conditionals was used to assign each paper to one or multiple classes and to further reduce false-positive matches. 


---
