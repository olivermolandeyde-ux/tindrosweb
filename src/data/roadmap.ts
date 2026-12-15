// SPDX-License-Identifier: Apache-2.0

export type MilestoneStatus = 'done' | 'next' | 'planned';

export interface RoadmapStep {
  id: string;
  code: string;
  numeral: string;
  title: string;
  status: MilestoneStatus;
  statusLabel: string;
  summary: string;
  points: readonly string[];
  note?: string;
}

export const VARDE_STEPS: readonly RoadmapStep[] = [
  {
    id: 'foundation',
    code: 'V0–V9',
    numeral: '00–09',
    title: 'The foundation',
    status: 'done',
    statusLabel: 'Delivered',
    summary:
      'The language, the first Rust compiler, the standard library, the UI syntax and every early tool.',
    points: [
      'A WebAssembly engine of its own, plus backends for x86-64 and ARM64 machine code.',
      'A language server, a formatter, a package tool and hot reload.',
      'Varde 1.0 is tagged as v9.',
    ],
    note: 'V0–V9 were built before the self-hosting era. V10 is the point where Varde took over its own compiler.',
  },
  {
    id: 'v10',
    code: 'V10',
    numeral: '10',
    title: 'Varde compiles itself',
    status: 'done',
    statusLabel: 'Delivered',
    summary:
      'The whole compiler is written again in Varde. It compiles its own source code without help from the Rust compiler.',
    points: [
      '`just bootstrap` from a clean copy produces stage 1, stage 2 and stage 3. Stage 2 and stage 3 are identical, byte for byte.',
      'The Varde compiler builds every program in tests/run and all 22 examples with the right output.',
      'There is no hidden link to the Rust compiler. Bad source code gives the right error code, line and column. No memory leaks.',
      'Performance targets from V7 still hold.',
    ],
    note: 'Tag v10. Reports: docs/reports/v10.md, v10.3.md through v10.7.md.',
  },
  {
    id: 'v11',
    code: 'V11',
    numeral: '11',
    title: 'A mature language',
    status: 'done',
    statusLabel: 'Delivered',
    summary:
      'A full pass over the language itself, so that it becomes complete and consistent.',
    points: [
      'A complete language specification: what is allowed, and what it means.',
      'A mature type system, clear language rules, and error handling with thought behind it.',
      'Error messages in Norwegian and English, with suggestions for how to fix them.',
      'Memory handling and security reviewed as one part of the language.',
      'The #versjon N marker is in place for language versioning.',
    ],
    note: 'Some documentation scores were below 5 in the V11 report; that is recorded openly.',
  },
  {
    id: 'v12',
    code: 'V12',
    numeral: '12',
    title: 'Developer tools',
    status: 'done',
    statusLabel: 'Delivered',
    summary:
      'The tools a developer uses every day, so it is fast and safe to write, read and fix Varde code.',
    points: [
      'LSP language server: symbols, references, rename, formatting, signature help and colours.',
      'Formatter (varde fmt) and a function-level debugger (varde debug, varde dap).',
      'A profiler for instructions per function (varde profile). Memory profiling is not built.',
      'A VS Code extension in editors/vscode/. It has not been run inside VS Code yet.',
    ],
    note: 'Decision D172: the tools stay in Rust, and VS Code is the first editor.',
  },
  {
    id: 'v13',
    code: 'V13',
    numeral: '13',
    title: 'Package ecosystem',
    status: 'done',
    statusLabel: 'Delivered',
    summary:
      'A way to share code: a package manager, dependencies, safe versioning and a folder-based registry.',
    points: [
      'A package can use other packages. You know exactly which version is in use.',
      'The registry is a folder with checksums (D179, branch v10).',
      'An online network registry is not built. Where it lives, who runs it and how packages are checked for security are still open.',
      'Packages are source code and cannot carry Tindr uses.',
    ],
    note:
      'A network registry, its owner and its security model are not decided. See docs/STUBS.md and docs/reports/v13.md.',
  },
  {
    id: 'v14',
    code: 'V14',
    numeral: '14',
    title: 'Advanced features & Varde IDE 1.0',
    status: 'next',
    statusLabel: 'Next',
    summary:
      'Two tracks: the advanced language features that earn their place, and one complete place to write, build, run and test Varde.',
    points: [
      'Advanced language features: not decided yet. The V10 rule still holds: no language feature without a documented need.',
      'Varde IDE 1.0. The plan lives in docs/IDE-ROADMAP.md, with IDE 2.0 to 4.0 mapped beyond it.',
      'What the IDE is built with, and when later IDE versions arrive, is still open.',
      'The finish line for V14 is not set yet; it will be written in docs/milestones/v14.md.',
    ],
    note: 'IDE work starts here, not earlier. This is the current focus of the route.',
  },
  {
    id: 'v15',
    code: 'V15',
    numeral: '15',
    title: 'Ready for production',
    status: 'planned',
    statusLabel: 'Ahead',
    summary:
      'Varde becomes stable and reliable enough for serious use in large projects.',
    points: [
      'Quality: thorough testing of everything.',
      'Performance: fast programs and fast compilation.',
      'Stability: few bugs, and no surprises.',
      'Documentation that works for beginners and experts alike, plus long-term compatibility: code written today should run on future versions.',
    ],
    note: 'The finish line is not set yet; it will be written in docs/milestones/v15.md.',
  },
] as const;

