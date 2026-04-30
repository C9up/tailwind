interface Codemods {
  addProvider(importPath: string): Promise<void>
  addEnvVars(vars: Record<string, string>): Promise<void>
  writeFile(filePath: string, content: string, options?: { force?: boolean }): Promise<void>
}

export async function configure(codemods: Codemods): Promise<void> {
  await codemods.writeFile('tailwind.config.ts', `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{ts,tsx,vue,svelte}', './resources/**/*.{html,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
`)

  await codemods.writeFile('postcss.config.js', `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`)

  await codemods.writeFile('resources/css/app.css', `@tailwind base;
@tailwind components;
@tailwind utilities;
`)
}
