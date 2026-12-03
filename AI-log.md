# AI usage

## 3. december 2026

AI used: Claude
Purpose: Correctly calculate px to rem values.
Prompt:
can you calculate rem values for these px values in tailwind css?
--spacing-xs: 8px;
--spacing-s: 16px;
--spacing-m: 24px;
--spacing-l: 32px;
--spacing-xl: 40px;
--spacing-2xl: 80px;

Answer:
--spacing-xs: 0.5rem; /* 8px _/
--spacing-s: 1rem; /_ 16px _/
--spacing-m: 1.5rem; /_ 24px _/
--spacing-l: 2rem; /_ 32px _/
--spacing-xl: 2.5rem; /_ 40px _/
--spacing-2xl: 5rem; /_ 80px */
