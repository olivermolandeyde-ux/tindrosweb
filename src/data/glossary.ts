// SPDX-License-Identifier: Apache-2.0

export interface GlossaryTerm {
  term: string;
  short: string;
  body: string;
  tag: 'Varde' | 'Tindr' | 'Compiler' | 'Process';
}

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    term: 'Varde',
    short: 'A cairn. A stack of stones that marks the trail.',
    body: 'In this project, Varde is the programming language made for Tindr. You use it to build both apps and services.',
    tag: 'Varde',
  },
  {
    term: 'Tindr',
    short: 'A mountain peak.',
    body: 'An original desktop operating system for x86-64 and AArch64, written in Rust from an empty directory. Varde is its language.',
    tag: 'Tindr',
  },
  {
    term: 'Compiler',
    short: 'The program that translates source code.',
    body: 'Varde’s compiler turns Varde code into something the machine can run. Since V10 it is written in Varde and compiles itself.',
    tag: 'Compiler',
  },
  {
    term: 'Self-hosting',
    short: 'A language that can build its own compiler.',
    body: 'When a compiler is written in its own language and can compile its own source code, it proves the language is mature enough for a large, demanding program.',
    tag: 'Compiler',
  },
  {
    term: 'Stage 0, 1, 2, 3',
    short: 'The steps that prove self-hosting.',
    body: 'Stage 0 is the old Rust compiler. It builds stage 1, the Varde compiler. Stage 1 builds stage 2. Stage 2 builds stage 3. When stage 2 and stage 3 are identical, the compiler stands on its own feet.',
    tag: 'Compiler',
  },
  {
    term: 'Lexer',
    short: 'The first step in the compiler.',
    body: 'It splits text into words and symbols such as fn, main and (.',
    tag: 'Compiler',
  },
  {
    term: 'Parser and AST',
    short: 'Finding the structure of a program.',
    body: 'The parser reads the pieces and finds the structure, like finding the parts of a sentence. The result is a tree called the AST, short for abstract syntax tree.',
    tag: 'Compiler',
  },
  {
    term: 'Type check',
    short: 'Checking that the program fits together.',
    body: 'It stops you adding a number to a piece of text by accident, and says what type every value has.',
    tag: 'Compiler',
  },
  {
    term: 'Backend',
    short: 'The last part of the compiler.',
    body: 'It writes the finished machine code. Varde also has a backend for WebAssembly, a compact and safe code format that Tindr runs.',
    tag: 'Compiler',
  },
  {
    term: 'Differential test',
    short: 'Two implementations, one required result.',
    body: 'We run the new Varde code and the old Rust code on the same files and require exactly the same output.',
    tag: 'Process',
  },
  {
    term: 'Weave',
    short: 'A schedulable thread in Tindr.',
    body: 'User Weaves are preempted every 10 ms. A Weave that faults is stopped; the kernel keeps running.',
    tag: 'Tindr',
  },
  {
    term: 'Gate',
    short: 'A controlled channel between tasks.',
    body: 'Tasks send messages and make calls over Gates. Planned for Tindr M4.',
    tag: 'Tindr',
  },
  {
    term: 'Ledger',
    short: 'Handles with rights, instead of root.',
    body: 'A task can only touch what it holds a handle to. Planned for Tindr M4.',
    tag: 'Tindr',
  },
  {
    term: 'Hearth',
    short: 'The restartable service supervisor.',
    body: 'Hearth watches over services and restarts them after a crash. Planned for Tindr M6.',
    tag: 'Tindr',
  },
] as const;

export interface DocEntry {
  file: string;
  about: string;
}

export const DOC_MAP: readonly DocEntry[] = [
  { file: 'AGENTS.md', about: 'The working rules for anyone who develops the project, human or AI.' },
  { file: 'docs/STATE.md', about: 'Where we are right now, and the next concrete task.' },
  { file: 'docs/ROADMAP.md', about: 'The whole V10–V15 plan in plain language. You are reading its web version.' },
  { file: 'docs/IDE-ROADMAP.md', about: 'The plan for Varde IDE 1.0–4.0.' },
  { file: 'docs/milestones/', about: 'Detailed technical plans for each milestone, with tests.' },
  { file: 'docs/decisions.md', about: 'Technical decisions (D1, D2 …) with the reasons behind them.' },
  { file: 'docs/journal.md', about: 'The development history: what was done and the evidence for it.' },
  { file: 'docs/reports/', about: 'A report and grades after every milestone.' },
  { file: 'docs/STUBS.md', about: 'Known gaps and temporary solutions.' },
  { file: 'docs/spec.md', about: 'The language specification, in English.' },
  { file: 'docs/guide-no.md · docs/guide-en.md', about: 'The language guide for people who are going to write Varde, in Norwegian and English.' },
  { file: 'docs/FOR-TINDR.md', about: 'What Tindr developers need to know about changes to the contract.' },
] as const;
