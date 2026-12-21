/** Editorias do Caderno DNR. */
export const CATEGORIAS = {
  tributario: "Direito Tributário",
  empresarial: "Direito Empresarial",
  legislacao: "Legislação e atualizações",
  gestao: "Gestão e estratégia",
  institucional: "O escritório",
} as const;

export type CategoriaId = keyof typeof CATEGORIAS;
