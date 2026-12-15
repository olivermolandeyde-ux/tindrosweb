// SPDX-License-Identifier: Apache-2.0

export interface Layer {
  number: string;
  name: string;
  description: string;
  state: 'built' | 'underway' | 'planned';
  stateLabel: string;
}

export const TINDR_LAYERS: readonly Layer[] = [
  {
    number: '01',
    name: 'tindr-boot',
    description: 'A UEFI loader. It loads the kernel as an ELF file, exits boot services, and hands over the memory map, framebuffer and firmware tables.',
    state: 'built',
    stateLabel: 'Built',
  },
  {
    number: '02',
    name: 'Kernel',
    description: 'Hardware layer, virtual memory, interrupts and time are in place. Weaves are underway in M3. Gates, the Ledger and the Registry are planned.',
    state: 'underway',
    stateLabel: 'Underway',
  },
  {
    number: '03',
    name: 'User-space drivers',
    description: 'A driver model and user-space drivers. A killed driver should restart without taking the machine down.',
    state: 'planned',
    stateLabel: 'Planned',
  },
  {
    number: '04',
    name: 'Hearth & Registry',
    description: 'Hearth supervises services and restarts them after a crash. The Registry keeps track of what the system and apps provide.',
    state: 'planned',
    stateLabel: 'Planned',
  },
  {
    number: '05',
    name: 'File systems & Unix layer',
    description: 'VFS, TindrFS, GPT, FAT reading, processes, pipes, a TTY, a shell and our own core utilities.',
    state: 'planned',
    stateLabel: 'Planned',
  },
  {
    number: '06',
    name: 'Runtime',
    description: 'Our own libc and Rust runtime, an initrd, and crash reports.',
    state: 'planned',
    stateLabel: 'Planned',
  },
  {
    number: '07',
    name: 'Graphics & UI',
    description: 'A vector library and a text engine already draw the boot and panic screens. A compositor, UI toolkit and desktop are planned.',
    state: 'underway',
    stateLabel: 'In part',
  },
  {
    number: '08',
    name: 'Desktop & apps',
    description: 'Window management, a command palette, notifications, settings, a file manager, a terminal, a text editor and the first system apps.',
    state: 'planned',
    stateLabel: 'Planned',
  },
] as const;

export const TINDR_PRINCIPLES: readonly { title: string; body: string }[] = [
  {
    title: 'Capabilities, not root.',
    body: 'A task should only touch what it holds a handle to. That Ledger is planned for a later milestone. The idea already shapes the design.',
  },
  {
    title: 'A small kernel. Everything else restartable.',
    body: 'Drivers and services will live in user space and be supervised by Hearth. A crash should restart a component, never the machine.',
  },
  {
    title: 'Discover, never assume.',
    body: 'Hardware is found through ACPI and the device tree. The kernel does not hard-code machine addresses from a particular emulator.',
  },
  {
    title: 'Proof over claims.',
    body: 'A feature is not done until an automated test proves it in QEMU on both architectures. Golden screenshots are compared with zero tolerance.',
  },
  {
    title: 'Norwegian from day one.',
    body: 'UTF-8 everywhere. The letters æ, ø and å work in the font, in the keyboard plan, in file names and in sorting.',
  },
  {
    title: 'Own expression.',
    body: 'Nordic, calm, sharp and fast. Design tokens live in one file. Light and dark mode are part of the system plan. No imitation of other desktops.',
  },
] as const;

export const TINDR_COMPONENTS: readonly { term: string; meaning: string }[] = [
  { term: 'Weave', meaning: 'A schedulable thread. User Weaves are preempted every 10 ms; a Weave that faults is stopped and the kernel keeps running.' },
  { term: 'Gate', meaning: 'A controlled channel for messages and calls between tasks. Planned for M4.' },
  { term: 'Ledger', meaning: 'Handles with rights, so a task can only touch what it has been given. Planned for M4.' },
  { term: 'Registry', meaning: 'The record of services and interfaces. Planned for M4.' },
  { term: 'Hearth', meaning: 'The supervisor that restarts services after a crash. Planned for M6.' },
  { term: 'TindrFS', meaning: 'Tindr’s own file system, consistent through power loss. Planned for M8.' },
] as const;
