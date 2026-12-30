# ObsidianUI — Split Showcase

[Canonical page](https://www.obsidianui.dev/docs/split-showcase) · [Agent guide](https://www.obsidianui.dev/agent-instructions.md)

A split showcase component with two interactive partner cards separated by a dotted divider. Features outward spring shift on hover, expanding rounded corners, and smooth Apple-style transitions.

## Preview

[Open the interactive component preview](https://www.obsidianui.dev/docs/split-showcase)

```tsx
import { SplitShowcase } from '@/components/block/split-showcase'

export function Demo() {
  return (
    <SplitShowcase />
  )
}
```

## Install using CLI

```bash
npx shadcn@latest add "https://www.obsidianui.dev/r/split-showcase.json"
```

## Install manually — complete source

Download the complete manifest: [split-showcase.json](https://www.obsidianui.dev/r/split-showcase.json). It includes every required local file and package dependency.

Install the listed package dependencies in your React project:

```bash
npm install clsx motion tailwind-merge
```

Resolve @components/, @ui/, @lib/, and @hooks/ targets through your components.json aliases. For example, @components/block/example.tsx maps to src/components/block/example.tsx when components is @/components and @/\* resolves to src/\*. Do not create a literal @components directory. Preserve existing files deliberately and keep the use client directive where present.

### components/block/split-showcase.tsx

Installation target: `@components/block/split-showcase.tsx`

```tsx
"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface SplitShowcaseItem {
  id?: string;
  title?: React.ReactNode;
  tag?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export interface SplitShowcaseProps {
  items?: [SplitShowcaseItem, SplitShowcaseItem] | SplitShowcaseItem[];
  className?: string;
  children?: React.ReactNode;
  compact?: boolean;
}

export function VercelLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-6 sm:h-7 w-auto max-w-[140px] sm:max-w-[200px] text-foreground", className)}
      viewBox="0 0 261 52"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M59.8 52H0L29.9 0zm67.82-38.45q4.9 0 8.81 2.13a15.5 15.5 0 0 1 6.22 6.32q2.3 4.2 2.38 10.26v2.06h-26.35q.27 4.4 2.58 6.92 2.38 2.47 6.36 2.47a8.4 8.4 0 0 0 7.76-4.93l9.16.67q-1.68 4.98-6.29 7.99t-10.63 3q-5.53 0-9.64-2.27a16 16 0 0 1-6.43-6.46 20 20 0 0 1-2.31-9.72q0-5.52 2.3-9.72a16 16 0 0 1 6.44-6.46 20 20 0 0 1 9.64-2.26m62.55 0q4.47 0 8.18 1.66a15.3 15.3 0 0 1 6.15 4.6q2.38 3 2.87 7.05l-9.23.47a8 8 0 0 0-2.8-5 7.7 7.7 0 0 0-5.17-1.86q-4.33 0-6.7 3-2.4 3-2.39 8.52t2.38 8.52q2.37 3 6.71 3 3.15 0 5.39-1.87 2.24-1.92 2.72-5.46l9.3.4a14.7 14.7 0 0 1-2.87 7.33 16 16 0 0 1-6.15 4.86 21 21 0 0 1-8.39 1.66q-5.53 0-9.64-2.26a16 16 0 0 1-6.44-6.46 20 20 0 0 1-2.3-9.72q0-5.52 2.3-9.72a16 16 0 0 1 6.44-6.46 20 20 0 0 1 9.64-2.26m38.66 0q4.9 0 8.8 2.13a15.5 15.5 0 0 1 6.22 6.32q2.31 4.2 2.38 10.26v2.06h-26.35q.28 4.4 2.58 6.92 2.38 2.47 6.36 2.47a8.4 8.4 0 0 0 7.77-4.93l9.15.67q-1.68 5-6.29 7.99t-10.62 3q-5.53 0-9.65-2.27a16 16 0 0 1-6.43-6.46 20 20 0 0 1-2.31-9.72q0-5.52 2.3-9.72a16 16 0 0 1 6.44-6.46 20 20 0 0 1 9.64-2.26M86.9 36.69l17.24-34.33h10.8L89.96 49.63h-6.12L58.85 2.36h10.81zm71.62-15.55a11 11 0 0 1 2.47-4.48q2.28-2.31 6.38-2.31h3.4v7.26h-3.47q-2.91 0-4.79.8a5.8 5.8 0 0 0-2.77 2.5q-.9 1.72-.9 4.37v20.35h-8.89V14.35h8.33zm101.73 28.5h-8.95V2.35h8.95zM127.62 20.26q-3.7 0-6 2.2-2.32 2.2-2.87 6.2h17.05q-.48-4.34-2.72-6.33a7.8 7.8 0 0 0-5.46-2.07m101.2 0q-3.7 0-6 2.2-2.31 2.2-2.87 6.2H237q-.5-4.34-2.73-6.33a7.8 7.8 0 0 0-5.46-2.07"
      />
    </svg>
  );
}

export function ServerOSLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-6 sm:h-8 w-auto text-foreground", className)}
      viewBox="0 1 105.3 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.195 5.59002C17.307 5.65502 17.322 5.78002 17.23 5.87002L15.377 7.66202C15.284 7.75202 15.183 7.72202 15.152 7.59802L14.282 4.10102C14.251 3.97602 14.316 3.92602 14.428 3.99102L17.195 5.59002ZM12.902 3.10802C13.0251 3.1895 13.1162 3.31103 13.16 3.45202L14.379 8.34602C14.3922 8.41525 14.3889 8.48662 14.3695 8.55436C14.35 8.6221 14.3149 8.68432 14.267 8.73602L12.163 10.77C12.071 10.86 11.97 10.83 11.939 10.705L9.624 1.40702C9.593 1.28202 9.658 1.23302 9.77 1.29702L12.902 3.10802ZM8.345 1.05802C8.457 0.993016 8.573 1.04202 8.604 1.16802L9.227 3.67002C9.258 3.79502 9.182 3.86802 9.059 3.83202L5.6 2.84002C5.477 2.80402 5.467 2.72302 5.579 2.65802L8.345 1.05802ZM4.051 3.54002C4.1827 3.47279 4.33386 3.45402 4.478 3.48702L9.319 4.87702C9.38541 4.90032 9.44543 4.93888 9.49423 4.98959C9.54303 5.04031 9.57926 5.10176 9.6 5.16902L10.308 8.01102C10.339 8.13602 10.264 8.20902 10.14 8.17402L0.942 5.53202C0.818 5.49702 0.809 5.41502 0.92 5.35102L4.051 3.54002ZM0 6.46602C0 6.33802 0.1 6.26202 0.224 6.29602L2.7 7.00802C2.824 7.04302 2.85 7.14502 2.757 7.23502L0.167 9.73902C0.077 9.82802 0 9.79602 0 9.66702V6.46602ZM0 11.432C0 11.303 0.076 11.125 0.168 11.036L3.79 7.53202C3.84318 7.48625 3.90632 7.45356 3.97438 7.43654C4.04244 7.41953 4.11354 7.41866 4.182 7.43402L6.994 8.24102C7.117 8.27702 7.143 8.37902 7.05 8.46802L0.168 15.125C0.076 15.215 0 15.183 0 15.054V11.432ZM0.505 16.409C0.393 16.345 0.378 16.219 0.47 16.129L2.323 14.338C2.415 14.248 2.516 14.278 2.547 14.402L3.418 17.9C3.449 18.024 3.384 18.074 3.272 18.01L0.505 16.409ZM4.799 18.892C4.67457 18.8115 4.58251 18.6897 4.539 18.548L3.322 13.654C3.30869 13.5849 3.3118 13.5135 3.33108 13.4458C3.35036 13.3781 3.38527 13.3158 3.433 13.264L5.537 11.23C5.629 11.14 5.73 11.17 5.762 11.295L8.076 20.593C8.108 20.718 8.042 20.768 7.931 20.703L4.799 18.892ZM9.355 20.943C9.243 21.008 9.127 20.958 9.096 20.833L8.473 18.33C8.442 18.206 8.518 18.132 8.641 18.168L12.101 19.162C12.224 19.197 12.233 19.279 12.122 19.342L9.355 20.943ZM13.649 18.46C13.5173 18.5272 13.3661 18.546 13.222 18.513L8.381 17.123C8.31459 17.0997 8.25457 17.0612 8.20577 17.0104C8.15697 16.9597 8.12074 16.8983 8.1 16.831L7.392 13.989C7.361 13.864 7.437 13.791 7.56 13.826L16.758 16.468C16.881 16.503 16.891 16.585 16.78 16.649L13.649 18.46ZM17.7 15.534C17.7 15.662 17.6 15.738 17.476 15.704L15 14.991C14.876 14.956 14.85 14.854 14.943 14.764L17.532 12.26C17.624 12.171 17.7 12.203 17.7 12.332V15.534ZM17.7 10.568C17.6922 10.7156 17.6327 10.8558 17.532 10.964L13.909 14.468C13.8558 14.5138 13.7927 14.5465 13.7246 14.5635C13.6566 14.5805 13.5855 14.5814 13.517 14.566L10.705 13.759C10.582 13.723 10.556 13.621 10.649 13.532L17.532 6.87502C17.624 6.78502 17.7 6.81802 17.7 6.94602V10.568Z" />
      <path d="M28.624 18.193C27.3827 18.193 26.344 18.003 25.508 17.623C24.6847 17.243 24.064 16.711 23.646 16.027C23.228 15.343 23.0127 14.564 23 13.69H25.565C25.5783 14.21 25.6923 14.6597 25.907 15.039C26.135 15.419 26.477 15.7167 26.933 15.932C27.389 16.1473 27.978 16.255 28.7 16.255C29.2833 16.255 29.79 16.1853 30.22 16.046C30.65 15.906 30.9793 15.6907 31.208 15.4C31.448 15.096 31.5683 14.716 31.569 14.26C31.569 13.9053 31.512 13.614 31.398 13.386C31.2742 13.135 31.0749 12.929 30.828 12.797C30.5627 12.6323 30.208 12.493 29.764 12.379C29.2239 12.2444 28.6788 12.1303 28.13 12.037C27.4147 11.9299 26.7094 11.7647 26.021 11.543C25.4257 11.3277 24.9253 11.068 24.52 10.764C24.1288 10.4786 23.8152 10.0997 23.608 9.662C23.4053 9.21867 23.304 8.693 23.304 8.085C23.304 7.249 23.513 6.527 23.931 5.919C24.3617 5.311 24.9697 4.84233 25.755 4.513C26.5403 4.171 27.4777 4 28.567 4C29.6437 4 30.562 4.171 31.322 4.513C32.0953 4.855 32.6907 5.33633 33.108 5.957C33.526 6.565 33.7413 7.27433 33.754 8.085H31.208C31.1947 7.59033 31.068 7.185 30.828 6.869C30.588 6.539 30.265 6.29833 29.859 6.147C29.4143 5.98762 28.9443 5.91037 28.472 5.919C27.94 5.919 27.484 5.995 27.104 6.147C26.724 6.287 26.4327 6.496 26.23 6.774C26.0273 7.04 25.926 7.36933 25.926 7.762C25.926 8.19267 26.0273 8.53467 26.23 8.788C26.4453 9.028 26.8063 9.22433 27.313 9.377C27.833 9.529 28.5423 9.681 29.441 9.833C30.049 9.93433 30.6317 10.061 31.189 10.213C31.7463 10.365 32.253 10.593 32.709 10.897C33.165 11.1883 33.5197 11.5937 33.773 12.113C34.039 12.6197 34.172 13.2783 34.172 14.089C34.172 14.8997 33.963 15.6153 33.545 16.236C33.127 16.8567 32.5063 17.338 31.683 17.68C30.8597 18.022 29.84 18.193 28.624 18.193ZM40.077 18.193C39.051 18.193 38.177 17.984 37.455 17.566C36.7463 17.1361 36.1785 16.5088 35.821 15.761C35.441 14.9763 35.251 14.0643 35.251 13.025C35.251 11.9477 35.441 11.0167 35.821 10.232C36.201 9.434 36.7457 8.81967 37.455 8.389C38.1643 7.95833 39.0067 7.743 39.982 7.743C41.096 7.743 42.008 7.99 42.718 8.484C43.44 8.96533 43.9593 9.63667 44.276 10.498C44.5927 11.3593 44.7003 12.3473 44.599 13.462H37.569C37.569 14.108 37.6703 14.6527 37.873 15.096C38.0883 15.5267 38.3797 15.856 38.747 16.084C39.127 16.2993 39.5703 16.407 40.077 16.407C40.6723 16.407 41.1537 16.2803 41.521 16.027C41.901 15.7737 42.1543 15.438 42.281 15.02H44.523C44.4346 15.6499 44.1713 16.2423 43.763 16.73C43.357 17.1987 42.8377 17.5597 42.205 17.813C41.5723 18.0663 40.863 18.193 40.077 18.193ZM37.569 12.189L37.359 11.942H42.509L42.281 12.208C42.3063 11.588 42.224 11.0813 42.034 10.688C41.8629 10.3163 41.5763 10.0098 41.217 9.814C40.8617 9.624 40.45 9.529 39.982 9.529C39.5 9.529 39.082 9.63033 38.728 9.833C38.3641 10.0462 38.0728 10.3639 37.892 10.745C37.6893 11.1383 37.5817 11.6197 37.569 12.189ZM45.921 18.022V7.914H48.068L48.182 9.605H48.258C48.486 8.959 48.8533 8.49667 49.36 8.218C49.88 7.92667 50.469 7.781 51.127 7.781H51.716V10.023H51.431C51.3175 10.0102 51.2033 10.0038 51.089 10.004C50.481 10.004 49.9743 10.1053 49.569 10.308C49.1637 10.498 48.8537 10.7767 48.639 11.144C48.435 11.5107 48.3207 11.9603 48.296 12.493V18.022H45.921ZM55.523 18.022L52.008 7.914H54.554L56.245 13.747L56.948 16.198H57.043L57.746 13.747L59.437 7.914H62.002L58.487 18.022H55.523ZM66.997 18.193C65.971 18.193 65.097 17.984 64.375 17.566C63.6663 17.1361 63.0985 16.5088 62.741 15.761C62.361 14.9763 62.171 14.0643 62.171 13.025C62.171 11.9477 62.361 11.0167 62.741 10.232C63.121 9.434 63.6657 8.81967 64.375 8.389C65.0837 7.959 65.926 7.74367 66.902 7.743C68.016 7.743 68.928 7.99 69.638 8.484C70.36 8.96533 70.8793 9.63667 71.196 10.498C71.512 11.3593 71.6197 12.3473 71.519 13.462H64.489C64.489 14.108 64.5903 14.6527 64.793 15.096C65.0077 15.5267 65.299 15.856 65.667 16.084C66.047 16.2993 66.4903 16.407 66.997 16.407C67.5917 16.407 68.073 16.2803 68.441 16.027C68.821 15.7737 69.0743 15.438 69.201 15.02H71.443C71.3546 15.6499 71.0913 16.2423 70.683 16.73C70.277 17.1987 69.7577 17.5597 69.125 17.813C68.4923 18.0663 67.783 18.193 66.997 18.193ZM64.489 12.189L64.279 11.942H69.429L69.201 12.208C69.2263 11.588 69.144 11.0813 68.954 10.688C68.7829 10.3163 68.4963 10.0098 68.137 9.814C67.7817 9.624 67.37 9.529 66.902 9.529C66.42 9.529 66.002 9.63033 65.648 9.833C65.2841 10.0462 64.9928 10.3639 64.812 10.745C64.6093 11.1383 64.5017 11.6197 64.489 12.189ZM72.841 18.022V7.914H74.988L75.102 9.605H75.178C75.406 8.959 75.7733 8.49667 76.28 8.218C76.8 7.92667 77.389 7.781 78.047 7.781H78.636V10.023H78.351C78.2375 10.0102 78.1233 10.0038 78.009 10.004C77.401 10.004 76.8943 10.1053 76.489 10.308C76.0837 10.498 75.7733 10.7767 75.558 11.144C75.3553 11.5107 75.2413 11.9603 75.216 12.493V18.022H72.841ZM86.151 18.193C85.111 18.193 84.1673 18.0347 83.32 17.718C82.5087 17.4039 81.7712 16.9252 81.154 16.312C80.546 15.704 80.0773 14.963 79.748 14.089C79.4313 13.2023 79.273 12.2017 79.273 11.087C79.273 9.97233 79.4313 8.978 79.748 8.104C80.0773 7.23 80.546 6.489 81.154 5.881C81.7692 5.26998 82.5076 4.79714 83.32 4.494C84.168 4.16467 85.1113 4 86.15 4C87.19 4 88.134 4.16467 88.982 4.494C89.8058 4.79448 90.5522 5.27479 91.167 5.9C91.775 6.508 92.2373 7.249 92.554 8.123C92.8833 8.98433 93.048 9.97233 93.048 11.087C93.048 12.2017 92.8833 13.2023 92.554 14.089C92.2602 14.9271 91.7793 15.6873 91.148 16.312C90.5272 16.9297 89.7825 17.4089 88.963 17.718C88.1263 18.0347 87.189 18.193 86.151 18.193ZM86.151 16.027C87.0377 16.027 87.804 15.837 88.45 15.457C89.096 15.077 89.59 14.5197 89.932 13.785C90.286 13.0503 90.4633 12.151 90.464 11.087C90.464 10.289 90.3627 9.586 90.16 8.978C89.9799 8.40935 89.6821 7.88498 89.286 7.439C88.9182 7.01922 88.4553 6.6935 87.936 6.489C87.4047 6.27367 86.8097 6.166 86.151 6.166C85.277 6.166 84.517 6.356 83.871 6.736C83.237 7.10267 82.743 7.65367 82.389 8.389C82.0343 9.12367 81.857 10.023 81.857 11.087C81.8563 11.885 81.9577 12.5943 82.161 13.215C82.363 13.835 82.648 14.3543 83.016 14.773C83.396 15.191 83.8457 15.5077 84.365 15.723C84.9369 15.9322 85.5421 16.0353 86.151 16.027ZM99.669 18.193C98.4277 18.193 97.389 18.003 96.553 17.623C95.7297 17.243 95.109 16.711 94.691 16.027C94.273 15.343 94.0577 14.564 94.045 13.69H96.61C96.6233 14.21 96.7373 14.6597 96.952 15.039C97.18 15.419 97.522 15.7167 97.978 15.932C98.434 16.1473 99.023 16.255 99.745 16.255C100.328 16.255 100.834 16.1853 101.265 16.046C101.696 15.906 102.025 15.6907 102.253 15.4C102.494 15.096 102.614 14.716 102.614 14.26C102.614 13.9053 102.557 13.614 102.443 13.386C102.319 13.135 102.12 12.929 101.873 12.797C101.606 12.6323 101.252 12.493 100.809 12.379C100.269 12.2444 99.7238 12.1303 99.175 12.037C98.4597 11.9299 97.7544 11.7647 97.066 11.543C96.4707 11.3277 95.9707 11.068 95.566 10.764C95.1744 10.4787 94.8605 10.0998 94.653 9.662C94.4503 9.21867 94.349 8.693 94.349 8.085C94.349 7.249 94.558 6.527 94.976 5.919C95.4067 5.311 96.0147 4.84233 96.8 4.513C97.5853 4.171 98.5227 4 99.612 4C100.689 4 101.607 4.171 102.367 4.513C103.14 4.855 103.736 5.33633 104.153 5.957C104.571 6.565 104.786 7.27433 104.799 8.085H102.253C102.24 7.59033 102.114 7.185 101.873 6.869C101.629 6.53731 101.292 6.28593 100.904 6.147C100.459 5.98762 99.9893 5.91037 99.517 5.919C98.985 5.919 98.529 5.995 98.149 6.147C97.769 6.287 97.4777 6.496 97.275 6.774C97.0723 7.04 96.971 7.36933 96.971 7.762C96.971 8.19267 97.0723 8.53467 97.275 8.788C97.4897 9.028 97.8507 9.22433 98.358 9.377C98.8773 9.529 99.5867 9.681 100.486 9.833C101.094 9.93433 101.677 10.061 102.234 10.213C102.791 10.365 103.298 10.593 103.754 10.897C104.21 11.1883 104.565 11.5937 104.818 12.113C105.084 12.6197 105.217 13.2783 105.217 14.089C105.217 14.8997 105.008 15.6153 104.59 16.236C104.172 16.8567 103.551 17.338 102.728 17.68C101.905 18.022 100.885 18.193 99.669 18.193Z" />
    </svg>
  );
}

const defaultItems: [SplitShowcaseItem, SplitShowcaseItem] = [
  {
    id: "vercel",
    title: <VercelLogo />,
    tag: "Hosting Sponsor",
    href: "http://vercel.com?utm_source=obsidianui.dev&utm_medium=web&utm_campaign=obsidianui-sponsor",
    ariaLabel: "Vercel — Hosting Sponsor",
  },
  {
    id: "serveros",
    title: <ServerOSLogo />,
    tag: "Infra Sponsor",
    href: "https://serveros.com/?utm_source=obsidianui.dev&utm_medium=web&utm_campaign=obsidianui-sponsor",
    rel: "noopener",
    ariaLabel: "ServerOS — Infra Sponsor",
  },
];

export function SplitShowcase({
  items = defaultItems,
  className,
  children,
  compact = false,
}: SplitShowcaseProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const activeIndex = hoveredIndex ?? focusedIndex;
  const isAnyActive = activeIndex !== null;

  if (children) {
    return (
      <div className={cn("relative w-full max-w-5xl mx-auto", className)}>
        {children}
      </div>
    );
  }

  const [leftItem, rightItem] = items;

  const getSpringProps = (index: number) => {
    const isActive = activeIndex === index;
    const shift = index === 0 ? -12 : 12;

    if (reduceMotion) {
      return {};
    }

    return {
      animate: {
        x: isActive ? shift : 0,
        scale: isActive ? 0.98 : 1,
      },
      transition: {
        type: "spring" as const,
        stiffness: 350,
        damping: 24,
      },
    };
  };

  const renderCardContent = (item: SplitShowcaseItem) => (
    <>
      <div
        className={cn(
          "flex flex-col items-center justify-center text-center",
          compact ? "gap-2" : "gap-3"
        )}
      >
        {item.icon && <div className="shrink-0">{item.icon}</div>}
        {item.title}
        {item.description && (
          <p
            className={cn(
              "text-muted-foreground",
              compact ? "max-w-xs text-xs" : "max-w-xs text-sm"
            )}
          >
            {item.description}
          </p>
        )}
      </div>
      {item.tag && (
        <span
          className={cn(
            "relative font-semibold uppercase text-muted-foreground",
            compact
              ? "top-0 text-[10px] tracking-wider"
              : "top-2 text-xs tracking-widest"
          )}
        >
          {item.tag}
        </span>
      )}
    </>
  );

  return (
    <div
      className={cn(
        "relative grid w-full grid-cols-1 sm:grid-cols-2 gap-0 overflow-visible",
        className
      )}
    >
      {/* Card 1 (Left / Top) */}
      <div className="relative min-w-0">
        <motion.div
          {...getSpringProps(0)}
          className={cn(
            "flex h-full flex-col items-center justify-center text-foreground no-underline select-none",
            compact
              ? "min-h-[7.5rem] gap-3 p-4 sm:p-5"
              : "min-h-[11rem] gap-6 p-6 sm:p-8",
            "bg-zinc-200 dark:bg-zinc-800",
            "transition-[border-radius,box-shadow,border-color] duration-300",
            activeIndex === 0
              ? "rounded-[32px] sm:rounded-[32px] shadow-2xl shadow-black/10 dark:shadow-black/40 border border-border z-10"
              : "border border-border/40 sm:border-r-0 border-b-0 sm:border-b rounded-t-[32px] rounded-b-none sm:rounded-l-[32px] sm:rounded-r-none",
            leftItem?.className
          )}
          onMouseEnter={() => setHoveredIndex(0)}
          onMouseLeave={() => setHoveredIndex(null)}
          onFocus={() => setFocusedIndex(0)}
          onBlur={() => setFocusedIndex(null)}
        >
          {leftItem?.href ? (
            <a
              href={leftItem.href}
              target={leftItem.target ?? "_blank"}
              rel={leftItem.rel ?? "noreferrer"}
              aria-label={leftItem.ariaLabel}
              className="flex h-full w-full flex-col items-center justify-center gap-4 focus-visible:outline-none"
              onClick={leftItem.onClick}
            >
              {renderCardContent(leftItem)}
            </a>
          ) : (
            renderCardContent(leftItem)
          )}
        </motion.div>
      </div>

      {/* Dotted Divider - Desktop */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1/2 z-10 hidden w-0 -translate-x-1/2 border-l-2 border-dotted border-zinc-400 dark:border-zinc-400 sm:block transition-opacity duration-250 ease-out",
          compact ? "inset-y-4" : "inset-y-8",
          isAnyActive ? "opacity-0" : "opacity-100"
        )}
      />

      {/* Dotted Divider - Mobile */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 z-10 block h-0 -translate-y-1/2 border-t-2 border-dotted border-zinc-400 dark:border-zinc-400 sm:hidden transition-opacity duration-250 ease-out",
          compact ? "inset-x-4" : "inset-x-8",
          isAnyActive ? "opacity-0" : "opacity-100"
        )}
      />

      {/* Card 2 (Right / Bottom) */}
      <div className="relative min-w-0">
        <motion.div
          {...getSpringProps(1)}
          className={cn(
            "flex h-full flex-col items-center justify-center text-foreground no-underline select-none",
            compact
              ? "min-h-[7.5rem] gap-3 p-4 sm:p-5"
              : "min-h-[11rem] gap-6 p-6 sm:p-8",
            "bg-zinc-200 dark:bg-zinc-800",
            "transition-[border-radius,box-shadow,border-color] duration-300",
            activeIndex === 1
              ? "rounded-[32px] sm:rounded-[32px] shadow-2xl shadow-black/10 dark:shadow-black/40 border border-border z-10"
              : "border border-border/40 sm:border-l-0 border-t-0 sm:border-t rounded-b-[32px] rounded-t-none sm:rounded-r-[32px] sm:rounded-l-none",
            rightItem?.className
          )}
          onMouseEnter={() => setHoveredIndex(1)}
          onMouseLeave={() => setHoveredIndex(null)}
          onFocus={() => setFocusedIndex(1)}
          onBlur={() => setFocusedIndex(null)}
        >
          {rightItem?.href ? (
            <a
              href={rightItem.href}
              target={rightItem.target ?? "_blank"}
              rel={rightItem.rel ?? "noreferrer"}
              aria-label={rightItem.ariaLabel}
              className="flex h-full w-full flex-col items-center justify-center gap-4 focus-visible:outline-none"
              onClick={rightItem.onClick}
            >
              {renderCardContent(rightItem)}
            </a>
          ) : (
            renderCardContent(rightItem)
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default SplitShowcase;
```

### lib/utils.ts

Installation target: `@lib/utils.ts`

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | [SplitShowcaseItem, SplitShowcaseItem] | Vercel & ServerOS | Array of two items to display in the split showcase cards |
| className | string | - | Optional custom CSS class names for the showcase grid |
| children | ReactNode | - | Optional custom children to override the default split layout |
