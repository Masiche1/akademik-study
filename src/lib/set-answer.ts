/* Helpers for the answer shape sets use on the wire (SET_ANSWER in
 * convex/schema/accounts-validators.ts). The server converts these into the
 * shared practice Response before marking. */

export type SetAnswer =
  | { type: "mcq"; choiceId: string }
  | { type: "numeric"; values: string[] }
  | { type: "open"; text: string };

/** The answer spec of a Study question, as returned by questions.get / sittingQuestions. */
export type SetAnswerSpec = "mcq" | "numeric" | "text";

export function emptySetAnswer(spec: SetAnswerSpec): SetAnswer {
  if (spec === "mcq") return { type: "mcq", choiceId: "" };
  if (spec === "numeric") return { type: "numeric", values: [""] };
  return { type: "open", text: "" };
}

export function isSetAnswerComplete(answer: SetAnswer | null): boolean {
  if (!answer) return false;
  if (answer.type === "mcq") return answer.choiceId !== "";
  if (answer.type === "numeric")
    return answer.values.some((v) => v.trim() !== "");
  return answer.text.trim().length > 0;
}

/** Short human-readable rendering of a saved answer, for teacher views. */
export function describeSetAnswer(
  answer: SetAnswer,
  options?: string[],
): string {
  if (answer.type === "mcq") {
    const i = Number.parseInt(answer.choiceId, 10);
    const label = options?.[i];
    return label
      ? `${String.fromCharCode(65 + i)}. ${label}`
      : `Option ${answer.choiceId}`;
  }
  if (answer.type === "numeric")
    return answer.values.filter((v) => v.trim() !== "").join(", ");
  return answer.text;
}