export interface TindrMilestone {
  code: string;
  title: string;
  status: 'done' | 'current' | 'planned';
  summary?: string;
}

/** Public Tindr OS milestone snapshot from November 2026. */
export const TINDR_MILESTONES: readonly TindrMilestone[] = [
  { code: 'M0', title: 'Foundation', status: 'done', summary: 'Repository, pinned toolchain, just commands, host-side test runner and a minimal UEFI app on both architectures.' },
  { code: 'M1', title: 'Boot and screen', status: 'done', summary: 'A UEFI loader, a calm boot screen, a serial log and a carefully designed panic screen.' },
  { code: 'M2', title: 'Memory and interrupts', status: 'done', summary: 'Frame allocator, kernel heap, own page tables with write xor execute, exception vectors and a 1 kHz timer.' },
  { code: 'M3', title: 'Weaves and syscalls', status: 'current', summary: 'The kernel moves into the higher half and starts running user code. User Weaves are preempted every 10 ms.' },
  { code: 'M4', title: 'Tasks, Gates, Ledger, Registry', status: 'planned', summary: 'Separate address spaces, rights-bearing handles, messages over Gates, shared memory and ELF loading.' },
  { code: 'M5', title: 'SMP and scheduler', status: 'planned' },
  { code: 'M6', title: 'Hearth and user space', status: 'planned' },
  { code: 'M7', title: 'Drivers', status: 'planned' },
  { code: 'M8', title: 'TindrFS', status: 'planned' },
  { code: 'M9', title: 'Unix layer and shell', status: 'planned' },
  { code: 'M10', title: 'Graphics', status: 'planned' },
  { code: 'M11', title: 'UI toolkit', status: 'planned' },
  { code: 'M12', title: 'Desktop and apps', status: 'planned' },
  { code: 'M13', title: 'Networking', status: 'planned' },
  { code: 'M14', title: 'App model and security', status: 'planned' },
  { code: 'M15', title: 'System image and update', status: 'planned' },
  { code: 'M16', title: 'Performance', status: 'planned' },
  { code: 'M17', title: 'Real hardware', status: 'planned' },
  { code: 'M18', title: 'Sound and media', status: 'planned' },
  { code: 'M19', title: 'Compatibility and SDK', status: 'planned' },
  { code: 'M20', title: 'The Tindr experience', status: 'planned' },
  { code: 'M21', title: 'Browser', status: 'planned' },
  { code: 'M22', title: 'Tindr 1.0', status: 'planned' },
] as const;

export const TINDR_PROMISES: readonly string[] = [
  'Cold start to a usable desktop in under 3 s.',
  'An idle desktop uses under 150 MB of memory.',
  'Core apps show their first frame in under 100 ms.',
  'The compositor holds 60 frames a second, with 99 percent of frames under 16.6 ms.',
  'System search answers in under 50 ms over 100,000 files.',
  'A crash in a driver, a service or an app never takes the system down.',
  'Power loss never corrupts the file system. Updates are atomic and roll back on failure.',
  'Every app is sandboxed by default and reaches only what it has been given.',
  'No telemetry, ads, or forced accounts. Uninstall leaves nothing behind.',
  'The whole system image is under 300 MB.',
] as const;

export const V10_PARTS: readonly { code: string; name: string }[] = [
  { code: 'V10.2', name: 'Lexer in Varde' },
  { code: 'V10.3', name: 'Parser and AST in Varde' },
  { code: 'V10.4', name: 'Type check in Varde' },
  { code: 'V10.5', name: 'IR and WebAssembly backend' },
  { code: 'V10.6', name: 'The whole language: apps, services, async, protocols, comptime' },
  { code: 'V10.7', name: 'Self-hosting: stage 1 → stage 2 → stage 3' },
  { code: 'V10.8', name: 'Hardening: clean checkout, CI, both architectures, docs, tag' },
] as const;

export const OPEN_QUESTIONS: readonly { question: string; before: string }[] = [
  { question: 'What an older language version (#versjon N) means when the first language break arrives.', before: 'The first language break' },
  { question: 'Whether the tools (LSP, formatter, package manager) should be rewritten in Varde.', before: 'Settled in V12 (D172: no, Rust)' },
  { question: 'Which editors to support first.', before: 'Settled in V12 (D172: VS Code)' },
  { question: 'Where the package registry lives, who runs it and how security works.', before: 'A folder and checksums exist (D179); a network registry is not decided' },
  { question: 'Which advanced language features arrive in V14.', before: 'V14' },
  { question: 'What the IDE is built with, and when IDE 2.0–4.0 arrive.', before: 'V14 (see docs/IDE-ROADMAP.md)' },
  { question: 'When STATUS: DONE is set, and when V9 is no longer the end goal.', before: 'Oliver decides' },
] as const;
