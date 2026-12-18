import type { Translation } from "../../types";

export function buildDirectionsRequest(
  destination: string,
): Translation | null {
  const treatedDestination = destination.trim();

  if (treatedDestination === "") return null;

  const directionRequest: Translation = {
    pt: `Oi, você poderia me ajudar a chegar aqui? ⇒ ${treatedDestination}`,
    en: `Hi, could you help me get here? ⇒ ${treatedDestination}`,
  };

  return directionRequest;
}
